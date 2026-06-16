import { Buffer } from "buffer";
import {
  Account,
  Address,
  BASE_FEE,
  Contract,
  Networks,
  TransactionBuilder,
  nativeToScVal,
  scValToNative,
  rpc,
  xdr,
  type Transaction,
} from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

/* ------------------------------------------------------------------ *
 * Configuration
 *
 * Primary env vars are the ones requested for this task; the existing
 * project-specific vars are honoured as fallbacks so nothing breaks.
 * ------------------------------------------------------------------ */

const CONTRACT_ID =
  process.env.NEXT_PUBLIC_CONTRACT_ID ??
  process.env.NEXT_PUBLIC_VERIFIER_CONTRACT_ID ??
  "";

const RPC_URL =
  process.env.NEXT_PUBLIC_RPC_URL ??
  process.env.NEXT_PUBLIC_SOROBAN_RPC_URL ??
  "https://soroban-testnet.stellar.org";

const NETWORK_NAME = (
  process.env.NEXT_PUBLIC_SOROBAN_NETWORK ?? "TESTNET"
).toUpperCase();

/** Map a friendly network name to its passphrase; defaults to Testnet. */
function resolveNetworkPassphrase(name: string): string {
  switch (name) {
    case "PUBLIC":
    case "MAINNET":
      return Networks.PUBLIC;
    case "FUTURENET":
      return Networks.FUTURENET;
    case "TESTNET":
    default:
      return Networks.TESTNET;
  }
}

const NETWORK_PASSPHRASE = resolveNetworkPassphrase(NETWORK_NAME);

/* ------------------------------------------------------------------ *
 * Public types
 * ------------------------------------------------------------------ */

export type StellarLogCallback = (message: string) => void;

/** Discrete, machine-readable failure modes for the on-chain flow. */
export type VerifyErrorCode =
  | "MISSING_CONFIG" // contract id / rpc not configured
  | "INVALID_CONTRACT" // contract id is not a valid strkey
  | "INVALID_ADDRESS" // user address is not a valid account
  | "SIMULATION_FAILED" // pre-flight simulation reverted
  | "SIGN_REJECTED" // user rejected the Freighter signature
  | "SUBMIT_FAILED" // RPC rejected the submission
  | "TX_FAILED" // transaction landed but failed on-chain
  | "TIMEOUT" // confirmation polling timed out
  | "UNKNOWN";

export class StellarVerifyError extends Error {
  readonly code: VerifyErrorCode;
  constructor(code: VerifyErrorCode, message: string) {
    super(message);
    this.name = "StellarVerifyError";
    this.code = code;
  }
}

export interface VerifyProofParams {
  /** The Stellar account (G...) that signs/submits the verification tx. */
  userAddress: string;
  /** UltraHonk proof bytes (keccak oracle), hex encoded (±`0x`). */
  proofHex: string;
  /**
   * Public inputs as field elements (hex, e.g. from bb.js `publicInputs`).
   * Concatenated big-endian to 32 bytes each for the contract's `Bytes` arg.
   */
  publicInputs: string[];
  /** Optional override of the configured contract id. */
  contractId?: string;
}

export interface VerificationResult {
  /** `true` only when the tx landed AND the contract returned `true`. */
  success: boolean;
  /** Final RPC transaction status. */
  status: rpc.Api.GetTransactionStatus | "NOT_SUBMITTED";
  /** Hash of the submitted transaction, when available. */
  txHash?: string;
  /** The boolean the `verify` function returned, when decodable. */
  verified?: boolean;
  /** Ledger sequence the transaction was included in. */
  ledger?: number;
  /** Unix seconds the result was observed. */
  timestamp: number;
  /** Human-readable error when `success` is false. */
  errorMessage?: string;
  /** Machine-readable error code when `success` is false. */
  errorCode?: VerifyErrorCode;
}

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

/** Strip an optional `0x` prefix and decode a hex string to a Buffer. */
function hexToBuffer(hex: string): Buffer {
  const clean = hex.startsWith("0x") || hex.startsWith("0X") ? hex.slice(2) : hex;
  if (clean.length === 0) return Buffer.alloc(0);
  if (clean.length % 2 !== 0 || /[^0-9a-fA-F]/.test(clean)) {
    throw new StellarVerifyError("UNKNOWN", "Proof is not valid hex.");
  }
  return Buffer.from(clean, "hex");
}

/** Encode public-input field elements as concatenated 32-byte big-endian words. */
function encodePublicInputs(inputs: string[]): Buffer {
  if (!inputs || inputs.length === 0) return Buffer.alloc(0);
  return Buffer.concat(
    inputs.map((p) => {
      const clean = (p.startsWith("0x") || p.startsWith("0X") ? p.slice(2) : p)
        .padStart(64, "0");
      if (clean.length !== 64 || /[^0-9a-fA-F]/.test(clean)) {
        throw new StellarVerifyError("UNKNOWN", "Invalid public input field.");
      }
      return Buffer.from(clean, "hex");
    })
  );
}

/** Pull a readable message out of a simulation error union. */
function simulationErrorMessage(
  sim: rpc.Api.SimulateTransactionErrorResponse
): string {
  return sim.error ?? "Soroban simulation failed.";
}

type RawTransactionServer = rpc.Server & {
  _getTransaction(hash: string): Promise<rpc.Api.RawGetTransactionResponse>;
};

function rawTransactionToConfirmation(
  raw: rpc.Api.RawGetTransactionResponse
): rpc.Api.GetTransactionResponse {
  return {
    status: raw.status,
    latestLedger: raw.latestLedger,
    latestLedgerCloseTime: raw.latestLedgerCloseTime,
    oldestLedger: raw.oldestLedger,
    oldestLedgerCloseTime: raw.oldestLedgerCloseTime,
    ...(raw.status !== rpc.Api.GetTransactionStatus.NOT_FOUND && {
      ledger: raw.ledger,
      createdAt: raw.createdAt,
      applicationOrder: raw.applicationOrder,
      feeBump: raw.feeBump,
    }),
  } as rpc.Api.GetTransactionResponse;
}

/* ------------------------------------------------------------------ *
 * Service
 * ------------------------------------------------------------------ */

export const StellarService = {
  contractId: CONTRACT_ID,
  rpcUrl: RPC_URL,
  networkPassphrase: NETWORK_PASSPHRASE,

  /** A configured RPC server instance (allowHttp for local RPCs). */
  server(): rpc.Server {
    return new rpc.Server(RPC_URL, {
      allowHttp: RPC_URL.startsWith("http://"),
    });
  },

  /**
   * Full verify flow:
   *  1. Build the `verify` invocation transaction.
   *  2. Simulate + assemble (Soroban footprint / resource fees).
   *  3. Sign with Freighter.
   *  4. Submit to the network.
   *  5. Poll until the transaction is confirmed.
   *  6. Decode and return the contract's boolean result.
   */
  async verifyProof(
    params: VerifyProofParams,
    onLog: StellarLogCallback = () => {}
  ): Promise<VerificationResult> {
    const now = () => Math.floor(Date.now() / 1000);
    const contractId = params.contractId ?? CONTRACT_ID;

    try {
      /* -- guard rails ------------------------------------------------ */
      if (!contractId || !RPC_URL) {
        throw new StellarVerifyError(
          "MISSING_CONFIG",
          "Contract id or RPC URL is not configured (set NEXT_PUBLIC_CONTRACT_ID / NEXT_PUBLIC_RPC_URL)."
        );
      }

      let contract: Contract;
      try {
        contract = new Contract(contractId);
      } catch {
        throw new StellarVerifyError(
          "INVALID_CONTRACT",
          `Contract id is not a valid strkey: ${contractId}`
        );
      }

      // Validate the signer address (used as tx source, not a contract arg).
      try {
        new Address(params.userAddress);
      } catch {
        throw new StellarVerifyError(
          "INVALID_ADDRESS",
          `Invalid Stellar address: ${params.userAddress}`
        );
      }

      const server = this.server();

      /* -- 1. build the verify_proof() invocation --------------------- */
      onLog("🔧 Building Soroban transaction for `verify_proof`...");

      const proofBuffer = hexToBuffer(params.proofHex);
      const publicInputsBuffer = encodePublicInputs(params.publicInputs);

      const args: xdr.ScVal[] = [
        nativeToScVal(publicInputsBuffer, { type: "bytes" }),
        nativeToScVal(proofBuffer, { type: "bytes" }),
      ];

      onLog(`📍 Target verifier: ${contractId}`);
      onLog(
        `📦 Args: [public_inputs Bytes(${publicInputsBuffer.length}), proof Bytes(${proofBuffer.length})]`
      );

      onLog("🌐 Fetching source account from RPC...");
      const sourceAccount: Account = await server.getAccount(params.userAddress);

      const built: Transaction = new TransactionBuilder(sourceAccount, {
        fee: BASE_FEE,
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(contract.call("verify_proof", ...args))
        .setTimeout(180)
        .build();

      /* -- 2. simulate + assemble ------------------------------------- */
      onLog("🧪 Simulating transaction (preflight)...");
      const simulation = await server.simulateTransaction(built);

      if (rpc.Api.isSimulationError(simulation)) {
        const msg = simulationErrorMessage(simulation);
        // A contract error here means the verifier ran and REJECTED the proof
        // (e.g. Error(Contract, #4) VerificationFailed) — report it as a clean
        // verification failure rather than an infrastructure error.
        if (/Error\(Contract/i.test(msg) || /#[0-9]+\)/.test(msg)) {
          onLog("❌ On-chain verification rejected the proof.");
          return {
            success: false,
            status: "NOT_SUBMITTED",
            verified: false,
            timestamp: now(),
            errorMessage: "The proof failed on-chain UltraHonk verification.",
            errorCode: "TX_FAILED",
          };
        }
        onLog(`❌ Simulation failed: ${msg}`);
        throw new StellarVerifyError("SIMULATION_FAILED", msg);
      }

      // Assemble injects the footprint, auth, and resource fees.
      const prepared = rpc.assembleTransaction(built, simulation).build();
      onLog("⚡ Preflight complete — resource fees & footprint applied.");

      /* -- 3. sign with Freighter ------------------------------------- */
      onLog("✍️ Requesting Freighter signature...");
      const unsignedXdr = prepared.toXDR();

      const signResult = await signTransaction(unsignedXdr, {
        networkPassphrase: NETWORK_PASSPHRASE,
        address: params.userAddress,
      });

      if (signResult.error) {
        const message =
          typeof signResult.error === "string"
            ? signResult.error
            : signResult.error.message ?? "Signature failed.";
        const rejected = /deni|declin|reject|cancel/i.test(message);
        onLog(`❌ Signing ${rejected ? "rejected" : "failed"}: ${message}`);
        throw new StellarVerifyError(
          rejected ? "SIGN_REJECTED" : "UNKNOWN",
          rejected ? "Signature request was rejected." : message
        );
      }

      onLog("✅ Transaction signed by Freighter.");

      const signedTx = TransactionBuilder.fromXDR(
        signResult.signedTxXdr,
        NETWORK_PASSPHRASE
      ) as Transaction;

      /* -- 4. submit -------------------------------------------------- */
      onLog("📤 Submitting transaction to the network...");
      const sendResponse = await server.sendTransaction(signedTx);

      if (sendResponse.status === "ERROR" || sendResponse.status === "DUPLICATE") {
        const msg =
          sendResponse.status === "DUPLICATE"
            ? "Transaction already submitted."
            : JSON.stringify(sendResponse.errorResult ?? "send error");
        onLog(`❌ Submission rejected (${sendResponse.status}): ${msg}`);
        throw new StellarVerifyError("SUBMIT_FAILED", msg);
      }

      const txHash = sendResponse.hash;
      onLog(`🔗 Transaction hash: ${txHash}`);

      /* -- 5. wait for confirmation ----------------------------------- */
      onLog("⏳ Awaiting on-chain confirmation...");
      const final = await this.waitForConfirmation(server, txHash, onLog);

      /* -- 6. decode + return ----------------------------------------- */
      // `verify_proof` returns `Result<(), Error>`: a SUCCESS status means the
      // contract accepted the proof (Ok). Failure would have surfaced as a
      // contract error during simulation/execution.
      if (final.status === rpc.Api.GetTransactionStatus.SUCCESS) {
        onLog(
          `🎉 Proof cryptographically verified on-chain (ledger ${final.ledger}).`
        );
        return {
          success: true,
          status: final.status,
          txHash,
          verified: true,
          ledger: final.ledger,
          timestamp: now(),
        };
      }

      // FAILED status (waitForConfirmation never returns NOT_FOUND).
      onLog(`❌ Transaction failed on-chain (status: ${final.status}).`);
      return {
        success: false,
        status: final.status,
        txHash,
        ledger:
          final.status === rpc.Api.GetTransactionStatus.FAILED
            ? final.ledger
            : undefined,
        timestamp: now(),
        errorMessage: "Transaction failed during on-chain execution.",
        errorCode: "TX_FAILED",
      };
    } catch (err) {
      const e =
        err instanceof StellarVerifyError
          ? err
          : new StellarVerifyError(
              "UNKNOWN",
              err instanceof Error ? err.message : String(err)
            );
      onLog(`❌ ${e.message}`);
      return {
        success: false,
        status: "NOT_SUBMITTED",
        timestamp: now(),
        errorMessage: e.message,
        errorCode: e.code,
      };
    }
  },

  /**
   * Poll `getTransaction` until the tx leaves NOT_FOUND, or until the
   * deadline. Returns the terminal (SUCCESS/FAILED) response.
   */
  async waitForConfirmation(
    server: rpc.Server,
    hash: string,
    onLog: StellarLogCallback = () => {},
    {
      intervalMs = 2000,
      timeoutMs = 60000,
    }: { intervalMs?: number; timeoutMs?: number } = {}
  ): Promise<rpc.Api.GetTransactionResponse> {
    const deadline = Date.now() + timeoutMs;
    let attempt = 0;

    // eslint-disable-next-line no-constant-condition
    while (true) {
      // Use the raw RPC response here. @stellar/stellar-sdk@12.x attempts to
      // decode resultMetaXdr in getTransaction(), but current Testnet metadata
      // can use union switch 4, which throws "Bad union switch: 4" even after
      // the transaction has landed successfully.
      const response = rawTransactionToConfirmation(
        await (server as RawTransactionServer)._getTransaction(hash)
      );

      if (response.status !== rpc.Api.GetTransactionStatus.NOT_FOUND) {
        return response;
      }

      if (Date.now() >= deadline) {
        throw new StellarVerifyError(
          "TIMEOUT",
          `Timed out waiting for confirmation of ${hash}.`
        );
      }

      attempt += 1;
      if (attempt % 3 === 0) onLog(`⏳ Still pending… (attempt ${attempt})`);
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
  },

  /**
   * Read-only check of a user's on-chain verification status via the
   * contract's `is_verified` function (simulation only — no signature).
   */
  async isVerified(userAddress: string, contractId = CONTRACT_ID): Promise<boolean> {
    if (!contractId) return false;
    try {
      const server = this.server();
      const contract = new Contract(contractId);
      const account = await server.getAccount(userAddress);
      const tx = new TransactionBuilder(account, {
        fee: BASE_FEE,
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          contract.call("is_verified", new Address(userAddress).toScVal())
        )
        .setTimeout(60)
        .build();

      const sim = await server.simulateTransaction(tx);
      if (rpc.Api.isSimulationError(sim) || !sim.result) return false;
      return scValToNative(sim.result.retval) === true;
    } catch {
      return false;
    }
  },
};

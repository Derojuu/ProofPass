export interface ProofResultData {
  /** UltraHonk proof, hex-encoded with `0x` prefix. */
  proof: string;
  /** Raw proof bytes (for on-chain submission as Soroban `Bytes`). */
  proofBytes: Uint8Array;
  /** Public inputs returned by the prover (hex field elements). */
  publicInputs: string[];
  /** Wall-clock proving time in ms. */
  duration: number;
}

export type LogCallback = (msg: string) => void;

/* Loose shapes for the browser-loaded Noir / Barretenberg classes. */
type NoirInstance = {
  execute: (inputs: Record<string, unknown>) => Promise<{ witness: Uint8Array }>;
};
type NoirCtor = new (circuit: unknown) => NoirInstance;
type UltraHonkInstance = {
  generateProof: (
    witness: Uint8Array,
    opts?: { keccak?: boolean }
  ) => Promise<{ proof: Uint8Array; publicInputs: string[] }>;
  verifyProof: (
    data: { proof: Uint8Array; publicInputs: string[] },
    opts?: { keccak?: boolean }
  ) => Promise<boolean>;
};
type UltraHonkCtor = new (
  bytecode: string,
  opts?: { threads?: number }
) => UltraHonkInstance;
type ZkModule = {
  Noir: NoirCtor;
  UltraHonkBackend: UltraHonkCtor;
};

/** Cached circuit + backend so repeated proofs don't re-init the WASM. */
let circuitCache: { bytecode: string; abi: unknown } | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let backendCache: any = null;
let zkModulePromise: Promise<ZkModule> | null = null;
const zkEntryPath = "/zk/index.js";

function toHex(bytes: Uint8Array): string {
  let out = "0x";
  for (const b of bytes) out += b.toString(16).padStart(2, "0");
  return out;
}

function loadZkModule(): Promise<ZkModule> {
  if (!zkModulePromise) {
    // Load the checked-in browser bundle from `public/zk`. Importing Noir from
    // a CDN can split wasm-bindgen glue from its wasm imports, causing
    // `__wbindgen_placeholder__` to be passed as the wrong shape.
    zkModulePromise =
      // @ts-ignore - native browser import from Next's public directory.
      import(
        /* webpackIgnore: true */ /* turbopackIgnore: true */
        zkEntryPath
      ) as Promise<ZkModule>;
  }

  return zkModulePromise;
}

/**
 * Generates REAL zero-knowledge proofs client-side in the browser using
 * Noir (`@noir-lang/noir_js`) for witness generation and Barretenberg
 * (`@aztec/bb.js`) UltraHonk for proving. The private `age` input never
 * leaves the device — only the proof and the public `threshold` are produced.
 *
 * The heavy WASM libraries are dynamically imported so they stay out of the
 * server bundle and only load in the browser when proving is first requested.
 */
export class NoirService {
  /**
   * Prove `age >= threshold` without revealing `age`.
   * @throws if `age < threshold` (the circuit constraint fails).
   */
  static async generateProof(
    age: number,
    threshold: number = 18,
    onLog: LogCallback
  ): Promise<ProofResultData> {
    const startTime = Date.now();

    if (typeof window === "undefined") {
      throw new Error("Proof generation must run in the browser.");
    }

    onLog("🔧 Initializing Noir + Barretenberg (UltraHonk) backend...");
    const { Noir, UltraHonkBackend } = await loadZkModule();

    onLog("📡 Loading compiled age_verifier circuit...");
    if (!circuitCache) {
      const response = await fetch("/age_verifier.json");
      if (!response.ok) {
        throw new Error("Failed to load compiled circuit artifact.");
      }
      circuitCache = await response.json();
      onLog("✅ Circuit ACIR loaded.");
    } else {
      onLog("✅ Circuit ACIR loaded (cached).");
    }
    const circuit = circuitCache!;

    // Fail fast with a clear message before running the prover.
    if (age < threshold) {
      throw new Error(
        `Age (${age}) is less than the required threshold (${threshold}).`
      );
    }

    onLog("🧪 Executing circuit & solving witness (private input stays local)...");
    const noir = new Noir(circuit as never);
    const { witness } = await noir.execute({ age, threshold });
    onLog("✅ Witness solved.");

    onLog("🔒 Generating UltraHonk proof (keccak oracle, client-side FFT & MSM)...");
    if (!backendCache) {
      // Single-threaded: avoids spawning blob web-workers, which some browsers
      // (e.g. Brave shields, strict CSP) block via `unsafe-eval`. Slower, but
      // robust everywhere.
      backendCache = new UltraHonkBackend(circuit.bytecode, { threads: 1 });
    }
    // keccak oracle hash → matches the on-chain Soroban UltraHonk verifier.
    const { proof, publicInputs } = await backendCache.generateProof(witness, {
      keccak: true,
    });

    const proofBytes: Uint8Array = proof;
    const duration = Date.now() - startTime;

    onLog("✨ ZK proof generated successfully!");
    onLog(`📦 Proof size: ${proofBytes.length} bytes`);
    onLog(`🔑 Public inputs: [threshold = ${threshold}]`);

    return {
      proof: toHex(proofBytes),
      proofBytes,
      publicInputs,
      duration,
    };
  }

  /**
   * Verify a proof locally in the browser (sanity check, no chain).
   */
  static async verifyLocally(
    proofBytes: Uint8Array,
    publicInputs: string[]
  ): Promise<boolean> {
    if (!backendCache) return false;
    return backendCache.verifyProof(
      { proof: proofBytes, publicInputs },
      { keccak: true }
    );
  }
}

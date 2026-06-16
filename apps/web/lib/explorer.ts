/**
 * Stellar Expert explorer link helpers.
 *
 * The network segment is derived from the configured Soroban network so links
 * resolve correctly whether the app points at testnet, futurenet, or mainnet.
 */

export type ExplorerNetwork = "public" | "testnet" | "futurenet";

function resolveNetwork(): ExplorerNetwork {
  const raw = (
    process.env.NEXT_PUBLIC_SOROBAN_NETWORK ?? "TESTNET"
  ).toUpperCase();
  switch (raw) {
    case "PUBLIC":
    case "MAINNET":
      return "public";
    case "FUTURENET":
      return "futurenet";
    default:
      return "testnet";
  }
}

const EXPLORER_BASE = "https://stellar.expert/explorer";

/** Link to a transaction on Stellar Expert. */
export function explorerTxUrl(hash: string): string {
  return `${EXPLORER_BASE}/${resolveNetwork()}/tx/${hash}`;
}

/** Link to a contract on Stellar Expert. */
export function explorerContractUrl(contractId: string): string {
  return `${EXPLORER_BASE}/${resolveNetwork()}/contract/${contractId}`;
}

/** Link to an account on Stellar Expert. */
export function explorerAccountUrl(address: string): string {
  return `${EXPLORER_BASE}/${resolveNetwork()}/account/${address}`;
}

/** Human label for the active network (e.g. "Testnet"). */
export function networkLabel(): string {
  const n = resolveNetwork();
  return n.charAt(0).toUpperCase() + n.slice(1);
}

/** Shorten a hash/address for display: `ABCD…WXYZ`. */
export function shortHash(value: string, lead = 6, tail = 6): string {
  if (!value) return "";
  if (value.length <= lead + tail) return value;
  return `${value.slice(0, lead)}…${value.slice(-tail)}`;
}

/** Format a unix-seconds timestamp as a readable local time. */
export function formatVerificationTime(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

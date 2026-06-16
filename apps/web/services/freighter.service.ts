import {
  isConnected,
  isAllowed,
  setAllowed,
  requestAccess,
  getAddress,
  getNetwork,
  WatchWalletChanges,
} from "@stellar/freighter-api";

/**
 * Discrete failure modes for the Freighter integration. Surfacing a `code`
 * (rather than a raw string) lets the UI branch on *why* a connection failed —
 * e.g. render an "Install Freighter" CTA vs. a "retry" button.
 */
export type FreighterErrorCode =
  | "NOT_INSTALLED" // extension is not present in the browser
  | "ACCESS_DENIED" // user rejected the access / signature prompt
  | "NO_ADDRESS" // extension is connected but exposes no account
  | "UNKNOWN";

export class FreighterError extends Error {
  readonly code: FreighterErrorCode;

  constructor(code: FreighterErrorCode, message: string) {
    super(message);
    this.name = "FreighterError";
    this.code = code;
  }
}

export interface WalletNetwork {
  network: string;
  networkPassphrase: string;
}

export type WalletChangeCallback = (params: {
  address: string;
  network: string;
  networkPassphrase: string;
}) => void;

/**
 * Thin, framework-agnostic wrapper around `@stellar/freighter-api`.
 *
 * Every method normalises the `{ value, error }` envelope returned by the
 * underlying API into either a resolved value or a typed {@link FreighterError},
 * so callers never have to inspect the raw `error` field themselves.
 */
export const FreighterService = {
  /**
   * Whether the Freighter browser extension is installed and reachable.
   * Never throws — a missing extension simply resolves to `false`.
   */
  async isInstalled(): Promise<boolean> {
    try {
      const { isConnected: connected } = await isConnected();
      return !!connected;
    } catch {
      return false;
    }
  },

  /**
   * Whether the user has previously authorised this origin to read its account.
   * Used to decide if we can silently reconnect without prompting.
   */
  async isAuthorized(): Promise<boolean> {
    try {
      const { isAllowed: allowed } = await isAllowed();
      return !!allowed;
    } catch {
      return false;
    }
  },

  /**
   * Read the active public key WITHOUT prompting. Returns `null` when the
   * origin is not yet authorised or no account is selected — callers should
   * fall back to {@link requestAccess} for an interactive connect.
   */
  async getAddress(): Promise<string | null> {
    try {
      const { address, error } = await getAddress();
      if (error || !address) return null;
      return address;
    } catch {
      return null;
    }
  },

  /**
   * Interactive connect. Opens the Freighter approval popup and returns the
   * granted public key. Throws a typed {@link FreighterError} on failure.
   */
  async requestAccess(): Promise<string> {
    // NOTE: we deliberately do NOT pre-check `isConnected()` here — that probe
    // is unreliable (it can report `false` even when Freighter is installed,
    // depending on timing/browser). Instead we call `requestAccess()` directly;
    // if the extension truly isn't there, the call itself fails and we map it
    // to NOT_INSTALLED below.

    // Ensure the origin is whitelisted; harmless if already allowed.
    try {
      await setAllowed();
    } catch {
      /* non-fatal — requestAccess will still prompt */
    }

    let result: Awaited<ReturnType<typeof requestAccess>>;
    try {
      result = await requestAccess();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      // If the API object/global is missing, the extension isn't installed.
      const missing = /not installed|undefined|not a function|no provider|freighter/i.test(
        msg
      );
      throw new FreighterError(
        missing ? "NOT_INSTALLED" : "UNKNOWN",
        missing
          ? "Freighter extension not detected. Is it installed and enabled?"
          : msg || "Failed to reach Freighter."
      );
    }

    if (result.error) {
      // `error` is a FreighterApiError ({ code, message }).
      const message =
        typeof result.error === "string"
          ? result.error
          : result.error.message ?? "Connection failed.";
      // Freighter reports user rejection with a "denied"/"declined" message.
      const denied = /deni|declin|reject|cancel/i.test(message);
      throw new FreighterError(
        denied ? "ACCESS_DENIED" : "UNKNOWN",
        denied ? "Connection request was rejected." : message
      );
    }

    if (!result.address) {
      throw new FreighterError(
        "NO_ADDRESS",
        "No account is available in Freighter."
      );
    }

    return result.address;
  },

  /**
   * The network the wallet is currently pointed at (e.g. TESTNET / PUBLIC).
   * Returns `null` if it cannot be determined.
   */
  async getNetwork(): Promise<WalletNetwork | null> {
    try {
      const { network, networkPassphrase, error } = await getNetwork();
      if (error) return null;
      return { network, networkPassphrase };
    } catch {
      return null;
    }
  },

  /**
   * Subscribe to account / network changes performed inside the extension
   * (user switches account or network). Returns an unsubscribe function.
   */
  watch(callback: WalletChangeCallback): () => void {
    const watcher = new WatchWalletChanges(2000);
    watcher.watch(({ address, network, networkPassphrase, error }) => {
      if (error) return;
      callback({ address, network, networkPassphrase });
    });
    return () => watcher.stop();
  },
};

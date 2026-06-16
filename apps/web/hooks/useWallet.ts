"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  FreighterService,
  FreighterError,
  type FreighterErrorCode,
  type WalletNetwork,
} from "@/services/freighter.service";

/**
 * Connection lifecycle:
 *  - idle:         no wallet, nothing in flight
 *  - connecting:   an interactive (or silent) connect is in progress
 *  - connected:    we hold a valid address
 *  - error:        last connect attempt failed (see `error`)
 */
export type WalletStatus = "idle" | "connecting" | "connected" | "error";

export interface WalletError {
  code: FreighterErrorCode;
  message: string;
}

export interface WalletState {
  status: WalletStatus;
  address: string | null;
  network: WalletNetwork | null;
  isInstalled: boolean | null; // null until the install probe resolves
  error: WalletError | null;
}

/* ------------------------------------------------------------------ *
 * Shared external store
 *
 * A single source of truth lives at module scope so that the Navbar
 * button and any page-level consumer (e.g. the Soroban verifier panel)
 * observe the SAME wallet without prop-drilling or context wiring.
 * ------------------------------------------------------------------ */

const STORAGE_KEY = "proofpass.wallet.connected";

let state: WalletState = {
  status: "idle",
  address: null,
  network: null,
  isInstalled: null,
  error: null,
};

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function setState(patch: Partial<WalletState>) {
  state = { ...state, ...patch };
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): WalletState {
  return state;
}

// Stable server snapshot to keep SSR/hydration deterministic.
const SERVER_STATE: WalletState = {
  status: "idle",
  address: null,
  network: null,
  isInstalled: null,
  error: null,
};
function getServerSnapshot(): WalletState {
  return SERVER_STATE;
}

function persistConnected(connected: boolean) {
  try {
    if (connected) localStorage.setItem(STORAGE_KEY, "1");
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage may be unavailable (private mode) — non-fatal */
  }
}

function wasConnected(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function toWalletError(err: unknown): WalletError {
  if (err instanceof FreighterError) {
    return { code: err.code, message: err.message };
  }
  return {
    code: "UNKNOWN",
    message: err instanceof Error ? err.message : "Unexpected wallet error.",
  };
}

/* ------------------------------------------------------------------ *
 * Imperative actions (live outside React so they can be shared)
 * ------------------------------------------------------------------ */

let watcherCleanup: (() => void) | null = null;

async function refreshNetwork() {
  const network = await FreighterService.getNetwork();
  setState({ network });
}

function startWatching() {
  if (watcherCleanup) return;
  watcherCleanup = FreighterService.watch(({ address, network, networkPassphrase }) => {
    if (!address) {
      // Account removed / locked inside the extension.
      disconnect();
      return;
    }
    setState({
      status: "connected",
      address,
      network: { network, networkPassphrase },
    });
  });
}

async function connect(): Promise<void> {
  setState({ status: "connecting", error: null });
  try {
    const address = await FreighterService.requestAccess();
    setState({ status: "connected", address, isInstalled: true, error: null });
    persistConnected(true);
    await refreshNetwork();
    startWatching();
  } catch (err) {
    const error = toWalletError(err);
    persistConnected(false);
    setState({
      status: "error",
      address: null,
      network: null,
      isInstalled: error.code === "NOT_INSTALLED" ? false : state.isInstalled,
      error,
    });
  }
}

function disconnect(): void {
  // Freighter has no programmatic "revoke", so disconnect is local: we drop our
  // reference and clear the reconnect flag so we don't silently reconnect.
  watcherCleanup?.();
  watcherCleanup = null;
  persistConnected(false);
  setState({
    status: "idle",
    address: null,
    network: null,
    error: null,
  });
}

/** Silent reconnect on load — only if previously connected AND still authorised. */
async function autoReconnect(): Promise<void> {
  const installed = await FreighterService.isInstalled();
  setState({ isInstalled: installed });
  if (!installed) return;

  if (!wasConnected()) return;
  const authorized = await FreighterService.isAuthorized();
  if (!authorized) {
    persistConnected(false);
    return;
  }

  const address = await FreighterService.getAddress();
  if (!address) {
    persistConnected(false);
    return;
  }

  setState({ status: "connected", address, error: null });
  await refreshNetwork();
  startWatching();
}

// Ensure the one-time bootstrap runs only once across all hook consumers.
let bootstrapped = false;
function bootstrap() {
  if (bootstrapped) return;
  bootstrapped = true;
  void autoReconnect();
}

/* ------------------------------------------------------------------ *
 * Public hook
 * ------------------------------------------------------------------ */

export interface UseWalletReturn extends WalletState {
  isConnecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  /** Short, display-friendly form of the address (e.g. GABC…WXYZ). */
  shortAddress: string | null;
}

export function useWallet(): UseWalletReturn {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    bootstrap();
  }, []);

  const connectCb = useCallback(() => connect(), []);
  const disconnectCb = useCallback(() => disconnect(), []);

  return {
    ...snapshot,
    isConnecting: snapshot.status === "connecting",
    connect: connectCb,
    disconnect: disconnectCb,
    shortAddress: snapshot.address ? truncateAddress(snapshot.address) : null,
  };
}

export function truncateAddress(address: string, lead = 4, tail = 4): string {
  if (address.length <= lead + tail) return address;
  return `${address.slice(0, lead)}…${address.slice(-tail)}`;
}

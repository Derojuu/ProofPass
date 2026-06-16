"use client";

import { useState } from "react";
import {
  Wallet,
  Loader2,
  AlertTriangle,
  Download,
  Copy,
  Check,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useWallet } from "@/hooks/useWallet";

const FREIGHTER_INSTALL_URL = "https://www.freighter.app/";

interface WalletButtonProps {
  className?: string;
}

/**
 * Self-contained Freighter connect/disconnect control.
 *
 * Reads from the shared wallet store via {@link useWallet}, so it stays in sync
 * with every other consumer on the page. Renders four distinct states:
 * missing extension, loading, error, and connected.
 */
export default function WalletButton({ className }: WalletButtonProps) {
  const {
    status,
    address,
    shortAddress,
    network,
    isConnecting,
    error,
    connect,
    disconnect,
  } = useWallet();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  /* ---- Missing extension --------------------------------------------- */
  // Only surface the install CTA when an actual connect attempt reported
  // NOT_INSTALLED — never from the (unreliable) passive `isConnected()` probe,
  // which can report false even when Freighter is installed.
  if (status === "error" && error?.code === "NOT_INSTALLED") {
    return (
      <a
        href={FREIGHTER_INSTALL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-bold text-amber-600 transition hover:bg-amber-500/20 dark:text-amber-400",
          className
        )}
      >
        <Download className="h-3.5 w-3.5" />
        Install Freighter
      </a>
    );
  }

  /* ---- Connected ----------------------------------------------------- */
  if (status === "connected" && address) {
    return (
      <div className={cn("relative", className)}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3.5 py-2.5 text-xs font-bold text-[var(--brand-700)] transition hover:bg-[var(--border)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono">{shortAddress}</span>
        </button>

        {open && (
          <>
            {/* click-away backdrop */}
            <div
              className="fixed inset-0 z-40"
              aria-hidden
              onClick={() => setOpen(false)}
            />
            <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
              <div className="border-b border-border px-4 py-3">
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  Connected{network ? ` · ${network.network}` : ""}
                </p>
                <p className="mt-1 break-all font-mono text-xs text-foreground">
                  {address}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-medium text-foreground transition hover:bg-muted"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied!" : "Copy address"}
              </button>
              <button
                type="button"
                onClick={() => {
                  disconnect();
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-medium text-red-500 transition hover:bg-red-500/10"
              >
                <LogOut className="h-3.5 w-3.5" />
                Disconnect
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  /* ---- Idle / connecting / error ------------------------------------- */
  return (
    <div className={cn("flex flex-col items-end gap-1", className)}>
      <button
        type="button"
        disabled={isConnecting}
        onClick={connect}
        className="btn-yellow btn-sm"
      >
        {isConnecting ? (
          <>
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Connecting…
          </>
        ) : (
          <>
            <Wallet className="h-3.5 w-3.5" />
            Connect Wallet
          </>
        )}
      </button>

      {status === "error" && error && (
        <span className="flex max-w-[220px] items-center gap-1 text-right text-[10px] font-medium text-red-500">
          <AlertTriangle className="h-3 w-3 shrink-0" />
          {error.message}
        </span>
      )}
    </div>
  );
}

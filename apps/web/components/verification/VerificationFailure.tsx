"use client";

import { motion } from "framer-motion";
import { ShieldX, RotateCcw, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import VerificationSummary, {
  type VerificationSummaryData,
} from "./VerificationSummary";

interface VerificationFailureProps extends VerificationSummaryData {
  /** Human-readable reason the verification did not pass. */
  reason?: string;
  /** Machine-readable error code, shown as a small tag when present. */
  code?: string;
  onRetry?: () => void;
  className?: string;
}

/**
 * Failure state for the verify flow:
 *
 *   ✗ Verification Failed
 *
 * Shows the reason, an optional error code tag, and whatever on-chain receipt
 * data exists (a tx may have landed but the contract rejected the proof).
 */
export default function VerificationFailure({
  reason = "The proof could not be verified on-chain.",
  code,
  contractId,
  txHash,
  timestamp,
  onRetry,
  className,
}: VerificationFailureProps) {
  const hasReceipt = Boolean(contractId || txHash || timestamp);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "overflow-hidden rounded-2xl border border-red-500/25 bg-red-500/[0.04]",
        className
      )}
    >
      {/* Banner */}
      <div className="relative flex flex-col items-center px-6 pt-8 pb-6 text-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-red-500/10 to-transparent" />

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.05 }}
          className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10"
        >
          <ShieldX className="h-8 w-8 text-red-500" strokeWidth={2.2} />
        </motion.div>

        <h3 className="flex items-center gap-2 font-heading text-2xl font-bold tracking-tight text-red-500">
          <span aria-hidden>✗</span> Verification Failed
        </h3>

        <p className="mt-2 flex max-w-xs items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500/80" />
          <span>{reason}</span>
        </p>

        {code && (
          <span className="mt-3 rounded-full border border-red-500/20 bg-red-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-red-500">
            {code}
          </span>
        )}
      </div>

      {/* Receipt (only when we have on-chain data) + retry */}
      <div className="border-t border-red-500/15 bg-card/40 px-5 py-5">
        {hasReceipt && (
          <VerificationSummary
            data={{ contractId, txHash, timestamp }}
            className="mb-4"
          />
        )}

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Try Again
          </button>
        )}
      </div>
    </motion.div>
  );
}

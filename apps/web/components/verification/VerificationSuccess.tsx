"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ExternalLink, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import VerificationSummary, {
  type VerificationSummaryData,
} from "./VerificationSummary";
import { explorerTxUrl } from "@/lib/explorer";

interface VerificationSuccessProps extends VerificationSummaryData {
  /** Age threshold proven (e.g. 18). */
  threshold?: number;
  onReset?: () => void;
  className?: string;
}

/**
 * Success state for the verify flow:
 *
 *   ✓ Verified
 *   User is over 18
 *
 * plus the on-chain receipt (contract, tx, time) and explorer link.
 */
export default function VerificationSuccess({
  threshold = 18,
  contractId,
  txHash,
  timestamp,
  onReset,
  className,
}: VerificationSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "overflow-hidden rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04]",
        className
      )}
    >
      {/* Banner */}
      <div className="relative flex flex-col items-center px-6 pt-8 pb-6 text-center">
        {/* ambient glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-emerald-500/10 to-transparent" />

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.05 }}
          className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/20" />
          <ShieldCheck className="h-8 w-8 text-emerald-500" strokeWidth={2.2} />
        </motion.div>

        <h3 className="flex items-center gap-2 font-heading text-2xl font-bold tracking-tight text-emerald-500">
          <span aria-hidden>✓</span> Verified
        </h3>
        <p className="mt-1 text-sm font-medium text-foreground">
          User is over {threshold}
        </p>
        <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
          Proof checked on-chain by the Soroban verifier contract. No birthdate
          or personal data was ever revealed.
        </p>
      </div>

      {/* Receipt */}
      <div className="border-t border-emerald-500/15 bg-card/40 px-5 py-5">
        <VerificationSummary data={{ contractId, txHash, timestamp }} />

        <div className="mt-4 flex gap-2">
          {txHash && (
            <a
              href={explorerTxUrl(txHash)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View on Stellar Explorer
            </a>
          )}
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Proof
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

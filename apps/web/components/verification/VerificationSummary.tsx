"use client";

import { useState } from "react";
import {
  Copy,
  Check,
  ExternalLink,
  FileCode2,
  Hash,
  Clock,
  Network,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  explorerContractUrl,
  explorerTxUrl,
  formatVerificationTime,
  networkLabel,
  shortHash,
} from "@/lib/explorer";

export interface VerificationSummaryData {
  /** Soroban contract that performed the verification. */
  contractId?: string;
  /** Submitted transaction hash. */
  txHash?: string;
  /** Unix seconds the result was observed. */
  timestamp?: number;
}

interface VerificationSummaryProps {
  data: VerificationSummaryData;
  className?: string;
}

/** A single copy-able / linkable metadata row. */
function SummaryRow({
  icon: Icon,
  label,
  value,
  href,
  display,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  display?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
          <span className="truncate font-mono text-xs font-medium text-foreground">
            {display ?? value}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label}`}
          className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition hover:bg-card hover:text-foreground"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${label} in explorer`}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition hover:bg-card hover:text-primary"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Reusable on-chain metadata block shared by {@link VerificationSuccess} and
 * {@link VerificationFailure}: Contract ID, Transaction Hash, Verification Time,
 * and a network label. Rows with copy + Stellar Explorer deep-links.
 */
export default function VerificationSummary({
  data,
  className,
}: VerificationSummaryProps) {
  const { contractId, txHash, timestamp } = data;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between px-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          On-Chain Receipt
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
          <Network className="h-3 w-3" />
          Stellar {networkLabel()}
        </span>
      </div>

      {contractId && (
        <SummaryRow
          icon={FileCode2}
          label="Contract ID"
          value={contractId}
          display={shortHash(contractId)}
          href={explorerContractUrl(contractId)}
        />
      )}

      {txHash && (
        <SummaryRow
          icon={Hash}
          label="Transaction Hash"
          value={txHash}
          display={shortHash(txHash)}
          href={explorerTxUrl(txHash)}
        />
      )}

      {typeof timestamp === "number" && (
        <SummaryRow
          icon={Clock}
          label="Verification Time"
          value={formatVerificationTime(timestamp)}
        />
      )}
    </div>
  );
}

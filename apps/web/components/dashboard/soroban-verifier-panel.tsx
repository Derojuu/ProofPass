'use client'

import { ShieldCheck, Terminal, HelpCircle, KeyRound } from 'lucide-react'

interface SorobanVerifierPanelProps {
  onVerify: () => Promise<void>;
  isVerifying: boolean;
  walletAddress: string | null;
  zkProof: string | null;
  logs: string[];
}

export default function SorobanVerifierPanel({
  onVerify,
  isVerifying,
  walletAddress,
  zkProof,
  logs,
}: SorobanVerifierPanelProps) {
  
  const canVerify = !!zkProof && !!walletAddress && !isVerifying

  return (
    <div className="flex flex-col h-full rounded-2xl border border-border bg-card p-6 shadow-xl relative overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/5 text-accent">
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">
              Step 2: Soroban Verifier
            </h3>
            <p className="text-[10px] text-muted-foreground">On-Chain Proof Validation (Stellar)</p>
          </div>
        </div>
      </div>

      {/* Wallet / Proof Check */}
      <div className="space-y-3.5 mb-4">
        <div className="rounded-lg bg-muted border border-border p-3 text-xs flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Freighter Wallet Connection:</span>
            {walletAddress ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                Connected
              </span>
            ) : (
              <span className="text-muted-foreground/60 font-semibold">Not Connected</span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">ZK Proof Payload:</span>
            {zkProof ? (
              <span className="text-primary font-bold">Ready (256 bytes)</span>
            ) : (
              <span className="text-muted-foreground/60 font-semibold">Awaiting Step 1</span>
            )}
          </div>
        </div>

        {/* Warning messages */}
        {!walletAddress && (
          <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-3 text-[11px] text-yellow-600 dark:text-yellow-400 leading-normal flex items-start gap-2">
            <KeyRound className="h-4 w-4 shrink-0 mt-0.5" />
            <span>Please connect your Freighter Wallet in the header navigation before starting.</span>
          </div>
        )}

        {walletAddress && !zkProof && (
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-[11px] text-primary leading-normal flex items-start gap-2">
            <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>Generate the local ZK proof in Step 1 before submitting to the smart contract.</span>
          </div>
        )}

        <button
          type="button"
          disabled={!canVerify}
          onClick={onVerify}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-accent hover:bg-accent/95 hover:shadow-lg hover:shadow-accent/20 text-accent-foreground px-4 py-3 text-xs font-bold transition disabled:opacity-50 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:shadow-none"
        >
          {isVerifying ? (
            <span className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Verifying Proof on Stellar Soroban...
            </span>
          ) : (
            <>
              <ShieldCheck className="h-3.5 w-3.5" />
              Verify Proof On Stellar
            </>
          )}
        </button>
      </div>

      {/* Terminal Logs */}
      <div className="mt-2 flex-1 flex flex-col min-h-[160px]">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-2">
          <Terminal className="h-3.5 w-3.5" />
          <span>Soroban RPC Console</span>
        </div>
        <div className="flex-1 rounded-lg border border-border bg-input p-3 font-mono text-[10px] text-muted-foreground overflow-y-auto leading-relaxed max-h-[180px] shadow-inner">
          {logs.length === 0 ? (
            <div className="flex h-full items-center justify-center text-zinc-400 italic">
              Awaiting ZK proof verification...
            </div>
          ) : (
            <div className="space-y-1">
              {logs.map((log, index) => {
                const isError = log.includes('❌') || log.includes('error')
                const isSuccess = log.includes('🎉') || log.includes('Successful')
                return (
                  <div
                    key={index}
                    className={`${
                      isError ? 'text-red-500' : isSuccess ? 'text-accent font-semibold' : 'text-foreground'
                    }`}
                  >
                    {log}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

    </div>
  )
}

'use client'

import { CheckCircle2, ShieldCheck, Share2, Award, Clock, ArrowUpRight } from 'lucide-react'
import { VerificationPassData } from '@/hooks/use-proofpass'

interface PassCardProps {
  data: VerificationPassData | null;
  onReset: () => void;
}

export default function PassCard({ data, onReset }: PassCardProps) {
  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center border border-dashed border-border rounded-2xl bg-muted/40 min-h-[380px] p-6 text-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-border bg-card text-muted-foreground mb-4">
          <Award className="h-8 w-8" />
        </div>
        <h4 className="font-heading text-sm font-semibold text-muted-foreground">No Pass Generated Yet</h4>
        <p className="text-[11px] text-zinc-500 mt-1 max-w-xs leading-normal">
          Complete the client-side ZK proof and submit it to Stellar Soroban on-chain verification to mint your privacy pass.
        </p>
      </div>
    )
  }

  const formattedAddress = `${data.owner.substring(0, 8)}...${data.owner.substring(data.owner.length - 8)}`
  const formattedTx = `${data.txHash.substring(0, 10)}...${data.txHash.substring(data.txHash.length - 8)}`
  const dateStr = new Date(data.timestamp * 1000).toLocaleString()

  return (
    <div className="flex flex-col gap-6 h-full justify-between">
      
      {/* Holographic Card Container */}
      <div className="relative rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-[0_0_35px_rgba(37,99,235,0.12)] overflow-hidden group">
        
        {/* Holographic sheen/reflection effects */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-accent/5 to-primary/10 opacity-30 pointer-events-none group-hover:opacity-50 transition-opacity duration-700" />
        <div className="absolute -inset-[100%] bg-gradient-to-tr from-transparent via-white/10 to-transparent transform rotate-45 translate-x-[-50%] group-hover:translate-x-[100%] transition-transform duration-1000 pointer-events-none" />

        {/* Outer neon border glow */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-primary/5 blur-xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/5 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="font-heading text-xs font-bold text-foreground uppercase tracking-[0.15em]">
              ProofPass ID
            </span>
          </div>
          <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-accent bg-accent/5 border border-accent/20 rounded px-2 py-0.5">
            Verified Pass
          </div>
        </div>

        {/* Identity Details Grid */}
        <div className="space-y-4">
          
          <div className="flex justify-between items-center bg-muted border border-border rounded-lg p-2.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Subject Address</span>
            <span className="font-mono text-xs text-foreground font-semibold">{formattedAddress}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-muted border border-border rounded-lg p-2.5 flex flex-col gap-1">
              <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold">Eligibility</span>
              <span className="text-sm font-bold text-accent flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                Age &ge; {data.minAge}
              </span>
            </div>
            <div className="bg-muted border border-border rounded-lg p-2.5 flex flex-col gap-1">
              <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold">ZK Proof Hash</span>
              <span className="font-mono text-xs text-foreground font-semibold truncate">
                {data.proofHash}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex justify-between items-center text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Verified Time:
              </span>
              <span className="text-foreground font-medium">{dateStr}</span>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-muted-foreground">
              <span>Soroban Tx Hash:</span>
              <a
                href={`https://stellar.expert/explorer/testnet/tx/${data.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-primary hover:text-primary/80 hover:underline flex items-center gap-0.5 font-semibold"
              >
                {formattedTx}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Decorative Watermark background */}
        <div className="absolute -bottom-6 -right-6 text-zinc-950/5 dark:text-white/5 pointer-events-none select-none">
          <Award className="h-32 w-32 rotate-12" />
        </div>

      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border bg-card hover:bg-muted px-4 py-2.5 text-xs font-bold text-foreground transition"
          onClick={() => {
            const tweetText = `Proven! I just verified I am age >= 18 privacy-preservingly on Stellar Testnet using @StellarOrg Soroban contracts and Noir ZK Proofs! 🔐🚀 #Soroban #Noir #ZK`
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`, "_blank")
          }}
        >
          <Share2 className="h-3.5 w-3.5 text-muted-foreground" />
          Share Pass
        </button>

        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-border bg-input hover:bg-muted px-4 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          Verify Another
        </button>
      </div>

    </div>
  )
}

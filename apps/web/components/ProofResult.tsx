'use client'

import { useState } from 'react'
import { CheckCircle2, Copy, Check, Clock, Database, Eye, EyeOff } from 'lucide-react'
import { ProofResultData } from '@/services/noir.service'

interface ProofResultProps {
  result: ProofResultData;
  onReset: () => void;
}

export default function ProofResult({ result, onReset }: ProofResultProps) {
  const [copied, setCopied] = useState(false)
  const [showRaw, setShowRaw] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(result.proof)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const truncatedProof = `${result.proof.substring(0, 16)}...${result.proof.substring(result.proof.length - 16)}`

  return (
    <div className="space-y-6">
      
      {/* Success banner */}
      <div className="flex items-center gap-3 border border-emerald-500/20 bg-emerald-950/15 rounded-xl p-4 text-emerald-400">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider">ZK Proof Created</h4>
          <p className="text-xs text-emerald-500/80 mt-0.5">Your age has been proven locally. Zero raw data left your browser.</p>
        </div>
      </div>

      {/* Metadata Metrics */}
      <div className="grid grid-cols-2 gap-4">
        
        <div className="bg-muted border border-border rounded-lg p-3 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-card border border-border text-muted-foreground">
            <Clock className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">Proving Time</span>
            <span className="text-xs font-bold text-foreground">{(result.duration / 1000).toFixed(2)}s</span>
          </div>
        </div>

        <div className="bg-muted border border-border rounded-lg p-3 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-card border border-border text-muted-foreground">
            <Database className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">Proof Size</span>
            <span className="text-xs font-bold text-foreground">{result.proof.length / 2} bytes</span>
          </div>
        </div>

      </div>

      {/* Proof hex preview */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Proof String</span>
          <button
            type="button"
            onClick={() => setShowRaw(!showRaw)}
            className="text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition"
          >
            {showRaw ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Hex
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Show Raw Hex
              </>
            )}
          </button>
        </div>

        <div className="relative rounded-lg border border-border bg-input p-4 font-mono text-xs text-foreground break-all leading-relaxed shadow-inner">
          {showRaw ? result.proof : truncatedProof}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border bg-card hover:bg-muted px-4 py-3 text-xs font-bold text-foreground transition"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-accent" />
              Copied Proof!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-muted-foreground" />
              Copy Proof Hex
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-border bg-input hover:bg-muted px-4 py-3 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
        >
          Reset
        </button>
      </div>

    </div>
  )
}

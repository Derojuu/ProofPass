'use client'

import { Loader2, Terminal } from 'lucide-react'

interface ProofLoaderProps {
  logs: string[];
}

export default function ProofLoader({ logs }: ProofLoaderProps) {
  return (
    <div className="space-y-5">
      
      {/* Spinner card */}
      <div className="flex flex-col items-center justify-center border border-border rounded-xl bg-muted p-8 text-center shadow-inner">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <h4 className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">
          Computing Zero-Knowledge Constraints
        </h4>
        <p className="text-[11px] text-zinc-500 mt-1 max-w-xs leading-relaxed">
          Generating cryptographic proof using browser-side WASM backend. This might take a few seconds depending on CPU speed.
        </p>
      </div>

      {/* Compiler Logs */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Terminal className="h-3.5 w-3.5 text-primary" />
          <span>Active Prover Logs</span>
        </div>
        <div className="rounded-lg border border-[#27272a] bg-zinc-950 p-4 font-mono text-[10px] text-zinc-400 max-h-[160px] overflow-y-auto leading-relaxed space-y-1.5 shadow-inner">
          {logs.map((log, index) => {
            const isError = log.includes('❌') || log.includes('Error')
            const isSuccess = log.includes('✨') || log.includes('successfully')
            return (
              <div
                key={index}
                className={`${
                  isError ? 'text-red-400' : isSuccess ? 'text-emerald-400 font-semibold' : 'text-zinc-400'
                }`}
              >
                {log}
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}

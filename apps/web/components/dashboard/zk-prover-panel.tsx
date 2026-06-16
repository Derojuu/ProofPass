'use client'

import { useState } from 'react'
import { Shield, Sparkles, Terminal, Activity } from 'lucide-react'

interface ZKProverPanelProps {
  onProofGenerated: (age: number) => Promise<void>;
  isProving: boolean;
  zkProof: string | null;
  logs: string[];
}

export default function ZKProverPanel({ onProofGenerated, isProving, zkProof, logs }: ZKProverPanelProps) {
  const [age, setAge] = useState<string>('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleGenerate = () => {
    const ageVal = parseInt(age, 10)
    if (isNaN(ageVal)) {
      setValidationError('Please enter a valid age number')
      return
    }
    if (ageVal < 18) {
      setValidationError('Age must be at least 18 to prove eligibility!')
      return
    }
    setValidationError(null)
    onProofGenerated(ageVal)
  }

  return (
    <div className="flex flex-col h-full rounded-2xl border border-border bg-card p-6 shadow-xl relative overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary">
            <Shield className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground uppercase tracking-wider">
              Step 1: ZK Prover
            </h3>
            <p className="text-[10px] text-muted-foreground">Client-Side Proof Generation (Noir)</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-primary">
          <Activity className="h-3 w-3 animate-pulse text-primary" />
          <span>Local Sandbox</span>
        </div>
      </div>

      {/* Input controls */}
      <div className="space-y-4">
        <div>
          <label htmlFor="age" className="block text-xs font-semibold text-muted-foreground mb-1.5">
            Enter Your Age
          </label>
          <div className="relative">
            <input
              id="age"
              type="number"
              placeholder="e.g. 21"
              value={age}
              disabled={isProving}
              onChange={(e) => {
                setAge(e.target.value)
                if (validationError) setValidationError(null)
              }}
              className="w-full rounded-lg border border-border bg-input px-3.5 py-2.5 text-sm font-semibold text-foreground placeholder-zinc-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition disabled:opacity-50"
            />
            <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
              <span>(Private Input)</span>
            </div>
          </div>
          {validationError && (
            <p className="mt-1.5 text-xs text-red-500 font-medium">{validationError}</p>
          )}
        </div>

        <button
          type="button"
          disabled={isProving || !age}
          onClick={handleGenerate}
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20 text-primary-foreground px-4 py-3 text-xs font-bold transition disabled:opacity-50"
        >
          {isProving ? (
            <span className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating Proof (UltraHonk)...
            </span>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Generate ZK Proof
            </>
          )}
        </button>
      </div>

      {/* Terminal Logs */}
      <div className="mt-5 flex-1 flex flex-col min-h-[160px]">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-2">
          <Terminal className="h-3.5 w-3.5" />
          <span>Noir Prover Console</span>
        </div>
        <div className="flex-1 rounded-lg border border-border bg-input p-3 font-mono text-[10px] text-muted-foreground overflow-y-auto leading-relaxed max-h-[180px] shadow-inner">
          {logs.length === 0 ? (
            <div className="flex h-full items-center justify-center text-zinc-400 italic">
              Awaiting private age input...
            </div>
          ) : (
            <div className="space-y-1">
              {logs.map((log, index) => {
                const isError = log.includes('❌') || log.includes('Error')
                const isSuccess = log.includes('✨') || log.includes('successfully')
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

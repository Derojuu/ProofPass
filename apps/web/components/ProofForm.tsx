'use client'

import { useState } from 'react'
import { Sparkles, HelpCircle } from 'lucide-react'

interface ProofFormProps {
  onSubmit: (age: number) => void;
  isLoading: boolean;
}

export default function ProofForm({ onSubmit, isLoading }: ProofFormProps) {
  const [age, setAge] = useState<string>('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const parsedAge = parseInt(age, 10)
    if (isNaN(parsedAge) || parsedAge <= 0) {
      setError('Please enter a valid age')
      return
    }
    
    if (parsedAge < 18) {
      setError('Age must be at least 18 to generate an eligibility proof')
      return
    }

    setError(null)
    onSubmit(parsedAge)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="age-input" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
          Private Age Input
        </label>
        <div className="relative">
          <input
            id="age-input"
            type="number"
            placeholder="e.g. 21"
            value={age}
            disabled={isLoading}
            onChange={(e) => {
              setAge(e.target.value)
              if (error) setError(null)
            }}
            className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm font-semibold text-foreground placeholder-zinc-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition disabled:opacity-50"
            min="0"
          />
          <div className="absolute right-4 top-3.5 flex items-center gap-1 text-[10px] text-muted-foreground font-mono">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>(Browser-Only)</span>
          </div>
        </div>
        {error && (
          <p className="mt-2 text-xs text-red-500 font-medium">{error}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading || !age}
        className="w-full relative overflow-hidden rounded-lg bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 px-5 py-3.5 text-xs font-bold text-white shadow-lg shadow-primary/25 transition disabled:opacity-50 disabled:from-zinc-800 disabled:to-zinc-800 disabled:shadow-none"
      >
        <span className="flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-white" />
          Generate ZK Proof
        </span>
      </button>
    </form>
  )
}

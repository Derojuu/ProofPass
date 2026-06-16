'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Cpu, Wallet, ShieldCheck, Loader2, KeyRound } from 'lucide-react'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'
import ProofForm from '@/components/ProofForm'
import ProofLoader from '@/components/ProofLoader'
import ProofResult from '@/components/ProofResult'
import { NoirService, ProofResultData } from '@/services/noir.service'
import { useWallet } from '@/hooks/useWallet'
import {
  VerificationSuccess,
  VerificationFailure,
} from '@/components/verification'

const verifierContractId =
  process.env.NEXT_PUBLIC_CONTRACT_ID ??
  process.env.NEXT_PUBLIC_VERIFIER_CONTRACT_ID ??
  ''

type Stage = 'prove' | 'proven' | 'verifying' | 'success' | 'failure'

interface OnChainResult {
  txHash?: string
  timestamp?: number
  errorMessage?: string
  errorCode?: string
}

export default function ProvePage() {
  const [mounted, setMounted] = useState(false)
  const [stage, setStage] = useState<Stage>('prove')
  const [isProving, setIsProving] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [proof, setProof] = useState<ProofResultData | null>(null)
  const [chain, setChain] = useState<OnChainResult | null>(null)
  const [proveError, setProveError] = useState<string | null>(null)

  const threshold = 18

  const {
    address,
    shortAddress,
    isConnecting,
    connect,
  } = useWallet()

  useEffect(() => {
    setMounted(true)
  }, [])

  const addLog = (msg: string) => setLogs((prev) => [...prev, msg])

  /* ---- Step 1: generate proof --------------------------------------- */
  const handleProve = async (age: number) => {
    setIsProving(true)
    setProveError(null)
    setLogs([])
    setProof(null)
    setChain(null)

    try {
      const result = await NoirService.generateProof(age, threshold, addLog)
      setProof(result)
      setStage('proven')
    } catch (err: any) {
      setProveError(err.message || 'Proof generation failed')
    } finally {
      setIsProving(false)
    }
  }

  /* ---- Step 3+4+5: submit, verify, confirm -------------------------- */
  const handleVerify = async () => {
    if (!proof || !address) return
    setStage('verifying')
    setLogs([])

    try {
      const { StellarService } = await import('@/services/stellar.service')
      const result = await StellarService.verifyProof(
        {
          userAddress: address,
          proofHex: proof.proof,
          publicInputs: proof.publicInputs,
        },
        addLog
      )

      if (result.success && result.txHash) {
        setChain({ txHash: result.txHash, timestamp: result.timestamp })
        setStage('success')
      } else {
        setChain({
          txHash: result.txHash,
          timestamp: result.timestamp,
          errorMessage:
            result.errorMessage ||
            (result.verified === false
              ? 'The contract rejected the proof.'
              : 'Verification failed.'),
          errorCode: result.errorCode,
        })
        setStage('failure')
      }
    } catch (err: any) {
      setChain({ errorMessage: err.message || 'Soroban execution failed' })
      setStage('failure')
    }
  }

  const handleReset = () => {
    setStage('prove')
    setProof(null)
    setChain(null)
    setProveError(null)
    setLogs([])
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between bg-background text-foreground transition">
      <div className="noise-overlay" aria-hidden />
      <Navbar />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center justify-center px-4 py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />

        <div className="w-full max-w-lg">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          {/* Step indicator */}
          <StepTracker stage={stage} />

          {/* SUCCESS / FAILURE take over the card */}
          {stage === 'success' && (
            <VerificationSuccess
              threshold={threshold}
              contractId={verifierContractId}
              txHash={chain?.txHash}
              timestamp={chain?.timestamp}
              onReset={handleReset}
            />
          )}

          {stage === 'failure' && (
            <VerificationFailure
              reason={chain?.errorMessage}
              code={chain?.errorCode}
              contractId={verifierContractId}
              txHash={chain?.txHash}
              timestamp={chain?.timestamp}
              onRetry={handleReset}
            />
          )}

          {/* PROVE / PROVEN / VERIFYING live inside the terminal card */}
          {(stage === 'prove' || stage === 'proven' || stage === 'verifying') && (
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8">
              <div className="mb-6 flex items-center gap-2.5 border-b border-border pb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/5 text-primary">
                  <Cpu className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-foreground">
                    ProofPass Verifier
                  </h2>
                  <p className="text-[10px] text-muted-foreground">
                    Noir ZK · Stellar Soroban
                  </p>
                </div>
              </div>

              {proveError && (
                <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-xs leading-relaxed text-red-500">
                  <span className="font-bold">Prover Error:</span>
                  <p className="mt-1">{proveError}</p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-3 font-semibold text-red-500/90 underline transition hover:text-red-600"
                  >
                    Clear and retry
                  </button>
                </div>
              )}

              {/* Stage: generate proof */}
              {stage === 'prove' && !proveError && (
                <ProofForm onSubmit={handleProve} isLoading={isProving} />
              )}
              {stage === 'prove' && isProving && <ProofLoader logs={logs} />}

              {/* Stage: proof ready → connect + submit */}
              {stage === 'proven' && proof && (
                <div className="space-y-6">
                  <ProofResult result={proof} onReset={handleReset} />

                  <div className="space-y-3 border-t border-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Submit to Stellar
                    </p>

                    {!address ? (
                      <button
                        type="button"
                        onClick={connect}
                        disabled={isConnecting}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-xs font-bold text-primary-foreground transition hover:bg-primary/95 disabled:opacity-50"
                      >
                        {isConnecting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Connecting…
                          </>
                        ) : (
                          <>
                            <Wallet className="h-4 w-4" /> Connect Wallet
                          </>
                        )}
                      </button>
                    ) : (
                      <>
                        <div className="flex items-center justify-between rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs">
                          <span className="flex items-center gap-1.5 text-muted-foreground">
                            <KeyRound className="h-3.5 w-3.5" /> Wallet
                          </span>
                          <span className="font-mono font-semibold text-foreground">
                            {shortAddress}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleVerify}
                          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-xs font-bold text-accent-foreground transition hover:bg-accent/95 hover:shadow-lg hover:shadow-accent/20"
                        >
                          <ShieldCheck className="h-4 w-4" />
                          Verify Proof On-Chain
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Stage: verifying on-chain */}
              {stage === 'verifying' && <ProofLoader logs={logs} />}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}

/* ------------------------------------------------------------------ *
 * Step tracker
 * ------------------------------------------------------------------ */
function StepTracker({ stage }: { stage: Stage }) {
  const steps = ['Generate', 'Connect', 'Verify', 'Result']
  const activeIndex =
    stage === 'prove'
      ? 0
      : stage === 'proven'
        ? 1
        : stage === 'verifying'
          ? 2
          : 3

  return (
    <div className="mb-5 flex items-center gap-2">
      {steps.map((label, i) => {
        const done = i < activeIndex
        const active = i === activeIndex
        return (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition ${
                  done
                    ? 'bg-emerald-500 text-white'
                    : active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {done ? '✓' : i + 1}
              </span>
              <span
                className={`hidden text-[10px] font-semibold uppercase tracking-wider sm:inline ${
                  active ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`h-px flex-1 ${done ? 'bg-emerald-500/50' : 'bg-border'}`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

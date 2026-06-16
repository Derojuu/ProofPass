'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/navbar'
import Footer from '@/components/layout/footer'

import LandingHero from '@/components/landing/landing-hero'
import Stats from '@/components/landing/stats'
import Features from '@/components/landing/features'
import HowItWorks from '@/components/landing/how-it-works'
import WhyStellar from '@/components/landing/why-stellar'
import WhyZeroKnowledge from '@/components/landing/why-zk'
import FAQ from '@/components/landing/faq'
import FinalCTA from '@/components/landing/final-cta'

import ZKProverPanel from '@/components/dashboard/zk-prover-panel'
import SorobanVerifierPanel from '@/components/dashboard/soroban-verifier-panel'
import PassCard from '@/components/dashboard/pass-card'
import { useWallet } from '@/hooks/useWallet'
import { useProofPass } from '@/hooks/use-proofpass'

export default function Home() {
  const [proverLogs, setProverLogs] = useState<string[]>([])
  const [blockchainLogs, setBlockchainLogs] = useState<string[]>([])

  const addProverLog = (msg: string) => setProverLogs((prev) => [...prev, msg])
  const addBlockchainLog = (msg: string) => setBlockchainLogs((prev) => [...prev, msg])

  const { address: walletAddress } = useWallet()

  const {
    isProving,
    isVerifying,
    zkProof,
    passData,
    generateProof,
    verifyProofOnChain,
    reset: resetProofPass,
  } = useProofPass(addProverLog, addBlockchainLog)

  const handleReset = () => {
    resetProofPass()
    setProverLogs([])
    setBlockchainLogs([])
  }

  return (
    <>
      <Navbar />

      <main>
        <div className="content-container">
          <LandingHero />
          <Stats />
          <Features />
          <HowItWorks />

          {/* Live interactive demo */}
          <section id="workspace" className="surface-card p-6 sm:p-10">
            <div className="mb-8 text-center">
              <span className="text-title">Live Demo</span>
              <h2 className="headline-l" style={{ marginTop: 12 }}>
                Interactive Workspace
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
                Connect Freighter, generate a Noir zero-knowledge proof in your browser, and
                verify it on-chain via the Soroban smart contract.
              </p>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-3">
              <ZKProverPanel
                onProofGenerated={generateProof}
                isProving={isProving}
                zkProof={zkProof}
                logs={proverLogs}
              />
              <SorobanVerifierPanel
                onVerify={() => verifyProofOnChain(walletAddress || '')}
                isVerifying={isVerifying}
                walletAddress={walletAddress}
                zkProof={zkProof}
                logs={blockchainLogs}
              />
              <div className="flex flex-col gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Minted Pass Status
                </span>
                <PassCard data={passData} onReset={handleReset} />
              </div>
            </div>
          </section>

          <WhyStellar />
          <WhyZeroKnowledge />
          <FAQ />
          <FinalCTA />
        </div>
      </main>

      <Footer />
    </>
  )
}

'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Cpu, KeyRound } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-border bg-muted/30 relative transition">
      
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1200px] px-4">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3">Architectural Protocol</p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-foreground md:text-4xl">
            Under the Hood of ProofPass
          </h2>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            ProofPass is engineered on top of two leading decentralized technologies to achieve trustless verification with absolute user privacy.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          
          {/* Card 1: Noir ZK */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between hover:border-primary/30 transition duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary mb-6">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold uppercase text-foreground tracking-wide">
                1. Noir ZK-Circuit
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Written in Noir, a domain-specific language for ZK-snarks. The circuit compiles to ACIR to assert parameters (age &ge; 18) using the UltraHonk proving system locally in your browser.
              </p>
            </div>
          </div>

          {/* Card 2: Freighter Signature */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between hover:border-blue-500/30 transition duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/5 text-blue-500 mb-6">
              <KeyRound className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold uppercase text-foreground tracking-wide">
                2. Freighter Authorization
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Connects using Freighter, the non-custodial Stellar wallet. The user signs the Soroban transaction XDR envelope locally, authorization matches the public key, and secures caller identity.
              </p>
            </div>
          </div>

          {/* Card 3: Soroban Verification */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between hover:border-accent/30 transition duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/5 text-accent mb-6">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold uppercase text-foreground tracking-wide">
                3. Stellar Soroban
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                The smart contract is deployed on Stellar Testnet. It verifies the ZK proof structure, records the user's active verification status in persistent storage, and emits verifiable on-chain events.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About

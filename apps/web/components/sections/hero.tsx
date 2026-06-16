'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Zap } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden bg-background flex items-center justify-center border-b border-border/80 transition">
      
      {/* Abstract Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Decorative neon ambient blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 text-center flex flex-col items-center">
        
        {/* Hackathon Submission Tag */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary mb-6"
        >
          <Zap className="h-3.5 w-3.5 text-primary" />
          <span>Stellar Soroban x Noir ZK Hackathon Submission</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground max-w-4xl leading-[1.1]"
        >
          Privacy-Preserving{" "}
          <span className="bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text text-transparent">
            Identity Verification
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
        >
          ProofPass verifies credentials locally in the browser using Noir Zero-Knowledge proofs and validates them on-chain via Stellar Soroban contracts. Your raw data never leaves your device.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center justify-center w-full sm:w-auto"
        >
          <button
            type="button"
            className="rounded-lg bg-primary hover:bg-primary/95 text-primary-foreground hover:shadow-lg hover:shadow-primary/20 px-7 py-3 text-xs font-bold transition duration-300"
            onClick={() => document.querySelector('#workspace')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Launch Verify Sandbox
          </button>
          
          <button
            type="button"
            className="rounded-lg border border-border hover:bg-muted bg-card px-7 py-3 text-xs font-bold text-foreground transition"
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How It Works
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-14 flex flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground cursor-pointer transition"
          onClick={() => document.querySelector('#workspace')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span>Scroll to verification terminal</span>
          <ArrowDown className="h-3 w-3 animate-bounce mt-1 text-primary" />
        </motion.div>

      </div>
    </section>
  )
}

export default Hero

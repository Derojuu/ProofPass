'use client'

import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

const BrandStory = () => {
  return (
    <section id="brand" className="border-b border-[#27272a]/60 bg-[#09090b]">
      <div className="mx-auto grid max-w-[1400px] gap-0 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-4">Our Mission</p>
          <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-white md:text-4xl">
            We are ProofPass
          </h2>
          <p className="mt-6 text-sm text-zinc-400 leading-relaxed">
            In a digital world plagued by identity theft and centralized surveillance, proving your credentials shouldn't require exposing your personal records. ProofPass was founded to resolve this trade-off.
          </p>
          <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
            By executing zero-knowledge circuits locally in client runtimes, we decouple identity verification from data sharing. You prove eligibility; your date of birth, passport details, and SSNs remain strictly yours.
          </p>
          <button
            type="button"
            className="mt-10 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-purple-400 transition hover:text-cyan-400"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch the ZK Explained Video
          </button>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative min-h-[320px] lg:min-h-[560px] bg-zinc-900 border-l border-[#27272a]/60 flex items-center justify-center"
        >
          {/* Decorative cryptographically inspired visual design inside the container */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(168,85,247,0.08),transparent_100%)]" />
          <div className="z-10 text-center flex flex-col items-center p-8">
            <div className="h-20 w-20 rounded-full border-2 border-purple-500 bg-purple-950/20 text-purple-400 flex items-center justify-center hover:bg-purple-950/40 transition cursor-pointer shadow-[0_0_25px_rgba(168,85,247,0.25)]">
              <Play className="ml-1 h-8 w-8 fill-current" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mt-4">Demo Presentation Video</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BrandStory

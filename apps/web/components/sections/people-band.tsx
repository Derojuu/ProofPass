'use client'

import { motion } from 'framer-motion'

const PeopleBand = () => {
  return (
    <section id="people" className="relative overflow-hidden bg-[#09090b] text-white border-b border-[#27272a]/60">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      <div className="relative mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6 lg:px-10 lg:py-28">
        
        {/* Glow accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple-500/5 blur-[80px] pointer-events-none" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-4"
        >
          Developer Kit
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl font-bold uppercase tracking-wide sm:text-4xl md:text-5xl"
        >
          Build the Future of On‑Chain Identity
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed"
        >
          ProofPass is open-source. Integrate privacy-preserving age gates, credential checks, and Sybil-resistant verification directly into your Soroban DApps using our simple SDK.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            className="rounded-lg bg-purple-600 hover:bg-purple-500 px-6 py-3 text-xs font-bold text-white transition min-w-[200px]"
            onClick={() => document.querySelector('#workspace')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Open Sandbox Terminal
          </button>
          
          <button
            type="button"
            className="rounded-lg border border-[#27272a] hover:bg-[#18181b] bg-zinc-950 px-6 py-3 text-xs font-bold text-white transition min-w-[200px]"
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it works
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default PeopleBand

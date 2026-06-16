'use client'

import { motion } from 'framer-motion'

const stackBadges = ['Noir v0.30', 'Soroban v21.0', 'React 19', 'Next.js 15']

const Legacy = () => {
  return (
    <section id="history" className="bg-[#09090b]/40 border-b border-[#27272a]/60">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-4">Benchmarks</p>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-white md:text-4xl">
              Performance & Security
            </h2>
            <p className="mt-6 text-sm text-zinc-400 leading-relaxed">
              ProofPass performs ZK witness computations locally and records verify flags on-chain. Our compilation is optimized for high-speed client execution and cheap smart contract invocations.
            </p>
          </div>
          
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Core Integrations</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {stackBadges.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border border-[#27272a] bg-zinc-950 px-3.5 py-1.5 rounded-lg text-xs font-bold text-zinc-400"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
            
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { k: '100%', l: 'Data Privacy' },
                { k: '<3s', l: 'Proving Latency' },
                { k: '0 B', l: 'On-Chain Raw Leak' },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-purple-500 pl-4">
                  <p className="font-heading text-3xl font-bold text-purple-400">{s.k}</p>
                  <p className="mt-1 text-xs text-zinc-500 font-medium">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Legacy

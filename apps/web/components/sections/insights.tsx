'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Cpu, FileText, Server } from 'lucide-react'

const items = [
  {
    title: "Deep Dive into Noir's Proving Backend: UltraHonk vs. UltraPlonk",
    date: 'June 2026',
    icon: Cpu,
    tag: 'Cryptography',
  },
  {
    title: 'Writing Gas-Optimized Soroban Contracts in Rust: Best Storage Practices',
    date: 'May 2026',
    icon: FileText,
    tag: 'Smart Contracts',
  },
  {
    title: 'Self-Custodial Browser Proving: WASM Compilation & Performance Tuning',
    date: 'April 2026',
    icon: Server,
    tag: 'Web Assembly',
  },
]

const Insights = () => {
  return (
    <section id="insights" className="border-b border-[#27272a]/60 bg-[#09090b]">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-4">Insights</p>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-white md:text-4xl">
              News & Technical Studies
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-zinc-500 leading-relaxed">
              In-depth research from our cryptography and smart contract teams on ZK optimizations and Stellar integration.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 self-start text-xs font-bold uppercase tracking-[0.14em] text-purple-400 transition hover:text-cyan-400 md:self-auto"
          >
            View all articles
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group cursor-pointer border border-[#27272a] bg-zinc-950/40 rounded-xl p-6 hover:border-purple-500/20 transition flex flex-col justify-between min-h-[200px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 text-xs font-semibold">
                    <span className="text-zinc-500">{item.date}</span>
                    <span className="text-purple-400">{item.tag}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold leading-snug text-white transition group-hover:text-purple-400">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-6 border-t border-[#27272a]/60 pt-4 flex items-center justify-between text-xs font-semibold text-zinc-500 group-hover:text-white transition">
                  <span>Read article</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Insights

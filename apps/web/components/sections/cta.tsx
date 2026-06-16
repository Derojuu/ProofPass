'use client'

import { motion } from 'framer-motion'

const CTA = () => {
  return (
    <section id="contact" className="border-t border-[#27272a]/60 bg-[#09090b]/40">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid gap-12 border border-[#27272a] bg-[#09090b]/60 rounded-2xl p-8 md:grid-cols-2 md:gap-16 md:p-12 lg:p-16 shadow-xl"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-4">Contact Devs</p>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide text-white md:text-4xl">
              Integrate ProofPass Today
            </h2>
            <p className="mt-6 text-sm text-zinc-500 leading-relaxed">
              Ready to implement zero-knowledge credentials in your product? Get in touch with our core developers to get custom circuit designs, audit templates, or Stellar integration advice.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                className="rounded-lg bg-purple-600 hover:bg-purple-500 px-6 py-3.5 text-xs font-bold text-white transition"
                onClick={() => document.querySelector('#workspace')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Launch Dev Sandbox
              </button>
              <button
                type="button"
                className="rounded-lg border border-[#27272a] hover:bg-[#18181b] bg-zinc-950 px-6 py-3.5 text-xs font-bold text-white transition"
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Read ZK Whitepaper
              </button>
            </div>
          </div>
          
          <div className="space-y-8 border-t border-[#27272a] pt-10 md:border-l md:border-t-0 md:border-[#27272a] md:pl-12 md:pt-0">
            {[
              { label: 'Core Dev Email', value: 'admin@proofpass.id' },
              { label: 'GitHub Repository', value: 'github.com/proofpass' },
              { label: 'Discord Support', value: 'discord.gg/proofpass' },
              { label: 'Response time', value: 'Usually within a few hours' },
            ].map((row) => (
              <div key={row.label}>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">{row.label}</p>
                <p className="mt-2 font-heading text-lg font-semibold text-white">{row.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA

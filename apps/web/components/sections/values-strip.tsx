'use client'

import { Shield, EyeOff, CheckCircle2, Zap, KeyRound } from 'lucide-react'
import { motion } from 'framer-motion'

const values = [
  { icon: EyeOff, label: 'Zero Disclosure', text: 'Sensitive inputs never leave your browser.' },
  { icon: Shield, label: 'Math‑Based Trust', text: 'Pure zero-knowledge mathematical proofs.' },
  { icon: CheckCircle2, label: 'Stellar Finality', text: 'On-chain proof verification ledger status.' },
  { icon: Zap, label: 'High Performance', text: 'UltraHonk prover resolves proofs under 3 seconds.' },
  { icon: KeyRound, label: 'Self‑Custodial', text: 'Users retain total ownership of their credentials.' },
]

const ValuesStrip = () => {
  return (
    <section className="border-b border-[#27272a]/60 bg-zinc-950/20">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 mb-3">Our Core Pillars</p>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-wider text-white md:text-3xl">
            Protocol Non‑Negotiables
          </h2>
          <p className="mt-3 text-sm text-zinc-500">
            Engineered from first principles to ensure security, trust, and usability without compromising credentials.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="border border-[#27272a] bg-zinc-950/40 p-6 rounded-xl hover:border-purple-500/20 transition"
              >
                <Icon className="h-8 w-8 text-purple-400" strokeWidth={1.5} />
                <h3 className="mt-4 font-heading text-xs font-bold uppercase tracking-[0.12em] text-white">
                  {v.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">{v.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ValuesStrip

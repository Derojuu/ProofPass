'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/common/section-heading'
import { Cpu, ShieldAlert, KeyRound, Globe } from 'lucide-react'

const categories = [
  {
    name: 'Noir ACIR',
    detail: 'Abstract Circuit Intermediate Representation compiling our constraint checks down to mathematical assertions.',
    icon: Cpu,
  },
  {
    name: 'Barretenberg Backend',
    detail: 'The prover backend executing high-performance Honk proving systems directly client-side.',
    icon: ShieldAlert,
  },
  {
    name: 'Soroban Smart Contract',
    detail: 'Decentralized verifier written in Rust, maintaining user passes on-chain with Freighter auth.',
    icon: KeyRound,
  },
  {
    name: 'Stellar Horizon RPC',
    detail: 'Querying, compiling, and submitting ledger status records in a highly decentralized network.',
    icon: Globe,
  },
]

const Materials = () => {
  return (
    <section id="materials" className="section-y bg-[#09090b] border-b border-[#27272a]/60">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          subtitle="Cryptographic Stack"
          title="Cryptographic Foundations"
          description="ProofPass integrates zero-knowledge cryptography with decentralized ledgers to build a secure identity verifier."
          centered
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = c.icon
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group border border-[#27272a] bg-[#09090b]/40 rounded-xl p-6 hover:border-purple-500/20 transition flex flex-col justify-between"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-950/20 text-purple-400 mb-6">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold uppercase tracking-[0.08em] text-white">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-500">{c.detail}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Materials

'use client'

import {
  Cpu,
  ShieldCheck,
  Smartphone,
  Layers,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/common/section-heading'

const pillars = [
  {
    icon: Cpu,
    title: 'ZK Circuit Optimization',
    body:
      'Writing efficient, low-constraint circuits in Noir. Compiling code to ACIR bytecode and executing proof generation under 3 seconds directly on client-side runtimes.',
  },
  {
    icon: ShieldCheck,
    title: 'Soroban Smart Contracts',
    body:
      'Developing production-ready verifier contracts in Rust using Stellar Soroban SDK. Handling on-chain state storage, events emission, and contract testing.',
  },
  {
    icon: Smartphone,
    title: 'Browser Prover SDK',
    body:
      'Providing browser-native WebAssembly compilation integrations, allowing users to verify identities securely without setting up specialized server provers.',
  },
  {
    icon: Layers,
    title: 'Wallet Integrations',
    body:
      'Connecting to Freighter and key management layers using Stellar Wallets Kit. Securing authorizations with caller signature validations on-chain.',
  },
]

const Services = () => {
  return (
    <section id="services" className="section-y border-b border-[#27272a]/60 bg-[#09090b]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          subtitle="Protocol Capabilities"
          title="Integrated Privacy — End‑to‑End"
          description="Leveraging ZK cryptography and Stellar's Soroban smart contracts to construct a trustless identity layer that balances compliance with privacy."
          centered
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="mt-16 grid gap-px bg-[#27272a]/60 md:grid-cols-2 rounded-xl overflow-hidden border border-[#27272a]"
        >
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <motion.article
                key={p.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                className="bg-[#09090b] p-8 lg:p-10 hover:bg-zinc-950/20 transition-colors"
              >
                <Icon className="h-10 w-10 text-purple-400" strokeWidth={1.25} />
                <h3 className="mt-6 font-heading text-xl font-bold uppercase tracking-[0.06em] text-white">
                  {p.title}
                </h3>
                <p className="mt-4 leading-relaxed text-zinc-500 text-xs sm:text-sm">{p.body}</p>
                <button
                  type="button"
                  className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-purple-400 transition hover:text-cyan-400"
                >
                  View Details
                </button>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services

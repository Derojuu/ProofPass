'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react'
import SectionHeading from '@/components/common/section-heading'

const useCases = [
  {
    title: 'DeFi Regulatory Access',
    place: 'Finance',
    detail: 'Assures KYC compliance by verifying investor age or country limits before allowing pool access.',
  },
  {
    title: 'Age-Gated Web3 Gaming',
    place: 'Gaming',
    detail: 'Protects underage players from adult content and adheres to global ratings without saving user credentials.',
  },
  {
    title: 'Sybil-Resistant Airdrops',
    place: 'Governance',
    detail: 'Validates human identity credentials to prevent multi-account exploiters from draining governance rewards.',
  },
  {
    title: 'Anonymous Voting Protocols',
    place: 'DAO',
    detail: 'Confirms voter eligibility based on token holding or residence checks while preserving secret ballots.',
  },
  {
    title: 'Privacy NFT Mints',
    place: 'NFTs',
    detail: 'Grants whitelist allocations based on credential validation, preserving privacy for buyers.',
  },
]

const Projects = () => {
  const scroller = useRef<HTMLDivElement>(null)

  const scrollByDir = (dir: number) => {
    scroller.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  }

  return (
    <section id="projects" className="section-y border-b border-[#27272a]/60 bg-[#09090b]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionHeading
              subtitle="Use Cases"
              title="Applications of ProofPass"
              description="Explore how decentralized applications leverage ProofPass to verify credentials while preserving identity boundaries."
              centered={false}
            />
          </div>
          <div className="flex gap-2 self-end">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center border border-[#27272a] bg-[#09090b] text-white rounded-lg hover:border-purple-500/40 transition"
              aria-label="Previous"
              onClick={() => scrollByDir(-1)}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center border border-[#27272a] bg-[#09090b] text-white rounded-lg hover:border-purple-500/40 transition"
              aria-label="Next"
              onClick={() => scrollByDir(1)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {useCases.map((uc, i) => (
            <motion.article
              key={uc.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="w-[min(100%,380px)] shrink-0 snap-start border border-[#27272a] bg-zinc-950/40 p-6 rounded-xl flex flex-col justify-between min-h-[200px]"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="bg-purple-950/40 border border-purple-500/20 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-purple-300">
                  {uc.place}
                </span>
                <ShieldCheck className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white">
                  {uc.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">{uc.detail}</p>
                <button
                  type="button"
                  className="mt-4 text-xs font-semibold text-purple-400 hover:text-cyan-400 transition"
                >
                  Read integration specs
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

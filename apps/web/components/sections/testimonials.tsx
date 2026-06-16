'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '@/components/common/section-heading'

const testimonials = [
  {
    id: 1,
    name: 'Elena Rostova',
    role: 'Chief Architect',
    org: 'StellarFi Protocol',
    quote:
      'Integrating ProofPass into our decentralized lending pool took less than a day. The Noir circuit is incredibly lightweight, and the Soroban verification fees on Stellar are negligible.',
  },
  {
    id: 2,
    name: 'Marcus Vance',
    role: 'Founder',
    org: 'CryptaGaming Studios',
    quote:
      'Finally, a ZK identity gateway that does not require complex backend server infrastructure. Proving adult eligibility locally in the browser is the best possible UX for privacy-conscious gamers.',
  },
  {
    id: 3,
    name: 'David Lin',
    role: 'Lead Judge',
    org: 'Web3 Builders Collective',
    quote:
      'ProofPass sets a new standard for decentralized identity on Stellar. The integration with Freighter wallet is seamless, and the on-chain registry design is exceptionally robust.',
  },
]

const Testimonials = () => {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="testimonials" className="border-b border-[#27272a]/60 bg-[#09090b]/20">
      <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-10">
        <SectionHeading
          subtitle="Ecosystem Feedback"
          title="What Builders Say"
          description="Real feedback from developers integrating ProofPass privacy gates."
          centered
        />

        <div className="relative mx-auto mt-14 max-w-4xl border border-[#27272a] bg-[#09090b]/40 rounded-xl p-8 md:p-12 shadow-xl overflow-hidden">
          
          {/* Top accent border */}
          <div className="absolute left-0 top-0 h-1 w-full bg-purple-600" aria-hidden />
          
          <AnimatePresence mode="wait">
            <motion.figure
              key={testimonials[i].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <blockquote className="font-heading text-lg sm:text-xl md:text-2xl font-semibold leading-snug text-white">
                &ldquo;{testimonials[i].quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 border-t border-[#27272a] pt-8">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
                  {testimonials[i].name}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {testimonials[i].role} &middot; {testimonials[i].org}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-center gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition ${idx === i ? 'w-8 bg-purple-500' : 'w-2 bg-[#27272a]'}`}
                onClick={() => setI(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

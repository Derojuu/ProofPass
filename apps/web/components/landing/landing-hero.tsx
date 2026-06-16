'use client'

import Link from 'next/link'
import { ShieldCheck, Lock, Globe2, Gift, BadgeCheck, Eye } from 'lucide-react'

const PROOF_CARDS = [
  { icon: BadgeCheck, label: 'Age ≥ 18', value: 'Verified', note: 'No birthdate shared' },
  { icon: Eye, label: 'Residency', value: 'Private', note: 'Proven, not revealed' },
  { icon: ShieldCheck, label: 'On-chain', value: 'Stellar', note: 'Soroban verified' },
]

export function LandingHero() {
  return (
    <section className="p-hero">
      <div className="p-hero__grid" aria-hidden />

      <div className="p-hero__inner">
        <span className="pill" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }}>
          <Globe2 className="h-3.5 w-3.5" />
          Privacy-Preserving Compliance for Africa
        </span>

        <h1 className="headline-xl" style={{ marginTop: 24 }}>
          Prove you qualify.{' '}
          <span className="hero-accent">Reveal nothing.</span>
        </h1>

        <p className="hero-subtitle">
          ProofPass verifies KYC and compliance checks — age, residency, eligibility —
          with zero-knowledge proofs checked on Stellar. Personal data never leaves the
          device.
        </p>

        <div className="hero-bonus">
          <Gift className="h-4 w-4 shrink-0" style={{ color: '#fff' }} />
          <span>
            Verified once, <b>reusable everywhere</b> — your on-chain pass works across
            providers.
          </span>
        </div>

        <div
          className="flex flex-col items-center gap-3 sm:flex-row"
          style={{ marginTop: 24 }}
        >
          <Link href="/prove" className="btn-yellow">
            Try the Live Demo
          </Link>
          <button
            type="button"
            onClick={() =>
              document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="btn-ghost"
            style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', borderColor: '#9972ff' }}
          >
            How It Works
          </button>
        </div>

        {/* trust line */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#d2c0ff]">
          <span className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 text-[var(--yellow)]" /> Noir UltraHonk
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--yellow)]" /> Soroban Verifier
          </span>
          <span className="flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5 text-[var(--yellow)]" /> Stellar Testnet
          </span>
        </div>

        {/* proof-card grid */}
        <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {PROOF_CARDS.map((c) => (
            <div
              key={c.label}
              className="rounded-2xl bg-white p-4 text-left text-[#1a1240]"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--surface-secondary)] text-[var(--brand-700)]">
                <c.icon className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                {c.label}
              </p>
              <p className="text-lg font-bold">{c.value}</p>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">{c.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LandingHero

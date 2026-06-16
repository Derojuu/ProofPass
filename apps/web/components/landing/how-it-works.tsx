import { Cpu, Wallet, FileCheck2, BadgeCheck } from 'lucide-react'

const STEPS = [
  { icon: Cpu, title: 'Generate Proof', body: 'Enter your data once. A Noir circuit runs in your browser and proves the claim — e.g. age ≥ 18 — without exposing the value.' },
  { icon: Wallet, title: 'Connect Wallet', body: 'Connect Freighter. Your Stellar address becomes the on-chain identity that holds the resulting compliance pass.' },
  { icon: FileCheck2, title: 'Verify On-Chain', body: 'The proof is submitted to a Soroban verifier contract on Stellar and checked, then the result is recorded on-chain.' },
  { icon: BadgeCheck, title: 'Receive Pass', body: 'A reusable, privacy-preserving compliance pass is issued — provable to any provider, revealing nothing but the claim.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="text-center">
      <span className="text-title">The Flow</span>
      <h2 className="headline-l" style={{ marginTop: 12 }}>
        How It Works
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
        Four steps from private data to an on-chain compliance pass — without that data
        ever leaving the device.
      </p>

      <div className="steps-grid">
        {STEPS.map((s, i) => (
          <div key={s.title} className="surface-card flex flex-col items-center p-6 text-center">
            <span className="step-number">{i + 1}</span>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--brand-700)]">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks

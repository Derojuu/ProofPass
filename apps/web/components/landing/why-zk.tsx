import { ShieldOff, ShieldCheck, ArrowRight } from 'lucide-react'

const TRADITIONAL = [
  'Upload your full ID document',
  'Hand over birthdate, address, ID number',
  'Data stored in a hackable database',
  'Re-share everything with each provider',
]

const PROOFPASS = [
  'Prove the claim, share nothing else',
  'Raw data never leaves your device',
  'Nothing sensitive to store or leak',
  'One on-chain pass, reusable anywhere',
]

export function WhyZeroKnowledge() {
  return (
    <section id="why-zk" className="text-center">
      <span className="text-title">The Cryptography</span>
      <h2 className="headline-l" style={{ marginTop: 12 }}>
        Why Zero Knowledge
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
        A zero-knowledge proof lets someone prove a statement is true without revealing the
        data behind it — the difference between sharing your ID and proving you&apos;re eligible.
      </p>

      <div className="mt-10 grid items-stretch gap-5 text-left md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-3xl border border-[#f3b9b9] bg-[#fff5f5] p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fde0e0] text-[#e0463c]">
              <ShieldOff className="h-4.5 w-4.5" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#e0463c]">
              Traditional KYC
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--muted-foreground)]">
            {TRADITIONAL.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e0463c]/60" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center justify-center md:flex">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--brand-700)] shadow-[0_8px_24px_rgba(82,36,206,0.18)]">
            <ArrowRight className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-3xl border border-[#bfeede] bg-[#f1fdf8] p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d6f7e8] text-[#0e9f6e]">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0e9f6e]">
              ProofPass + ZK
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[var(--foreground)]">
            {PROOFPASS.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0e9f6e]" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default WhyZeroKnowledge

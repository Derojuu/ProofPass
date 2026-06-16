import { Cpu, CircleDollarSign, Zap, Network } from 'lucide-react'

const POINTS = [
  { icon: Cpu, title: 'Native ZK primitives', body: 'Protocol 25 & 26 added BN254 host functions and Poseidon hashing — SNARK verification runs efficiently on-chain.' },
  { icon: CircleDollarSign, title: 'Real-world money rails', body: 'Stellar already moves stablecoins and remittances across borders. ProofPass adds the compliance layer they need.' },
  { icon: Zap, title: 'Fast & low-cost', body: 'Sub-cent fees and ~5s finality make per-user verification viable at population scale.' },
  { icon: Network, title: 'Soroban contracts', body: 'A Rust contract platform lets us deploy an auditable verifier any provider can trust.' },
]

export function WhyStellar() {
  return (
    <section id="why-stellar">
      <div className="surface-card grid items-center gap-8 p-8 lg:grid-cols-2 lg:p-12">
        <div className="flex flex-col gap-4">
          <span className="text-title">The Chain</span>
          <h2 className="headline-l">
            Why <span className="text-[var(--brand-700)]">Stellar</span>
          </h2>
          <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
            Stellar is purpose-built for moving real money in the real world, and recent
            protocol releases added the cryptographic foundation modern ZK systems need —
            making it the natural home for privacy-preserving compliance.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {['BN254', 'Poseidon2', 'BLS12-381', 'Soroban', 'Sub-cent fees'].map((t) => (
              <span key={t} className="pill">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--brand-700)]">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyStellar

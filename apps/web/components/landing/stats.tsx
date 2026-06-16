import { EyeOff, CircleDollarSign, Smartphone } from 'lucide-react'

const STATS = [
  { icon: EyeOff, value: '0', label: 'Personal data shared on-chain' },
  { icon: CircleDollarSign, value: '<1¢', label: 'Cost per on-chain verification' },
  { icon: Smartphone, value: '100%', label: 'Proving done in the browser' },
]

export function Stats() {
  return (
    <section className="stats-grid">
      {STATS.map((s) => (
        <div key={s.label}>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-secondary)] text-[var(--brand-700)]">
            <s.icon className="h-6 w-6" />
          </div>
          <p className="headline-l" style={{ marginBottom: 8 }}>
            {s.value}
          </p>
          <p className="text-sm font-bold text-[var(--muted-foreground)]">{s.label}</p>
        </div>
      ))}
    </section>
  )
}

export default Stats

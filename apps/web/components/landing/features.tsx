import { EyeOff, ShieldCheck, Globe2 } from 'lucide-react'

const BLOCKS = [
  {
    tag: 'Privacy First',
    title: 'Your data never leaves your device',
    pillLabel: 'Shared',
    pillValue: 'Nothing',
    description:
      'The proof is generated entirely in your browser. Birthdate, ID numbers and documents stay on your phone — only a compact zero-knowledge proof is ever transmitted.',
    footnote: 'Powered by Noir circuits running client-side with the Barretenberg UltraHonk prover.',
    icon: EyeOff,
    reverse: false,
  },
  {
    tag: 'On-Chain Trust',
    title: 'Verified by a Stellar smart contract',
    pillLabel: 'Checked on',
    pillValue: 'Soroban',
    description:
      'Every proof is submitted to a Soroban verifier contract on Stellar and the result is recorded on-chain. No trusted server, no honour system — anyone can audit it.',
    footnote: 'Sub-cent fees make per-user verification viable at population scale.',
    icon: ShieldCheck,
    reverse: true,
  },
  {
    tag: 'Built for Africa',
    title: 'Compliance without surveillance',
    pillLabel: 'Works on',
    pillValue: 'Any phone',
    description:
      'Designed for cross-border KYC and mobile-money onboarding where millions are coming online under strict rules — and data-protection infrastructure is thin.',
    footnote: 'No app install, no heavyweight SDK. Runs on a low-end Android browser.',
    icon: Globe2,
    reverse: false,
  },
]

export function Features() {
  return (
    <>
      {BLOCKS.map((block) => (
        <section
          key={block.tag}
          id={block.tag === 'Privacy First' ? 'features' : undefined}
          className={`text-image-block ${block.reverse ? 'text-image-block--reverse' : ''}`}
        >
          <div className="text-image-block__inner">
            <div className="text-image-block__text">
              <span className="text-title">{block.tag}</span>
              <h2 className="headline-l">{block.title}</h2>
              <div className="earn-pill">
                <span className="text-sm font-semibold">{block.pillLabel}</span>
                <strong>{block.pillValue}</strong>
              </div>
              <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
                {block.description}
              </p>
              <p className="text-sm text-[var(--muted-foreground)]">{block.footnote}</p>
            </div>

            {/* Visual */}
            <div className="text-image-block__media">
              <div className="flex h-40 w-40 items-center justify-center rounded-[28px] bg-white shadow-[0_12px_40px_rgba(82,36,206,0.18)]">
                <block.icon className="h-16 w-16 text-[var(--brand-700)]" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export default Features

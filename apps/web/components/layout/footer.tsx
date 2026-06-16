import Image from 'next/image'
import Link from 'next/link'

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Live Demo', href: '/prove' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Built With',
    links: [
      { label: 'Noir ZK', href: 'https://noir-lang.org' },
      { label: 'Stellar Soroban', href: 'https://developers.stellar.org/docs/build/smart-contracts' },
      { label: 'Freighter Wallet', href: 'https://www.freighter.app' },
      { label: 'Barretenberg', href: 'https://github.com/AztecProtocol/aztec-packages' },
    ],
  },
  {
    title: 'Network',
    links: [
      {
        label: 'Verifier Contract',
        href: 'https://stellar.expert/explorer/testnet/contract/CC7WZW7MDZYMN5DPRUV65CGYTYTPIPED3ERMCQ7G7ZYBPMKBJRZMIIV7',
      },
      { label: 'Stellar Testnet', href: 'https://stellar.expert/explorer/testnet' },
    ],
  },
]

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="content-container">
        {/* Top CTA row */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="headline-m max-w-md">
            Compliance that respects <span className="hero-accent">privacy</span>.
          </p>
          <Link href="/prove" className="btn-yellow">
            Try the Live Demo
          </Link>
        </div>

        <hr className="footer-spacer" />

        {/* Columns */}
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo mb-4">
              <Image
                src="/white.png"
                alt="ProofPass"
                width={120}
                height={100}
                className="footer-logo__image"
              />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              Privacy-preserving compliance verification. Prove you qualify with
              zero-knowledge proofs, verified on Stellar — built for Africa.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer-col">
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="footer-spacer" />

        <div className="footer-bottom">
          <p>© {year} ProofPass — built for Stellar Hacks: Real-World ZK.</p>
          <p>Noir · Barretenberg UltraHonk · Stellar Soroban</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

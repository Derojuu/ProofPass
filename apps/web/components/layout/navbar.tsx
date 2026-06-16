'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import WalletButton from '@/components/WalletButton'

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Why Stellar', href: '/#why-stellar' },
  { label: 'FAQ', href: '/#faq' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header-wrap">
      <div className="site-header">
        {/* Logo (full wordmark, transparent) */}
        <Link href="/" className="nav-logo" aria-label="ProofPass home">
          <Image
            src="/purple.png"
            alt="ProofPass"
            width={100}
            height={90}
            className="nav-logo__image"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="site-nav hidden flex-1 justify-center md:flex" aria-label="Primary">
          <ul className="site-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <WalletButton />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border)] text-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-2 max-w-[var(--wrapper-width)] md:hidden">
          <nav className="surface-card flex flex-col gap-1 p-3" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-4 py-3 text-sm font-bold text-foreground hover:bg-[var(--surface-secondary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar

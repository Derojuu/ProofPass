"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/icons/Logo";
import { SignUpButton } from "@/components/ui/SignUpButton";
import { assets } from "@/lib/assets";
import { navLinks } from "@/lib/constants";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header-wrap">
      <div className="site-header">
        <Logo />

        <nav
          className={`site-nav ${menuOpen ? "site-nav--open" : ""}`}
          aria-label="Navigation"
        >
          <ul className="site-nav__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="site-nav__mobile-actions">
            <Link href="https://pawns.app/downloads/" className="btn-outline">
              Download
            </Link>
            <SignUpButton fullWidth />
          </div>
        </nav>

        <div className="site-header__actions">
          <Link href="https://dashboard.pawns.app/login" className="header-login">
            Log in
          </Link>
          <Link href="https://pawns.app/downloads/" className="header-download hide-mobile">
            Download
          </Link>
          <button
            type="button"
            className="lang-toggle"
            aria-label="Choose language"
          >
            <Image src={assets.enFlag} alt="" width={26} height={18} />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

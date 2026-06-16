import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/icons/Logo";
import { assets } from "@/lib/assets";
import { footerColumns, socialLinks } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-container">
        <div className="footer-download">
          <p className="headline-m">Get the Money-Making App Made for You</p>
          <div className="footer-download__badges">
            <Link href="https://pawns.app/downloads/" target="_blank" rel="noopener">
              <Image src={assets.googlePlayBadge} alt="Get it on Google Play" width={135} height={40} />
            </Link>
            <Link href="https://pawns.app/downloads/" target="_blank" rel="noopener">
              <Image src={assets.appStoreBadge} alt="Download on the App Store" width={135} height={40} />
            </Link>
          </div>
        </div>

        <hr className="footer-spacer" />

        <div className="footer-grid">
          {footerColumns.map((col) => (
            <div key={col.title} className="footer-col">
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer-col footer-col--contact">
            <p className="footer-col__title">Contact</p>
            <Link href="mailto:support@pawns.app">support@pawns.app</Link>
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <Link key={s.href} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
                  <Image src={s.icon} alt="" width={24} height={24} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <Logo />
          <p className="footer-copyright">© {new Date().getFullYear()} Pawns.app. All rights reserved.</p>
          <div className="footer-partners">
            <p>Partners</p>
            <Image src="/pawns/paypal-logo.svg" alt="PayPal" width={60} height={20} />
            <Image src="/pawns/bicoint-logo.svg" alt="Bitcoin" width={60} height={20} />
            <Image src="/pawns/venmo.svg" alt="Venmo" width={60} height={20} />
          </div>
        </div>
      </div>
    </footer>
  );
}

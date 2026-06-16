import Image from "next/image";
import { assets } from "@/lib/assets";

const badges = [
  { src: assets.trustMask, alt: "Trustpilot", href: undefined },
  { src: assets.trustMcafee, alt: "McAfee", href: undefined },
  { src: assets.trustAvast, alt: "Avast", href: undefined },
  { src: assets.trustKaspersky, alt: "Kaspersky", href: undefined },
  {
    src: assets.trustAppEsteem,
    alt: "AppEsteem",
    href: "https://customer.appesteem.com/certified?vendor=PAWNS",
  },
] as const;

export function TrustBadges() {
  return (
    <section className="trust-badges">
      <p className="text-body-bold text-center">Recognized as safe to use by:</p>
      <div className="trust-badges__row">
        {badges.map((badge) => {
          const img = (
            <Image
              key={badge.alt}
              src={badge.src}
              alt={badge.alt}
              width={badge.alt === "AppEsteem" ? 214 : 160}
              height={64}
              className="trust-badges__img"
            />
          );
          return badge.href ? (
            <a key={badge.alt} href={badge.href} target="_blank" rel="noopener noreferrer">
              {img}
            </a>
          ) : (
            <span key={badge.alt}>{img}</span>
          );
        })}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { assets } from "@/lib/assets";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  return (
    <Link href="/" className="site-logo" aria-label="Pawns.app home">
      <Image
        src={assets.logo}
        alt="Extra income online - Pawns.app"
        width={154}
        height={36}
        priority
        className={variant === "light" ? "brightness-0 invert" : ""}
      />
    </Link>
  );
}

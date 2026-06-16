import { SignUpButton } from "@/components/ui/SignUpButton";

export function MobileBanner() {
  return (
    <aside className="mobile-banner" aria-label="Mobile app download banner">
      <div className="mobile-banner__icon" aria-hidden>
        <span>P</span>
      </div>
      <div className="mobile-banner__text">
        <p className="text-body-bold">Earn money with Pawns.app</p>
        <p className="text-body-s">Download the free app</p>
      </div>
      <SignUpButton className="mobile-banner__cta">Get App</SignUpButton>
    </aside>
  );
}

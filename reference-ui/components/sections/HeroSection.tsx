import Image from "next/image";
import Link from "next/link";
import { SignUpButton } from "@/components/ui/SignUpButton";
import { assets } from "@/lib/assets";
import { REFERRAL_CODE, SIGN_UP_URL, heroGames } from "@/lib/constants";

function DifficultyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" aria-hidden>
      <path
        d="M12.5 4.73V2.5a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v2.25a1 1 0 0 0 .4.8L7.17 8 3.9 10.45a1 1 0 0 0-.4.8v2.25a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2.23a1 1 0 0 0-.4-.8L8.83 8l3.27-2.47a1 1 0 0 0 .4-.8Zm-8-2.23h7v2.23l-.36.27h-6.3l-.34-.25V2.5ZM8 7.38 6.17 6h3.65L8 7.38Zm3.5 6.12h-7v-2.25L7.5 9v1.5a.5.5 0 0 0 1 0V9l3 2.27v2.23Z"
        fill="currentColor"
      />
    </svg>
  );
}

function RatingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7 11H6l-3 2-1-1 1-4-3-2 1-2h4l1-4h1l2 4h4v2l-3 2 1 4-1 1-3-2Z"
        fill="#f4c000"
      />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg style={{ minWidth: 24 }} xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none" aria-hidden>
      <path
        d="M2 21V10H0V4H5.2C5.117 3.85 5.063 3.692 5.038 3.525C5.013 3.358 5 3.183 5 3C5 2.167 5.292 1.458 5.875 0.875C6.458 0.292 7.167 0 8 0C8.383 0 8.742 0.071 9.075 0.213C9.408 0.354 9.717 0.55 10 0.8C10.283 0.533 10.592 0.333 10.925 0.2C11.258 0.067 11.617 0 12 0C12.833 0 13.542 0.292 14.125 0.875C14.708 1.458 15 2.167 15 3C15 3.183 14.983 3.354 14.95 3.513C14.917 3.671 14.867 3.833 14.8 4H20V10H18V21H2ZM12 2C11.717 2 11.479 2.096 11.288 2.288C11.096 2.479 11 2.717 11 3C11 3.283 11.096 3.521 11.288 3.713C11.479 3.904 11.717 4 12 4C12.283 4 12.521 3.904 12.713 3.713C12.904 3.521 13 3.283 13 3C13 2.717 12.904 2.479 12.713 2.288C12.521 2.096 12.283 2 12 2ZM7 3C7 3.283 7.096 3.521 7.288 3.713C7.479 3.904 7.717 4 8 4C8.283 4 8.521 3.904 8.713 3.713C8.904 3.521 9 3.283 9 3C9 2.717 8.904 2.479 8.713 2.288C8.521 2.096 8.283 2 8 2C7.717 2 7.479 2.096 7.288 2.288C7.096 2.479 7 2.717 7 3ZM2 6V8H9V6H2ZM9 19V10H4V19H9ZM11 19H16V10H11V19ZM18 8V6H11V8H18Z"
        fill="#9972ff"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="p-hero">
      <Image src={assets.heroRight} alt="" width={362} height={591} className="hero-decor hero-decor--right" priority />
      <Image src={assets.heroLeft} alt="" width={362} height={591} className="hero-decor hero-decor--left" />
      <Image src={assets.heroMobile} alt="" width={940} height={458} className="hero-decor hero-decor--mobile" priority />

      <div className="hero-inner">
        <div className="hero-badges">
          <Image src={assets.heroTrustpilotBadge} alt="Trustpilot rating" width={300} height={29} />
          <Image src={assets.heroGooglePlayBadge} alt="Google Play rating" width={300} height={43} />
          <Image src={assets.heroAppStoreBadge} alt="App Store rating" width={300} height={45} />
        </div>

        <h1 className="hero-title headline-xl">
          <span>Get Paid</span> To Play Games And Take Surveys
        </h1>

        <div className="hero-content">
          <p className="hero-subtitle">
            Download the free app and <span>cash out from just $5!</span>
          </p>
        </div>

        <div className="hero-button">
          <SignUpButton />
          <div className="bonus-text">
            <GiftIcon />
            <span>
              Sign Up with referral code <b>{REFERRAL_CODE}</b> and get <b>$3 FREE BONUS!</b>
            </span>
          </div>
        </div>

        <div className="games-grid">
          {heroGames.map((item, index) =>
            item.type === "game" ? (
              <article key={item.name} className={`game ${item.hideOnMobile ? "hide-m" : ""}`}>
                <Image src={item.image} alt={item.name} width={160} height={95} className="game-img" />
                <div className="bottom">
                  <span className="text-body-bold">{item.name}</span>
                  <div className="text-body-s">
                    Earn up to <span className="text-body-bold">{item.earnUpTo}</span>
                  </div>
                </div>
                <Link href={SIGN_UP_URL} className="header-banner-button">
                  <span>Sign Up</span>
                </Link>
              </article>
            ) : (
              <article key={`${item.label}-${item.surveyReward}`} className={`card ${index === 1 ? "hide-m" : ""}`}>
                <div className="top">
                  <div className="app-body-xs">{item.label}</div>
                  <div className="check">
                    <Image src={item.icon ?? assets.heroCheck} alt="" width={32} height={32} />
                  </div>
                  <span className="reward">{item.surveyReward}</span>
                </div>
                <div className="bottom">
                  <div className="middle">
                    <div className="combo">
                      <DifficultyIcon />
                      <span className="app-body-xs">{item.difficulty}</span>
                    </div>
                    <div className="combo">
                      <RatingIcon />
                      <span className="app-body-xs">{item.rating}</span>
                    </div>
                  </div>
                  <div className="earn">Earn</div>
                </div>
                <Link href={SIGN_UP_URL} className="header-banner-button">
                  <span>Sign Up</span>
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

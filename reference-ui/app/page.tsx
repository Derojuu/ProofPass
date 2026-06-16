import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBanner } from "@/components/layout/MobileBanner";
import {
  FeatureSections,
  MidPageCta,
} from "@/components/sections/FeatureSections";
import { EarningsCalculator } from "@/components/sections/EarningsCalculator";
import { FaqSection } from "@/components/sections/FaqSection";
import { GettingStarted } from "@/components/sections/GettingStarted";
import { HeroSection } from "@/components/sections/HeroSection";
import { PayoutsCarousel } from "@/components/sections/PayoutsCarousel";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { SafetySwitcher } from "@/components/sections/SafetySwitcher";
import { StatsSection } from "@/components/sections/StatsSection";
import { TrustBadges } from "@/components/sections/TrustBadges";

export default function HomePage() {
  return (
    <>
      <MobileBanner />
      <Header />
      <main>
        <div className="content-container">
          <HeroSection />
          <PayoutsCarousel />
          <StatsSection />
          <FeatureSections />
          <MidPageCta />
          <EarningsCalculator />
          <TrustBadges />
          <SafetySwitcher />
          <GettingStarted />
          <ReviewsCarousel />
          <FaqSection />
          <MidPageCta />
        </div>
      </main>
      <Footer />
    </>
  );
}

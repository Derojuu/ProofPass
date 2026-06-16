import Image from "next/image";
import { SignUpButton } from "@/components/ui/SignUpButton";
import { earningTips, gettingStartedSteps } from "@/lib/constants";

export function GettingStarted() {
  return (
    <section className="getting-started">
      <h2 className="headline-l text-center">How to Get Started With Pawns.app?</h2>
      <div className="getting-started__steps">
        {gettingStartedSteps.map((label, i) => (
          <div key={label} className="getting-started__step">
            <span className="getting-started__number headline-s">{i + 1}</span>
            <p className="text-body-bold text-center">{label}</p>
          </div>
        ))}
      </div>

      <div className="getting-started__detail">
        <h3 className="headline-s">
          Sign in with your credentials and take advantage of all the options to earn:
        </h3>
        <ul className="getting-started__tips">
          {earningTips.map((tip) => (
            <li key={tip.text}>
              <Image src={tip.icon} alt="" width={32} height={32} />
              <p className="text-body-bold">{tip.text}</p>
            </li>
          ))}
        </ul>
        <p className="getting-started__passive text-body">
          Let the app run in the background even after you&apos;re done earning money and rewards
          from surveys and quests to maintain a steady cash flow in a truly passive way.
        </p>
        <SignUpButton />
      </div>
    </section>
  );
}

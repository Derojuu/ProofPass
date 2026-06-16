"use client";

import { useMemo, useState } from "react";
import { SignUpButton } from "@/components/ui/SignUpButton";
import { REFERRAL_CODE } from "@/lib/constants";
import { estimateMonthlyEarnings } from "@/lib/earnings";

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export function EarningsCalculator() {
  const [surveys, setSurveys] = useState(3);
  const [games, setGames] = useState(3);

  const monthly = useMemo(
    () => estimateMonthlyEarnings(surveys, games),
    [surveys, games],
  );

  return (
    <section className="p-earn">
      <div className="p-earn__inner">
        <div className="p-earn__left">
          <h2 className="headline-l">Estimate Your Earnings with Pawns.app Streaks!</h2>
          <p className="p-earn__intro">
            On Pawns.app, you can earn through Surveys and Games. See your estimated weekly
            earnings by maintaining a daily streak!
          </p>

          <div className="earnings-sliders">
            <div className="earnings-slider-group">
              <h3 className="headline-s">Surveys per day</h3>
              <div className="earnings-slider__steps">
                {STEPS.map((n) => (
                  <span
                    key={n}
                    className={n === surveys ? "is-selected" : ""}
                    data-selected={n === surveys || undefined}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={surveys}
                onChange={(e) => setSurveys(Number(e.target.value))}
                className="range-slider"
                aria-label="Surveys per day"
                style={{ "--fill": `${((surveys - 1) / 9) * 100}%` } as React.CSSProperties}
              />
            </div>

            <div className="earnings-slider-group">
              <h3 className="headline-s">Games per day</h3>
              <div className="earnings-slider__steps">
                {STEPS.map((n) => (
                  <span
                    key={n}
                    className={n === games ? "is-selected" : ""}
                    data-selected={n === games || undefined}
                  >
                    {n}
                  </span>
                ))}
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={games}
                onChange={(e) => setGames(Number(e.target.value))}
                className="range-slider"
                aria-label="Games per day"
                style={{ "--fill": `${((games - 1) / 9) * 100}%` } as React.CSSProperties}
              />
            </div>
          </div>
        </div>

        <div className="p-earn__result">
          <p className="headline-xl">${monthly.toFixed(2)}</p>
          <p className="headline-m">per month</p>
          <p className="p-earn__bonus">
            🎁 Sign up with referral code <span className="bonus-code">{REFERRAL_CODE}</span> and
            get $3 bonus!
          </p>
          <SignUpButton fullWidth />
          <p className="p-earn__disclaimer text-body-xs">
            These numbers are only an estimate. The number of available surveys depends on the
            location and user&apos;s activity.
          </p>
        </div>
      </div>
    </section>
  );
}

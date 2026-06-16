"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { payoutMethods } from "@/lib/assets";

export function PayoutsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame: number;
    let offset = 0;
    const step = () => {
      offset += 0.4;
      if (offset >= track.scrollWidth / 2) offset = 0;
      track.style.transform = `translateX(-${offset}px)`;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const items = [...payoutMethods, ...payoutMethods];

  return (
    <section className="payouts-section">
      <p className="payouts-section__label text-title">Payouts in</p>
      <div className="payouts-carousel">
        <div className="payouts-carousel__track" ref={trackRef}>
          {items.map((method, i) => (
            <div key={`${method.name}-${i}`} className="payouts-in-card">
              <div className="payouts-in-card__logo">
                <Image src={method.image} alt="" width={80} height={40} />
              </div>
              <span className="payouts-in-card__name">{method.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

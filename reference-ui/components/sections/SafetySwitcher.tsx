"use client";

import Image from "next/image";
import { useState } from "react";
import { safetyItems } from "@/lib/constants";

export function SafetySwitcher() {
  const [active, setActive] = useState(0);

  return (
    <section className="image-text-switcher">
      <div className="image-text-switcher__inner">
        <div className="image-text-switcher__left">
          <div
            className="image-text-switcher__images"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {safetyItems.map((item) => (
              <div key={item.title} className="image-text-switcher__img-wrap">
                <Image src={item.image} alt="" width={320} height={320} />
              </div>
            ))}
          </div>
        </div>
        <div className="image-text-switcher__right">
          <h2 className="headline-l">Safe, Secure, and Supported</h2>
          <div className="switcher-items">
            {safetyItems.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={`switcher-item ${i === active ? "switcher-item--active" : ""}`}
                onClick={() => setActive(i)}
              >
                <h3 className="headline-s">{item.title}</h3>
                <p>{item.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

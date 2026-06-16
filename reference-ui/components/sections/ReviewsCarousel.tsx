"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { assets } from "@/lib/assets";
import { reviews } from "@/lib/constants";

export function ReviewsCarousel() {
  const [index, setIndex] = useState(0);
  const visible = 3;
  const maxIndex = Math.max(0, reviews.length - visible);

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIndex((i) => Math.min(maxIndex, i + 1)), [maxIndex]);

  return (
    <section className="reviews-section">
      <div className="reviews-section__header">
        <div>
          <h2 className="headline-l">
            Our users love us
            <Image src={assets.avatars} alt="avatar images of pawns.app users" width={120} height={40} className="reviews-avatars" />
          </h2>
          <p className="text-body">
            Here&apos;s what our users worldwide are saying about their experience with Pawns.app:
          </p>
        </div>
        <div className="carousel-controls">
          <button type="button" onClick={prev} aria-label="Previous reviews" disabled={index === 0}>
            <Image src={assets.chevronLeft} alt="" width={24} height={24} />
          </button>
          <button type="button" onClick={next} aria-label="Next reviews" disabled={index >= maxIndex}>
            <Image src={assets.chevronRight} alt="" width={24} height={24} />
          </button>
        </div>
      </div>

      <div className="reviews-track-wrap">
        <div
          className="reviews-track"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {reviews.map((review) => (
            <article key={review.author} className="review-card">
              <Image
                src={review.store === "app-store" ? assets.appStoreStars : assets.googlePlayStars}
                alt={review.store === "app-store" ? "App Store" : "Google Play"}
                width={220}
                height={20}
              />
              <div className="review-card__body">
                <h3 className="headline-s">{review.title}</h3>
                <p>{review.body}</p>
              </div>
              <span className="text-body-bold">{review.author}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

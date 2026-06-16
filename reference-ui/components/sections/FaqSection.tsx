"use client";

import { useState } from "react";
import { faqItems } from "@/lib/constants";

const VISIBLE_COUNT = 4;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? faqItems : faqItems.slice(0, VISIBLE_COUNT);
  const hiddenItems = faqItems.slice(VISIBLE_COUNT);

  return (
    <section className="faq-section">
      <div className="faq-section__inner">
        <div className="faq-section__intro">
          <h2 className="headline-l">Have questions?</h2>
          <p className="headline-sub-headline">
            We&apos;ve got answers. The most common questions answered in one place.
          </p>
        </div>

        <div className="faq-list">
          {visibleItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? "faq-item--open" : ""}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq-toggle" aria-hidden>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-answer" hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}

          {showAll &&
            hiddenItems.map((item, i) => {
              const idx = i + VISIBLE_COUNT;
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? "faq-item--open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className="faq-answer" hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}

          {!showAll && hiddenItems.length > 0 && (
            <button type="button" className="faq-show-more" onClick={() => setShowAll(true)}>
              Show More
            </button>
          )}
          {showAll && (
            <button type="button" className="faq-show-more" onClick={() => setShowAll(false)}>
              Show Less
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

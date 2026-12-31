"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { REF_REVIEWS } from "@/data/reference-content";

export function RefReviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncButtons();
    window.addEventListener("resize", syncButtons, { passive: true });
    return () => window.removeEventListener("resize", syncButtons);
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 378, behavior: "smooth" });
  };

  return (
    <section
      className="cl-reviews"
      id="reviews"
      data-gsap="reviews"
      aria-labelledby="cl-reviews-heading"
    >
      <div className="cl-wrap">
        <div className="cl-reviews-head" data-gsap="reviews-head">
          <div>
            <p className="cl-section-kicker">Testimonials</p>
            <h2 id="cl-reviews-heading" className="cl-h2">
              What Students Say
            </h2>
            <p className="cl-reviews-sub">
              Real stories belong here — swipe through the preview layout below
              and swap in verified student, recruiter, and college quotes before
              publishing.
            </p>
          </div>

          <div className="cl-reviews-controls">
            <button
              type="button"
              className="cl-reviews-arrow"
              aria-label="Previous reviews"
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="cl-reviews-arrow"
              aria-label="Next reviews"
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="cl-reviews-track"
          onScroll={syncButtons}
          tabIndex={0}
          role="region"
          aria-label="Student reviews carousel"
        >
          {REF_REVIEWS.map((item) => (
            <article
              key={item.id}
              className="cl-review-card"
              data-gsap="review-card"
            >
              <div>
                <div
                  className="cl-review-stars"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="cl-review-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="cl-review-top">
                <span
                  className="cl-review-avatar"
                  style={{ background: item.accent, color: item.fg }}
                  aria-hidden="true"
                >
                  {item.initials}
                </span>
                <div>
                  <div className="cl-review-name">{item.name}</div>
                  <div className="cl-review-cohort">{item.cohort}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="cl-reviews-note">
          Sample preview matching the existing Codelemon homepage layout. Edit{" "}
          <code>REF_REVIEWS</code> in <code>data/reference-content.ts</code> to
          replace with verified quotes.
        </p>
      </div>
    </section>
  );
}

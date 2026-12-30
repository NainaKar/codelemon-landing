"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SHOW_PLACEHOLDER_NOTICES } from "@/config/site";
import { SAMPLE_TESTIMONIALS } from "@/data/content";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const total = SAMPLE_TESTIMONIALS.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let timer: ReturnType<typeof setTimeout> | undefined;

    const updateFromScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;

      const trackRect = track.getBoundingClientRect();
      let closestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      cards.forEach((card, idx) => {
        const dist = Math.abs(card.getBoundingClientRect().left - trackRect.left);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
      setAnnouncement(
        `Showing testimonial ${closestIdx + 1} of ${cards.length}: ${SAMPLE_TESTIMONIALS[closestIdx].name}`
      );
    };

    const onScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(updateFromScroll, 120);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (timer) clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToSlide = (targetIndex: number) => {
    const wrapped = (targetIndex + total) % total;
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[wrapped] as HTMLElement | undefined;
    if (!card) return;

    setActiveIndex(wrapped);
    setAnnouncement(
      `Showing testimonial ${wrapped + 1} of ${total}: ${SAMPLE_TESTIMONIALS[wrapped].name}`
    );

    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              What Students Say
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Feedback slots prepared for verified student, recruiter, and
              college stories.
            </p>
            {SHOW_PLACEHOLDER_NOTICES && (
              <p className="mt-2.5 inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/90">
                Placeholder testimonials — replace with verified reviews in
                data/content.ts
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-blue-600 hover:border-blue-600 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-blue-600 hover:border-blue-600 hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Testimonial slides"
          className="carousel-track mt-10 gap-5 pb-2"
        >
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${total}`}
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-[#111c33] p-6 text-white shadow-lg shadow-slate-900/10 sm:w-[46%] lg:w-[31.5%]"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white"
                  >
                    {item.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-300">{item.cohort}</p>
                  </div>
                </div>

                <div
                  className="mt-4 flex items-center gap-0.5 text-amber-400"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-3 text-sm leading-relaxed text-slate-200">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
            </article>
          ))}
        </div>

        {/* Dot markers using shape + color to show active state (WCAG 1.4.1) */}
        <nav
          aria-label="Choose a testimonial"
          className="mt-6 flex items-center justify-center gap-2"
        >
          {SAMPLE_TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Go to testimonial ${idx + 1}: ${item.name}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  isActive
                    ? "w-7 bg-blue-600"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </nav>

        <p className="visually-hidden" role="status" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}

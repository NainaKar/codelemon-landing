"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { LMS_REVIEW_SLOTS } from "@/data/lms-content";
import { JOB_FEED_SLOTS } from "@/data/shared-content";
import { MotionReveal, SpotlightCard } from "@/components/motion/MotionPrimitives";

export function LmsReviewsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = LMS_REVIEW_SLOTS.length;

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + total) % total);
  };
  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % total);
  };

  const visibleSlots = [
    LMS_REVIEW_SLOTS[index],
    LMS_REVIEW_SLOTS[(index + 1) % total],
    LMS_REVIEW_SLOTS[(index + 2) % total],
  ];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      style={{ backgroundColor: "var(--lms-surface)" }}
      className="scroll-mt-16 py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p
                style={{ color: "var(--lms-primary-text)" }}
                className="text-xs font-bold uppercase tracking-[0.18em]"
              >
                Reviews
              </p>
              <h2
                id="reviews-heading"
                data-gsap-heading
                className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14201a] sm:text-4xl lg:text-[2.65rem]"
              >
                Learner, Recruiter &amp; Campus Reviews
              </h2>
              <p
                style={{
                  backgroundColor: "var(--lms-accent-soft)",
                  color: "var(--lms-accent-text)",
                  borderColor: "var(--lms-accent)",
                }}
                className="mt-2.5 inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
              >
                Placeholder slots — replace with verified reviews in data/lms-content.ts
              </p>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs transition-colors hover:bg-slate-900 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={next}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs transition-colors hover:bg-slate-900 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: direction * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -36 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {visibleSlots.map((slot) => (
                <motion.article
                  key={slot.id}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div>
                    <Quote className="h-6 w-6 text-slate-300" aria-hidden="true" />
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {slot.quote}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <span
                      style={
                        slot.accentStyle === "accent"
                          ? {
                              backgroundColor: "var(--lms-accent)",
                              color: "#0f172a",
                            }
                          : slot.accentStyle === "secondary"
                            ? {
                                backgroundColor: "var(--lms-secondary)",
                                color: "#ffffff",
                              }
                            : slot.accentStyle === "dark"
                              ? {
                                  backgroundColor: "var(--lms-dark)",
                                  color: "#ffffff",
                                }
                              : {
                                  backgroundColor: "var(--lms-primary)",
                                  color: "#ffffff",
                                }
                      }
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-xs"
                    >
                      {slot.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{slot.name}</p>
                      <p className="text-xs text-slate-500">{slot.role}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Animated pagination dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {LMS_REVIEW_SLOTS.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to review ${idx + 1}`}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  setDirection(idx > index ? 1 : -1);
                  setIndex(idx);
                }}
                style={
                  active ? { backgroundColor: "var(--lms-primary)" } : undefined
                }
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active ? "w-8" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>

        {/* Concise Jobs & Placement Portal strip */}
        <MotionReveal>
          <div className="mt-14 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p
                  style={{ color: "var(--lms-primary-text)" }}
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Job Portal
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Explore Live Internships &amp; Full-Time Roles
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  No fabricated listings displayed — connect live job feed or open the existing portal directly.
                </p>
              </div>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={EXTERNAL_URLS.jobs}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: "var(--lms-primary)" }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-105"
              >
                <span>Open Job Portal</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>
            <div
              data-gsap-stagger
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {JOB_FEED_SLOTS.map((slot) => (
                <motion.a
                  key={slot.id}
                  data-gsap-item
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  href={slot.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <SpotlightCard
                    spotlightColor="var(--lms-glow-1)"
                    className="h-full rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition-colors hover:border-slate-400"
                  >
                    <span
                      style={{ color: "var(--lms-primary-text)" }}
                      className="text-[11px] font-bold uppercase tracking-wider"
                    >
                      {slot.typeLabel}
                    </span>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {slot.slotLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{slot.note}</p>
                  </SpotlightCard>
                </motion.a>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

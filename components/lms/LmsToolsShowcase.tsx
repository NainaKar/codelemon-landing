"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  FileText,
  Map,
  MessageSquareCode,
  Mic,
  Sparkles,
} from "lucide-react";
import { DESIGN_FEATURES } from "@/data/shared-content";
import { FeaturePreviewPanel } from "@/components/shared/FeaturePreviewPanel";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

const FEATURE_ICONS = {
  MessageSquareCode,
  FileSearch,
  FileText,
  Mic,
  Map,
  Bot,
  Sparkles,
  BookOpen,
  BadgeCheck,
  Briefcase,
};

export function LmsToolsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = DESIGN_FEATURES.length;
  const active = DESIGN_FEATURES[activeIdx];
  const ActiveIcon = FEATURE_ICONS[active.iconName];

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section
      id="features"
      aria-labelledby="lms-tools-heading"
      className="scroll-mt-16 bg-[#fafdf5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p
              style={{ color: "var(--lms-primary-text)" }}
              className="text-xs font-bold uppercase tracking-[0.18em]"
            >
              AI Career &amp; Learning Suite
            </p>
            <h2
              id="lms-tools-heading"
              data-gsap-heading
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14201a] sm:text-4xl lg:text-[2.65rem]"
            >
              Everything Learners Need to Get Job-Ready
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore all 10 tools built into Codelemon—click any module or use the arrows to step through previews.
            </p>
          </div>
        </MotionReveal>

        {/* Scrollable interactive tab rail with spring highlight */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/90 p-1.5 shadow-inner">
          <div
            role="tablist"
            aria-label="Codelemon AI tools"
            className="tablist-scroller flex items-center gap-1"
          >
            {DESIGN_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.iconName];
              const selected = idx === activeIdx;
              return (
                <button
                  key={feat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative inline-flex flex-none items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "text-white"
                      : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lms-tool-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      style={{ backgroundColor: "var(--lms-primary)" }}
                      className="absolute inset-0 rounded-xl shadow-md"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="relative z-10">{feat.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated preview stage */}
        <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(5px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
            >
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: "var(--lms-primary-soft)",
                      color: "var(--lms-primary)",
                    }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl shadow-xs"
                  >
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">
                    {active.audience}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {active.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {active.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.25 }}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: "var(--lms-primary)" }}
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <motion.a
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    href={active.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: "var(--lms-primary)" }}
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-105"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>

                  <div className="flex items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={prev}
                      aria-label="Previous tool"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                    <span className="min-w-[44px] text-center text-xs font-bold text-slate-500">
                      {String(activeIdx + 1).padStart(2, "0")} / {total}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={next}
                      aria-label="Next tool"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span
                        style={{ backgroundColor: "var(--lms-primary)" }}
                        className="h-2.5 w-2.5 rounded-full opacity-75"
                      />
                      <span
                        style={{ backgroundColor: "var(--lms-secondary)" }}
                        className="h-2.5 w-2.5 rounded-full opacity-60"
                      />
                      <span
                        style={{ backgroundColor: "var(--lms-accent)" }}
                        className="h-2.5 w-2.5 rounded-full opacity-80"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500">
                      Codelemon · {active.shortLabel}
                    </span>
                    <span
                      style={{
                        backgroundColor: "var(--lms-accent-soft)",
                        color: "var(--lms-accent-text)",
                        borderColor: "var(--lms-accent)",
                      }}
                      className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                    >
                      UI Preview
                    </span>
                  </div>
                  <div className="bg-white p-5 sm:p-6">
                    <FeaturePreviewPanel feature={active} variant="enterprise" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

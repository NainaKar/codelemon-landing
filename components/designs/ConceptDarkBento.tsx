"use client";

import React, { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Check,
  Command,
  FileSearch,
  FileText,
  GraduationCap,
  Map,
  Menu,
  MessageSquareCode,
  Mic,
  Sparkles,
  X,
} from "lucide-react";
import { EXTERNAL_URLS, SITE_META } from "@/config/site";
import {
  DESIGN_AUDIENCES,
  DESIGN_FEATURES,
  DESIGN_PROGRAMS,
  HOW_IT_WORKS_BY_ROLE,
  JOB_FEED_SLOTS,
  type AudienceKey,
} from "@/data/shared-content";
import { FeaturePreviewPanel } from "@/components/shared/FeaturePreviewPanel";
import { DesignSwitcherBar } from "@/components/shared/DesignSwitcherBar";
import {
  MaskedWords,
  MotionReveal,
  ScrollProgressBar,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";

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

export function ConceptDarkBento() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-dm min-h-screen bg-[#070709] text-zinc-100">
        <ScrollProgressBar colorClass="bg-[#b6f233]" />

        {/* Subtle precision grid & ambient lime/amber glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_15%,rgba(182,242,51,0.10),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.08),transparent_38%),radial-gradient(circle_at_55%_85%,rgba(251,191,36,0.07),transparent_42%)]"
        />

        {/* Sleek floating dark header */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070709]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#top" className="font-grotesk inline-flex items-center gap-2 text-base font-bold tracking-tight text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#b6f233] text-black">
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>codelemon</span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-white/10 bg-zinc-900/70 p-1 md:flex">
              {[
                { label: "Toolkit", href: "#toolkit" },
                { label: "Bento", href: "#bento" },
                { label: "Flow", href: "#flow" },
                { label: "Tracks", href: "#tracks" },
                { label: "Jobs", href: "#jobs" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-zinc-300 hover:text-white"
              >
                Sign In
              </a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#b6f233] px-4 py-2 text-xs font-bold text-black transition-colors hover:bg-[#c8ff4d]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-t border-white/10 bg-[#0b0b0e] px-5 md:hidden"
              >
                <div className="space-y-1 py-4">
                  {[
                    { label: "Toolkit", href: "#toolkit" },
                    { label: "Bento", href: "#bento" },
                    { label: "Flow", href: "#flow" },
                    { label: "Tracks", href: "#tracks" },
                    { label: "Jobs", href: "#jobs" },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-sm text-zinc-200"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="flex gap-2 pt-3">
                    <a
                      href={EXTERNAL_URLS.signIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-full border border-white/20 py-2 text-center text-xs font-semibold"
                    >
                      Sign In
                    </a>
                    <a
                      href={EXTERNAL_URLS.getStarted}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-full bg-[#b6f233] py-2 text-center text-xs font-bold text-black"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top" className="relative z-10">
          {/* Hero with stacked floating animated preview deck */}
          <section className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
            <div className="mx-auto max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="font-code inline-flex items-center gap-2 rounded-full border border-[#b6f233]/35 bg-[#b6f233]/10 px-3.5 py-1 text-[11px] font-medium text-[#d4ff6b]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#b6f233]" aria-hidden="true" />
                <span>Career &amp; Placement OS for Modern Campuses</span>
              </motion.div>

              <h1 className="font-grotesk mt-7 text-4xl font-bold leading-[1.03] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.8rem]">
                <MaskedWords text="Get Hired. Hire Smarter." className="justify-center" />
                <span className="mt-1 block text-[#b6f233]">
                  <MaskedWords text="Place Every Batch." className="justify-center" delay={0.28} />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.45 }}
                className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
              >
                Move your cursor across the bento deck below — every Codelemon module lives in one crisp, focused command workspace.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.52, duration: 0.45 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <motion.a
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  href={EXTERNAL_URLS.startFree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b6f233] px-7 py-3 text-sm font-bold text-black shadow-[0_0_32px_rgba(182,242,51,0.3)]"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  href={EXTERNAL_URLS.atsResumeScanner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-white/30 hover:text-white"
                >
                  Free ATS Score Check
                </motion.a>
              </motion.div>
            </div>

            {/* Interactive Spotlight Command Deck for all 10 tools */}
            <div id="toolkit" className="mt-16 scroll-mt-24">
              <SpotlightCard
                spotlightColor="rgba(182, 242, 51, 0.14)"
                className="rounded-3xl border border-white/12 bg-zinc-950/90 p-2 shadow-2xl"
              >
                <div className="rounded-[1.25rem] border border-white/8 bg-[#0c0c10]">
                  {/* Command pill tab switcher with animated spring layoutId */}
                  <div
                    role="tablist"
                    aria-label="Dark Bento command bar"
                    className="flex items-center gap-1 overflow-x-auto border-b border-white/10 p-3"
                  >
                    {DESIGN_FEATURES.map((feat, idx) => {
                      const Icon = FEATURE_ICONS[feat.iconName];
                      const selected = idx === activeFeatureIdx;
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveFeatureIdx(idx)}
                          className="relative flex flex-none items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors"
                        >
                          {selected && (
                            <motion.span
                              layoutId="bento-command-pill"
                              transition={{ type: "spring", stiffness: 460, damping: 34 }}
                              className="absolute inset-0 rounded-xl bg-[#b6f233]"
                            />
                          )}
                          <Icon
                            className={`relative z-10 h-3.5 w-3.5 ${selected ? "text-black" : "text-zinc-500"}`}
                            aria-hidden="true"
                          />
                          <span className={`relative z-10 whitespace-nowrap ${selected ? "text-black" : "text-zinc-400 hover:text-zinc-200"}`}>
                            {feat.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated canvas */}
                  <div className="p-6 sm:p-8 lg:p-10">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeFeature.id}
                        initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
                      >
                        <div className="lg:col-span-5">
                          <span className="font-code text-[11px] uppercase tracking-widest text-[#fbbf24]">
                            {activeFeature.audience}
                          </span>
                          <h2 className="font-grotesk mt-2 text-3xl font-bold tracking-tight text-white">
                            {activeFeature.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                            {activeFeature.description}
                          </p>
                          <ul className="mt-5 space-y-2.5">
                            {activeFeature.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2 text-xs text-zinc-300">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b6f233]" aria-hidden="true" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                          <motion.a
                            whileHover={{ x: 3 }}
                            href={activeFeature.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black hover:bg-[#b6f233]"
                          >
                            <span>{activeFeature.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </motion.a>
                        </div>

                        <div className="lg:col-span-7">
                          <div className="rounded-2xl border border-white/10 bg-black/50 p-5">
                            <FeaturePreviewPanel feature={activeFeature} variant="futuristic" />
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </section>

          {/* Spatial Bento Audience Grid with cursor spotlights */}
          <section id="bento" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <MotionReveal>
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#b6f233]">
                Audience Bento
              </p>
              <h2 className="font-grotesk mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Built for three sides of hiring.
              </h2>
            </MotionReveal>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
              {DESIGN_AUDIENCES.map((aud, idx) => {
                const Icon =
                  aud.id === "students"
                    ? GraduationCap
                    : aud.id === "recruiters"
                      ? Briefcase
                      : Building2;
                const spanClass =
                  idx === 0
                    ? "lg:col-span-6"
                    : idx === 1
                      ? "lg:col-span-6"
                      : "lg:col-span-12";
                const spot =
                  idx === 0
                    ? "rgba(182, 242, 51, 0.16)"
                    : idx === 1
                      ? "rgba(56, 189, 248, 0.16)"
                      : "rgba(251, 191, 36, 0.16)";
                return (
                  <MotionReveal key={aud.id} delay={idx * 0.08} className={spanClass}>
                    <SpotlightCard
                      spotlightColor={spot}
                      className="h-full rounded-3xl border border-white/10 bg-zinc-950/80 p-7 transition-colors hover:border-white/25"
                    >
                      <div className={`grid h-full gap-6 ${idx === 2 ? "lg:grid-cols-12 lg:items-center" : ""}`}>
                        <div className={idx === 2 ? "lg:col-span-6" : ""}>
                          <div className="flex items-center justify-between">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/5 text-[#b6f233]">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="font-code text-xs text-zinc-500">{aud.number}</span>
                          </div>
                          <h3 className="font-grotesk mt-5 text-2xl font-bold text-white">
                            {aud.title}
                          </h3>
                          <p className="mt-2 text-sm text-zinc-400">{aud.description}</p>
                          <a
                            href={aud.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#b6f233] hover:text-white"
                          >
                            <span>{aud.ctaLabel}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                        <ul className={`space-y-2.5 border-t border-white/10 pt-5 ${idx === 2 ? "lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" : ""}`}>
                          {aud.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2.5 text-xs text-zinc-300">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </MotionReveal>
                );
              })}
            </div>
          </section>

          {/* How It Works */}
          <section id="flow" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="font-code text-xs uppercase tracking-[0.2em] text-[#38bdf8]">
                  How It Works
                </p>
                <h2 className="font-grotesk mt-2 text-3xl font-bold text-white">
                  Four clean steps to launch.
                </h2>
              </div>
              <div className="inline-flex rounded-full border border-white/12 bg-zinc-900/70 p-1">
                {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJourneyRole(key)}
                    className="relative rounded-full px-4 py-1.5 text-xs font-semibold capitalize"
                  >
                    {journeyRole === key && (
                      <motion.span
                        layoutId="bento-role-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#b6f233]"
                      />
                    )}
                    <span className={`relative z-10 ${journeyRole === key ? "text-black" : "text-zinc-400"}`}>
                      {key}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.ol
                key={journeyRole}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {steps.map((s) => (
                  <li key={s.step} className="rounded-2xl border border-white/10 bg-zinc-950 p-6">
                    <span className="font-code text-xs font-bold text-[#fbbf24]">
                      STEP {s.step}
                    </span>
                    <h3 className="font-grotesk mt-3 text-base font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">{s.detail}</p>
                  </li>
                ))}
              </motion.ol>
            </AnimatePresence>
          </section>

          {/* Programs & Jobs */}
          <section id="tracks" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <p className="font-code text-xs uppercase tracking-[0.2em] text-[#fbbf24]">
              Programs &amp; Certifications
            </p>
            <h2 className="font-grotesk mt-2 text-3xl font-bold text-white">
              Structured tracks for real roles.
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {DESIGN_PROGRAMS.map((prog) => (
                <SpotlightCard
                  key={prog.id}
                  spotlightColor="rgba(56, 189, 248, 0.14)"
                  className="rounded-2xl border border-white/10 bg-zinc-950/90 p-6"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-code uppercase text-[#38bdf8]">{prog.type}</span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-zinc-300">
                        {prog.duration}
                      </span>
                    </div>
                    <h3 className="font-grotesk mt-4 text-lg font-bold text-white">{prog.title}</h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">{prog.summary}</p>
                    <a
                      href={prog.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#b6f233] hover:text-white"
                    >
                      <span>{prog.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          <section id="jobs" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-dashed border-white/20 bg-zinc-950/60 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-grotesk text-2xl font-bold text-white">Job Portal Slots</h2>
                  <p className="text-xs text-zinc-400">Placeholder slots — no fabricated listings shown.</p>
                </div>
                <a
                  href={EXTERNAL_URLS.jobs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-black hover:bg-[#b6f233]"
                >
                  <span>Open Live Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                {JOB_FEED_SLOTS.map((slot) => (
                  <div key={slot.id} className="rounded-xl border border-white/10 bg-black/40 p-4">
                    <span className="font-code text-[10px] uppercase text-[#fbbf24]">{slot.typeLabel}</span>
                    <p className="mt-1.5 text-sm font-bold text-white">{slot.slotLabel}</p>
                    <p className="mt-1 text-xs text-zinc-400">{slot.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bold Final CTA */}
          <section className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
            <MotionReveal>
              <h2 className="font-grotesk text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to run your career like a{" "}
                <span className="text-[#b6f233]">pro system?</span>
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={EXTERNAL_URLS.getStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b6f233] px-8 py-3.5 text-sm font-bold text-black"
                >
                  <span>Launch Codelemon</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <a
                  href={EXTERNAL_URLS.signIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Sign In
                </a>
              </div>
            </MotionReveal>
          </section>
        </main>

        <footer className="relative z-10 border-t border-white/10 pb-24 pt-8 text-xs text-zinc-500">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span>© {SITE_META.copyrightYear} Codelemon · Concept B — Spatial Dark Bento</span>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-[#b6f233]">
              Contact Platform →
            </a>
          </div>
        </footer>

        <DesignSwitcherBar current="concept-b" theme="dark" />
      </div>
    </MotionConfig>
  );
}

"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  FileSearch,
  FileText,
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
  KineticMarquee,
  MaskedWords,
  MotionReveal,
  ScrollProgressBar,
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

const MARQUEE_ITEMS = DESIGN_FEATURES.map((f) => f.title);

export function ConceptEditorial() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const heroImageWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroImageWrap,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(heroScroll, [0, 1], ["-6%", "8%"]);
  const imageScale = useTransform(heroScroll, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-grotesk min-h-screen bg-[#f5f2eb] text-[#111111]">
        <ScrollProgressBar colorClass="bg-[#1d4ed8]" />

        {/* Editorial Top Header */}
        <header className="sticky top-0 z-40 border-b border-[#111111]/12 bg-[#f5f2eb]/92 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8">
            <a href="#top" className="inline-flex items-center gap-2 font-bold tracking-[-0.03em] text-lg">
              <span className="inline-block h-3 w-3 rounded-full bg-[#c8f000] ring-2 ring-[#111111]" aria-hidden="true" />
              <span>CODELEMON</span>
              <span className="font-code hidden text-[10px] font-medium uppercase tracking-widest text-neutral-500 sm:inline">
                / Edition 2026
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
              {[
                { label: "Index", href: "#features" },
                { label: "Audiences", href: "#audiences" },
                { label: "Process", href: "#process" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-neutral-700 transition-colors hover:text-[#1d4ed8]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#111111] underline-offset-4 hover:underline"
              >
                Sign In
              </a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-5 py-2 text-sm font-semibold text-[#c8f000] transition-colors hover:bg-[#1d4ed8] hover:text-white"
              >
                <span>Get Started</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/20 md:hidden"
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
                className="overflow-hidden border-t border-[#111111]/12 bg-[#f5f2eb] px-5 md:hidden"
              >
                <div className="space-y-1 py-4">
                  {[
                    { label: "Index", href: "#features" },
                    { label: "Audiences", href: "#audiences" },
                    { label: "Process", href: "#process" },
                    { label: "Programs", href: "#programs" },
                    { label: "Jobs", href: "#jobs" },
                  ].map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-base font-semibold"
                    >
                      {item.label}
                    </a>
                  ))}
                  <div className="flex gap-2 pt-3">
                    <a
                      href={EXTERNAL_URLS.signIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-full border border-[#111111]/25 py-2.5 text-center text-sm font-semibold"
                    >
                      Sign In
                    </a>
                    <a
                      href={EXTERNAL_URLS.getStarted}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 rounded-full bg-[#111111] py-2.5 text-center text-sm font-semibold text-[#c8f000]"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* Editorial Poster Hero */}
          <section className="mx-auto max-w-[1380px] px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-code text-xs uppercase tracking-[0.2em] text-[#1d4ed8]"
            >
              AI-Powered Career &amp; Placement Platform
            </motion.p>

            <h1 className="mt-5 max-w-5xl text-[clamp(3rem,8vw,6.8rem)] leading-[0.94] tracking-[-0.03em]">
              <span className="font-editorial block font-normal">
                <MaskedWords text="Get hired." delay={0.05} />
              </span>
              <span className="font-editorial block italic text-[#1d4ed8]">
                <MaskedWords text="Hire smarter." delay={0.22} />
              </span>
              <span className="mt-1 block font-bold tracking-[-0.04em]">
                <MaskedWords text="Place every batch." delay={0.38} />
              </span>
            </h1>

            <div className="mt-10 grid grid-cols-1 items-end gap-8 border-t border-[#111111]/15 pt-8 lg:grid-cols-12">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="max-w-lg text-base leading-relaxed text-neutral-700 lg:col-span-6"
              >
                One refined workspace connecting AI mock interviews, ATS resume scoring, spoken English coaching, roadmaps, certifications, and campus placements.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:justify-end"
              >
                <motion.a
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  href={EXTERNAL_URLS.startFree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1d4ed8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={EXTERNAL_URLS.atsResumeScanner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111111]/30 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#111111]"
                >
                  ATS Resume Check
                </motion.a>
              </motion.div>
            </div>

            {/* Scroll-linked parallax editorial photo strip */}
            <div
              ref={heroImageWrap}
              className="relative mt-12 overflow-hidden rounded-[2rem] border border-[#111111]/15 bg-[#111111]"
            >
              <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[500px]">
                <motion.div
                  style={{ y: imageY, scale: imageScale }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/images/hero-students.jpg"
                    alt="University students smiling around a laptop in a modern hall"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                  <p className="font-editorial text-2xl italic sm:text-3xl">
                    Built for Students, Recruiters &amp; College Placement Cells
                  </p>
                  <span className="font-code rounded-full bg-[#c8f000] px-3.5 py-1 text-[11px] font-bold uppercase text-[#111111]">
                    10 Modules · 1 Platform
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Infinite Kinetic Marquee with Pause Button */}
          <KineticMarquee items={MARQUEE_ITEMS} />

          {/* Interactive Feature Index (10 tools with animated layoutId underline + preview) */}
          <section id="features" className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:py-28">
            <MotionReveal>
              <div className="flex flex-col justify-between gap-4 border-b border-[#111111]/15 pb-8 lg:flex-row lg:items-end">
                <div>
                  <p className="font-code text-xs uppercase tracking-[0.18em] text-[#1d4ed8]">
                    01 / Interactive Feature Index
                  </p>
                  <h2 className="font-editorial mt-2 text-5xl leading-none tracking-tight sm:text-6xl">
                    Every tool, <span className="italic">refined.</span>
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-neutral-600">
                  Select any item in the index to preview how Codelemon supports interview prep, learning, and hiring.
                </p>
              </div>
            </MotionReveal>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left interactive index list */}
              <div
                role="tablist"
                aria-label="Editorial feature index"
                className="divide-y divide-[#111111]/12 border-b border-[#111111]/12 lg:col-span-5"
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
                      className="group relative flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors"
                    >
                      {selected && (
                        <motion.span
                          layoutId="editorial-active-row"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                          className="absolute inset-0 -mx-3 rounded-xl bg-[#c8f000]/75"
                        />
                      )}
                      <div className="relative z-10 flex items-center gap-3.5">
                        <span className="font-code text-xs text-neutral-500">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <Icon
                          className={`h-4 w-4 ${selected ? "text-[#111111]" : "text-neutral-500 group-hover:text-[#1d4ed8]"}`}
                          aria-hidden="true"
                        />
                        <span className={`text-base font-semibold ${selected ? "text-[#111111]" : "text-neutral-700 group-hover:text-[#111111]"}`}>
                          {feat.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`relative z-10 h-4 w-4 transition-transform ${
                          selected ? "translate-x-0.5 text-[#111111]" : "text-neutral-400 group-hover:translate-x-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right sticky animated preview stage */}
              <div className="lg:col-span-7">
                <div className="sticky top-24 overflow-hidden rounded-[2rem] border border-[#111111]/15 bg-white p-6 shadow-xl shadow-black/5 sm:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFeature.id}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-code rounded-full border border-[#111111]/15 bg-[#f5f2eb] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-700">
                          {activeFeature.audience}
                        </span>
                        <span className="font-code text-xs text-neutral-400">
                          Module {String(activeFeatureIdx + 1).padStart(2, "0")} / 10
                        </span>
                      </div>

                      <h3 className="font-editorial mt-4 text-4xl leading-tight">
                        {activeFeature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {activeFeature.description}
                      </p>

                      <div className="mt-6 rounded-2xl border border-neutral-200 bg-[#faf9f5] p-5">
                        <FeaturePreviewPanel feature={activeFeature} variant="enterprise" />
                      </div>

                      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {activeFeature.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-neutral-700">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex items-center justify-between border-t border-neutral-200/80 pt-5">
                        <span className="text-[11px] text-neutral-500">
                          Swap in real screenshot via <code className="text-neutral-800">public/screenshots/</code>
                        </span>
                        <motion.a
                          whileHover={{ x: 2 }}
                          href={activeFeature.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold text-[#c8f000]"
                        >
                          <span>{activeFeature.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </motion.a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* Audiences — Magazine Spread Cards */}
          <section id="audiences" className="border-t border-[#111111]/12 bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
              <MotionReveal>
                <p className="font-code text-xs uppercase tracking-[0.18em] text-[#1d4ed8]">
                  02 / Who It&apos;s For
                </p>
                <h2 className="font-editorial mt-2 text-5xl sm:text-6xl">
                  Three roles, <span className="italic text-[#1d4ed8]">one rhythm.</span>
                </h2>
              </MotionReveal>

              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
                {DESIGN_AUDIENCES.map((aud, i) => (
                  <MotionReveal key={aud.id} delay={i * 0.08}>
                    <motion.article
                      whileHover={{ y: -6 }}
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#111111]/15 bg-[#f5f2eb]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <Image
                          src={aud.imageSrc}
                          alt={aud.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <span className="font-code absolute left-4 top-4 rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-[#c8f000]">
                          {aud.number} · {aud.title.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-editorial text-3xl leading-tight">{aud.headline}</h3>
                        <p className="mt-2 text-sm text-neutral-600">{aud.description}</p>
                        <ul className="mt-5 flex-1 space-y-2 border-t border-[#111111]/10 pt-4 text-xs text-neutral-800">
                          {aud.benefits.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={aud.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:text-[#1d4ed8]"
                        >
                          <span>{aud.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </motion.article>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section id="process" className="border-t border-[#111111]/12 bg-[#f5f2eb] py-20 lg:py-24">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="font-code text-xs uppercase tracking-[0.18em] text-[#1d4ed8]">
                    03 / How It Works
                  </p>
                  <h2 className="font-editorial mt-2 text-5xl">Four deliberate steps.</h2>
                </div>
                <div className="inline-flex rounded-full border border-[#111111]/20 bg-white p-1">
                  {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setJourneyRole(key)}
                      className="relative rounded-full px-4 py-1.5 text-xs font-bold capitalize"
                    >
                      {journeyRole === key && (
                        <motion.span
                          layoutId="editorial-role-pill"
                          transition={{ type: "spring", stiffness: 450, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#111111]"
                        />
                      )}
                      <span className={`relative z-10 ${journeyRole === key ? "text-[#c8f000]" : "text-neutral-700"}`}>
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
                  className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {steps.map((s) => (
                    <li
                      key={s.step}
                      className="border-t-2 border-[#111111] pt-5"
                    >
                      <span className="font-editorial text-4xl italic text-[#1d4ed8]">{s.step}</span>
                      <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                      <p className="mt-2 text-sm text-neutral-600">{s.detail}</p>
                    </li>
                  ))}
                </motion.ol>
              </AnimatePresence>
            </div>
          </section>

          {/* Programs & Jobs */}
          <section id="programs" className="border-t border-[#111111]/12 bg-white py-20 lg:py-24">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
              <p className="font-code text-xs uppercase tracking-[0.18em] text-[#1d4ed8]">
                04 / Programs &amp; Certifications
              </p>
              <h2 className="font-editorial mt-2 text-5xl">Career tracks &amp; exam prep.</h2>

              <div className="mt-10 divide-y divide-[#111111]/12 border-y border-[#111111]/15">
                {DESIGN_PROGRAMS.map((prog, i) => (
                  <motion.a
                    key={prog.id}
                    href={prog.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="grid grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-[#f5f2eb]/70 sm:px-4 md:grid-cols-12"
                  >
                    <span className="font-code text-xs text-neutral-500 md:col-span-1">
                      0{i + 1}
                    </span>
                    <span className="text-lg font-bold md:col-span-4">{prog.title}</span>
                    <span className="text-sm text-neutral-600 md:col-span-4">{prog.summary}</span>
                    <span className="font-code text-xs font-semibold uppercase text-[#1d4ed8] md:col-span-2 md:text-right">
                      {prog.duration}
                    </span>
                    <span className="inline-flex justify-end md:col-span-1">
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </section>

          <section id="jobs" className="bg-[#f5f2eb] py-16">
            <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="font-code text-xs uppercase tracking-[0.18em] text-[#1d4ed8]">
                    05 / Job Portal
                  </p>
                  <h2 className="font-editorial mt-1 text-4xl">Live openings slots</h2>
                  <p className="mt-1 text-xs text-neutral-600">Honest placeholders — no invented listings.</p>
                </div>
                <a
                  href={EXTERNAL_URLS.jobs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#1d4ed8] hover:underline"
                >
                  Open Live Portal →
                </a>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {JOB_FEED_SLOTS.map((slot) => (
                  <a
                    key={slot.id}
                    href={slot.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-dashed border-[#111111]/30 bg-white/70 p-5 transition-colors hover:bg-white"
                  >
                    <span className="font-code text-[11px] font-bold uppercase text-[#1d4ed8]">
                      {slot.typeLabel}
                    </span>
                    <p className="mt-2 font-bold">{slot.slotLabel}</p>
                    <p className="mt-1 text-xs text-neutral-600">{slot.note}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Dramatic Editorial CTA */}
          <section className="bg-[#111111] px-5 py-24 text-center text-[#f5f2eb] sm:px-8">
            <MotionReveal>
              <p className="font-code text-xs uppercase tracking-[0.2em] text-[#c8f000]">
                Start Today
              </p>
              <h2 className="font-editorial mx-auto mt-4 max-w-3xl text-5xl leading-none sm:text-7xl">
                Stop guessing. <span className="italic text-[#c8f000]">Get ready.</span>
              </h2>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={EXTERNAL_URLS.getStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c8f000] px-8 py-3.5 text-sm font-bold text-[#111111]"
                >
                  <span>Start Free on Codelemon</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <a
                  href={EXTERNAL_URLS.signIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Sign In
                </a>
              </div>
            </MotionReveal>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-[#111111] pb-24 pt-8 text-xs text-neutral-400">
          <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-4 px-5 sm:flex-row sm:px-8">
            <span>© {SITE_META.copyrightYear} Codelemon · Concept A — Kinetic Swiss Editorial</span>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-[#c8f000]">
              Contact Platform →
            </a>
          </div>
        </footer>

        <DesignSwitcherBar current="concept-a" theme="light" />
      </div>
    </MotionConfig>
  );
}

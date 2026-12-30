"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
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

const PROGRAM_COLORS = {
  blue: "bg-[#60a5fa]",
  orange: "bg-[#ff8a5b]",
  purple: "bg-[#c4b5fd]",
  pink: "bg-[#f9a8d4]",
  emerald: "bg-[#34d399]",
  indigo: "bg-[#818cf8]",
};

export function ConceptCitrusStudio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <MotionConfig reducedMotion="user">
      <div className="font-outfit min-h-screen bg-[#fffdf4] text-[#111111]">
        <ScrollProgressBar colorClass="bg-[#ff6b35]" />

        {/* Crisp Neo-Brutal Header */}
        <header className="sticky top-0 z-40 border-b-[2.5px] border-[#111111] bg-[#fffdf4]">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#top" className="font-grotesk inline-flex items-center gap-2 text-xl font-bold tracking-tight">
              <span className="brutal-shadow-sm inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#111111] bg-[#fde047] text-sm font-black">
                C
              </span>
              <span>CODELEMON</span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
              {[
                { label: "Tools", href: "#tools" },
                { label: "For You", href: "#for-you" },
                { label: "Steps", href: "#steps" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2.5 py-1 text-sm font-bold transition-colors hover:bg-[#fde047]"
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
                className="text-sm font-bold underline-offset-4 hover:underline"
              >
                Sign In
              </a>
              <motion.a
                whileHover={{ x: -2, y: -2 }}
                whileTap={{ x: 2, y: 2 }}
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-shadow-sm inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111111] bg-[#2563eb] px-4 py-2 text-sm font-bold text-white"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="brutal-shadow-sm inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#fde047] md:hidden"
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
                className="overflow-hidden border-t-2 border-[#111111] bg-[#fde047] px-5 md:hidden"
              >
                <div className="space-y-2 py-4">
                  {[
                    { label: "Tools", href: "#tools" },
                    { label: "For You", href: "#for-you" },
                    { label: "Steps", href: "#steps" },
                    { label: "Programs", href: "#programs" },
                    { label: "Jobs", href: "#jobs" },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-1.5 text-base font-bold"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="flex gap-2 pt-2">
                    <a
                      href={EXTERNAL_URLS.signIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-shadow-sm flex-1 rounded-xl border-2 border-[#111111] bg-white py-2 text-center text-sm font-bold"
                    >
                      Sign In
                    </a>
                    <a
                      href={EXTERNAL_URLS.getStarted}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-shadow-sm flex-1 rounded-xl border-2 border-[#111111] bg-[#2563eb] py-2 text-center text-sm font-bold text-white"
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
          {/* Playful High-Energy Citrus Hero */}
          <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <motion.span
                  initial={{ rotate: -6, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: -2, scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="brutal-shadow-sm inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#fde047] px-4 py-1.5 text-xs font-black uppercase tracking-wider"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  AI Career &amp; Placement Studio
                </motion.span>

                <h1 className="font-grotesk mt-6 text-5xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]">
                  <MaskedWords text="Get Hired." />
                  <span className="mt-1 inline-block rounded-2xl border-[2.5px] border-[#111111] bg-[#34d399] px-3 py-0.5 brutal-shadow-sm">
                    Hire Smarter.
                  </span>
                  <span className="mt-2 block text-[#2563eb]">
                    <MaskedWords text="Place Every Batch." delay={0.28} />
                  </span>
                </h1>

                <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-neutral-800 sm:text-lg">
                  Zero boring dashboards. Codelemon packs AI mock interviews, ATS resume checks, English practice, courses, and job matching into one energetic toolkit for students, recruiters, and colleges.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <motion.a
                    whileHover={{ x: -3, y: -3 }}
                    whileTap={{ x: 2, y: 2 }}
                    href={EXTERNAL_URLS.startFree}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-shadow inline-flex items-center gap-2 rounded-2xl border-[2.5px] border-[#111111] bg-[#ff6b35] px-7 py-3.5 text-sm font-extrabold text-white"
                  >
                    <span>Start Free</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                  <motion.a
                    whileHover={{ x: -3, y: -3 }}
                    whileTap={{ x: 2, y: 2 }}
                    href={EXTERNAL_URLS.atsResumeScanner}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-shadow inline-flex items-center gap-2 rounded-2xl border-[2.5px] border-[#111111] bg-white px-6 py-3.5 text-sm font-extrabold text-[#111111]"
                  >
                    Free ATS Check
                  </motion.a>
                </div>
              </div>

              {/* Tactile Collage Photo Card with bouncing stickers */}
              <div className="relative lg:col-span-6">
                <motion.div
                  initial={{ opacity: 0, y: 24, rotate: 2 }}
                  animate={{ opacity: 1, y: 0, rotate: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.2 }}
                  className="brutal-shadow-lg relative overflow-hidden rounded-[2rem] border-[3px] border-[#111111] bg-white p-2.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] border-2 border-[#111111]">
                    <Image
                      src="/images/hero-students.jpg"
                      alt="Students collaborating on a laptop with smiles"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="brutal-shadow-sm absolute -left-3 -top-5 hidden -rotate-6 items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#fde047] px-4 py-2 text-xs font-black sm:flex"
                >
                  <MessageSquareCode className="h-4 w-4" aria-hidden="true" />
                  AI Interviews!
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="brutal-shadow-sm absolute -bottom-5 -right-2 hidden rotate-3 items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#60a5fa] px-4 py-2 text-xs font-black text-white sm:flex"
                >
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  10 Tools Inside
                </motion.div>
              </div>
            </div>
          </section>

          {/* Energetic Citrus Ticker */}
          <KineticMarquee
            items={[
              "AI Mock Interviews",
              "ATS Resume Scoring",
              "Resume Builder",
              "AI English Tutor",
              "Career Roadmap",
              "AI Tutor",
              "Summarizer",
              "Courses & Certs",
              "Job Portal",
            ]}
            wrapperClass="border-y-[2.5px] border-[#111111] bg-[#fde047] text-[#111111]"
            itemClass="font-grotesk text-sm font-black uppercase tracking-wider"
            buttonClass="border-2 border-[#111111] bg-white text-[#111111] brutal-shadow-sm"
          />

          {/* Tactile Card-Deck Feature Showcase */}
          <section id="tools" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <MotionReveal>
              <div className="text-center">
                <span className="brutal-shadow-sm inline-block -rotate-1 rounded-xl border-2 border-[#111111] bg-[#c4b5fd] px-3.5 py-1 text-xs font-black uppercase tracking-wider">
                  Interactive Tool Deck
                </span>
                <h2 className="font-grotesk mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                  Click any sticker to flip the card
                </h2>
              </div>
            </MotionReveal>

            <div
              role="tablist"
              aria-label="Citrus Studio tools"
              className="mt-10 flex flex-wrap justify-center gap-2.5"
            >
              {DESIGN_FEATURES.map((feat, idx) => {
                const Icon = FEATURE_ICONS[feat.iconName];
                const selected = idx === activeFeatureIdx;
                return (
                  <motion.button
                    key={feat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 1 }}
                    onClick={() => setActiveFeatureIdx(idx)}
                    className={`brutal-shadow-sm inline-flex items-center gap-1.5 rounded-xl border-2 border-[#111111] px-4 py-2 text-xs font-extrabold transition-colors sm:text-sm ${
                      selected
                        ? "bg-[#2563eb] text-white"
                        : "bg-white text-[#111111] hover:bg-[#fde047]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feat.shortLabel}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mx-auto mt-10 max-w-5xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.id}
                  initial={{ opacity: 0, rotate: -1.5, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
                  exit={{ opacity: 0, rotate: 1.5, scale: 0.96, y: -12 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="brutal-shadow-lg grid grid-cols-1 items-center gap-8 rounded-[2rem] border-[3px] border-[#111111] bg-white p-6 sm:p-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <span className="inline-block rounded-lg border-2 border-[#111111] bg-[#fde047] px-3 py-0.5 text-xs font-black">
                      {activeFeature.audience}
                    </span>
                    <h3 className="font-grotesk mt-4 text-3xl font-bold leading-tight">
                      {activeFeature.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-700">
                      {activeFeature.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {activeFeature.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs font-semibold text-neutral-800">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#111111] bg-[#34d399]">
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.a
                      whileHover={{ x: -2, y: -2 }}
                      whileTap={{ x: 2, y: 2 }}
                      href={activeFeature.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-shadow-sm mt-7 inline-flex items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#ff6b35] px-5 py-2.5 text-xs font-black text-white"
                    >
                      <span>{activeFeature.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </motion.a>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border-2 border-[#111111] bg-[#fffdf4] p-5">
                      <FeaturePreviewPanel feature={activeFeature} variant="edtech" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* Audiences */}
          <section id="for-you" className="border-y-[2.5px] border-[#111111] bg-[#e0f2fe] py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <MotionReveal>
                <h2 className="font-grotesk text-center text-4xl font-bold tracking-tight sm:text-5xl">
                  Built for the whole placement team
                </h2>
              </MotionReveal>

              <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
                {DESIGN_AUDIENCES.map((aud, i) => {
                  const bg = i === 0 ? "bg-[#fde047]" : i === 1 ? "bg-[#34d399]" : "bg-[#c4b5fd]";
                  return (
                    <MotionReveal key={aud.id} delay={i * 0.08}>
                      <motion.article
                        whileHover={{ y: -6, x: -2 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`brutal-shadow flex h-full flex-col overflow-hidden rounded-[2rem] border-[2.5px] border-[#111111] ${bg}`}
                      >
                        <div className="p-3 pb-0">
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] border-2 border-[#111111]">
                            <Image
                              src={aud.imageSrc}
                              alt={aud.imageAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 33vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <span className="font-code text-xs font-bold">
                            {aud.number} · {aud.title.toUpperCase()}
                          </span>
                          <h3 className="font-grotesk mt-2 text-2xl font-bold leading-tight">
                            {aud.headline}
                          </h3>
                          <ul className="mt-4 flex-1 space-y-1.5 text-xs font-semibold">
                            {aud.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={aud.ctaHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-shadow-sm mt-6 inline-flex w-fit items-center gap-1.5 rounded-xl border-2 border-[#111111] bg-white px-5 py-2 text-xs font-black hover:bg-[#111111] hover:text-white"
                          >
                            <span>{aud.ctaLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </motion.article>
                    </MotionReveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Steps */}
          <section id="steps" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-grotesk text-4xl font-bold">How it works</h2>
              <div className="mt-6 inline-flex rounded-2xl border-2 border-[#111111] bg-white p-1 brutal-shadow-sm">
                {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJourneyRole(key)}
                    className={`rounded-xl px-4 py-2 text-xs font-black capitalize transition-colors ${
                      journeyRole === key ? "bg-[#fde047] text-[#111111]" : "text-neutral-600"
                    }`}
                  >
                    {key}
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
                className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                {steps.map((s) => (
                  <li
                    key={s.step}
                    className="brutal-shadow rounded-2xl border-2 border-[#111111] bg-white p-6"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#111111] bg-[#fde047] text-sm font-black">
                      {s.step}
                    </span>
                    <h3 className="font-grotesk mt-4 text-lg font-bold">{s.title}</h3>
                    <p className="mt-2 text-xs font-medium text-neutral-700">{s.detail}</p>
                  </li>
                ))}
              </motion.ol>
            </AnimatePresence>
          </section>

          {/* Programs & Jobs */}
          <section id="programs" className="border-t-[2.5px] border-[#111111] bg-[#fef9c3]/45 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-grotesk text-center text-4xl font-bold">
                Programs &amp; Certifications
              </h2>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {DESIGN_PROGRAMS.map((prog) => (
                  <motion.article
                    key={prog.id}
                    whileHover={{ y: -4, x: -2 }}
                    className="brutal-shadow flex flex-col overflow-hidden rounded-3xl border-[2.5px] border-[#111111] bg-white"
                  >
                    <div className={`flex h-20 items-center justify-between border-b-2 border-[#111111] px-5 ${PROGRAM_COLORS[prog.tone]}`}>
                      <span className="font-code text-xs font-bold uppercase">{prog.type}</span>
                      <span className="rounded-lg border-2 border-[#111111] bg-white px-2.5 py-0.5 text-xs font-black">
                        {prog.duration}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-grotesk text-lg font-bold">{prog.title}</h3>
                      <p className="mt-2 flex-1 text-xs font-medium text-neutral-700">{prog.summary}</p>
                      <a
                        href={prog.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-black text-[#2563eb] hover:underline"
                      >
                        <span>{prog.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="jobs" className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
            <h2 className="font-grotesk text-center text-3xl font-bold">Job Portal Slots</h2>
            <p className="mt-1 text-center text-xs text-neutral-600">
              Honest placeholder slots — no fabricated listings.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {JOB_FEED_SLOTS.map((slot) => (
                <a
                  key={slot.id}
                  href={slot.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-shadow-sm rounded-2xl border-2 border-dashed border-[#111111] bg-white p-5 transition-colors hover:bg-[#fde047]"
                >
                  <span className="font-code text-[10px] font-bold uppercase text-[#2563eb]">
                    {slot.typeLabel}
                  </span>
                  <p className="font-grotesk mt-2 font-bold">{slot.slotLabel}</p>
                  <p className="mt-1 text-xs text-neutral-700">{slot.note}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Energetic Final CTA */}
          <section className="px-4 pb-20 sm:px-6">
            <div className="brutal-shadow-lg mx-auto max-w-4xl rounded-[2.5rem] border-[3px] border-[#111111] bg-[#2563eb] px-6 py-14 text-center text-white sm:px-12">
              <h2 className="font-grotesk text-4xl font-bold sm:text-5xl">
                Ready to make placements feel easy?
              </h2>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <motion.a
                  whileHover={{ x: -2, y: -2 }}
                  whileTap={{ x: 2, y: 2 }}
                  href={EXTERNAL_URLS.getStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-shadow-sm inline-flex items-center gap-2 rounded-2xl border-2 border-[#111111] bg-[#fde047] px-8 py-3.5 text-sm font-black text-[#111111]"
                >
                  <span>Start Free Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
                <a
                  href={EXTERNAL_URLS.signIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-shadow-sm rounded-2xl border-2 border-[#111111] bg-white px-7 py-3.5 text-sm font-black text-[#111111]"
                >
                  Sign In
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t-[2.5px] border-[#111111] bg-[#fffdf4] pb-24 pt-8 text-xs font-semibold">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span>© {SITE_META.copyrightYear} Codelemon · Concept C — Tactile Citrus Studio</span>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb]">
              Contact Platform →
            </a>
          </div>
        </footer>

        <DesignSwitcherBar current="concept-c" theme="light" />
      </div>
    </MotionConfig>
  );
}

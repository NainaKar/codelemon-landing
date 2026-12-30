"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  FileSearch,
  FileText,
  GraduationCap,
  Map,
  Menu,
  MessageSquareCode,
  Mic,
  Sparkles,
  Sun,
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
import { CodelemonLogo } from "@/components/CodelemonLogo";
import { FeaturePreviewPanel } from "@/components/shared/FeaturePreviewPanel";
import { DesignSwitcherBar } from "@/components/shared/DesignSwitcherBar";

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

const PASTEL_TONES = {
  blue: "bg-sky-100 text-blue-700 border-sky-200",
  orange: "bg-orange-100 text-orange-700 border-orange-200",
  purple: "bg-violet-100 text-violet-700 border-violet-200",
  pink: "bg-pink-100 text-pink-700 border-pink-200",
  emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
  indigo: "bg-indigo-100 text-indigo-700 border-indigo-200",
};

const PROGRAM_BANNER_COLORS = {
  blue: "from-blue-500 to-sky-500",
  orange: "from-orange-400 to-amber-500",
  purple: "from-violet-500 to-purple-500",
  pink: "from-pink-400 to-rose-500",
  emerald: "from-emerald-400 to-teal-500",
  indigo: "from-indigo-500 to-blue-600",
};

export function ModernEdTechDesign() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <div className="min-h-screen bg-[#fffcf7] text-slate-900">
      {/* Bright friendly navbar */}
      <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#fffcf7]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" aria-label="Codelemon Home" className="shrink-0">
            <CodelemonLogo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {[
              { label: "For You", href: "#audiences" },
              { label: "Toolkit", href: "#features" },
              { label: "How It Works", href: "#how-it-works" },
              { label: "Programs", href: "#programs" },
              { label: "Jobs", href: "#jobs" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-slate-600 transition-colors hover:text-orange-600"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <a
              href={EXTERNAL_URLS.signIn}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-700"
            >
              Sign In
            </a>
            <a
              href={EXTERNAL_URLS.getStarted}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-200 transition-all hover:bg-orange-600"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-orange-100 bg-white px-4 py-4 md:hidden">
            <nav className="space-y-1">
              {[
                { label: "For You", href: "#audiences" },
                { label: "Toolkit", href: "#features" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-orange-50"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-orange-100 pt-4">
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800"
              >
                Sign In
              </a>
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-full bg-orange-500 px-3 py-2 text-sm font-bold text-white"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Bright asymmetric student-first hero */}
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_60%_50%_at_90%_10%,rgba(251,146,60,0.18),transparent_70%),radial-gradient(ellipse_55%_45%_at_5%_90%,rgba(59,130,246,0.14),transparent_70%)] px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-bold text-orange-700">
                <Sun className="h-4 w-4 text-orange-500" aria-hidden="true" />
                Friendly AI Career &amp; Placement Companion
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.6rem]">
                Learn smarter, ace interviews, and{" "}
                <span className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  land your dream role.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Whether you&apos;re a student prepping for placements, a recruiter searching for ready talent, or a college supporting every batch — Codelemon brings all your career tools into one welcoming space.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={EXTERNAL_URLS.startFree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={EXTERNAL_URLS.atsResumeScanner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-orange-300 bg-white px-6 py-3 text-sm font-bold text-orange-700 transition-colors hover:bg-orange-50"
                >
                  Free ATS Resume Check
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  { label: "For Students", icon: GraduationCap, bg: "bg-sky-100 text-blue-800" },
                  { label: "For Recruiters", icon: Briefcase, bg: "bg-emerald-100 text-emerald-800" },
                  { label: "For Colleges", icon: Building2, bg: "bg-violet-100 text-violet-800" },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <a
                      key={chip.label}
                      href="#audiences"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${chip.bg}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{chip.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Expressive framed student photo */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -rotate-2 rounded-[2.5rem] bg-gradient-to-br from-sky-200 via-violet-100 to-orange-200"
                />
                <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-orange-950/10">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/hero-students.jpg"
                      alt="Diverse university students smiling and collaborating around a laptop"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                {/* Floating friendly callout pills */}
                <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:absolute sm:-bottom-5 sm:left-4 sm:right-4 sm:mt-0 sm:justify-between">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-lg">
                    <MessageSquareCode className="h-4 w-4 text-orange-500" aria-hidden="true" />
                    AI Mock Interviews
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-blue-100 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-lg">
                    <FileSearch className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    ATS Resume Check
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Audiences — colorful pastel editorial cards */}
        <section id="audiences" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="rounded-full bg-violet-100 px-3.5 py-1 text-xs font-bold text-violet-700">
                Made for Every Journey
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                How Codelemon helps students, recruiters &amp; colleges
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
              {DESIGN_AUDIENCES.map((aud, idx) => {
                const tint =
                  idx === 0
                    ? "bg-sky-50 border-sky-200/80"
                    : idx === 1
                      ? "bg-emerald-50 border-emerald-200/80"
                      : "bg-violet-50 border-violet-200/80";
                const checkColor =
                  idx === 0
                    ? "text-blue-600"
                    : idx === 1
                      ? "text-emerald-600"
                      : "text-violet-600";
                const btnColor =
                  idx === 0
                    ? "bg-blue-600 hover:bg-blue-700"
                    : idx === 1
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-violet-600 hover:bg-violet-700";

                return (
                  <article
                    key={aud.id}
                    className={`flex flex-col overflow-hidden rounded-[2rem] border ${tint} shadow-sm transition-transform hover:-translate-y-1`}
                  >
                    <div className="p-3 pb-0">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem]">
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
                      <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
                        {aud.number} · {aud.title}
                      </span>
                      <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                        {aud.headline}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600">{aud.description}</p>
                      <ul className="mt-4 flex-1 space-y-2">
                        {aud.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${checkColor}`} aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={aud.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white transition-colors ${btnColor}`}
                      >
                        <span>{aud.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Feature Showcase — playful pill-button picker */}
        <section id="features" className="bg-gradient-to-b from-sky-50/70 via-[#fffcf7] to-orange-50/60 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-700">
                Your 10-in-1 Career Toolkit
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Pick a tool to see what&apos;s inside
              </h2>
            </div>

            {/* Wrapped playful pill tabs */}
            <div
              role="tablist"
              aria-label="Modern EdTech feature picker"
              className="mt-10 flex flex-wrap justify-center gap-2"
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
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      selected
                        ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                        : "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feat.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeFeature.id}
              className="panel-enter mt-8 grid grid-cols-1 items-center gap-8 rounded-[2rem] border border-orange-100 bg-white p-6 shadow-xl shadow-orange-950/5 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-blue-700">
                  {activeFeature.audience}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {activeFeature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeFeature.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {activeFeature.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={activeFeature.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-600"
                >
                  <span>{activeFeature.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-orange-100 bg-[#fffaf2] p-5 sm:p-6">
                  <FeaturePreviewPanel feature={activeFeature} variant="edtech" />
                </div>
                <p className="mt-2.5 text-center text-[11px] text-slate-500">
                  UI preview — add real dashboard screenshots inside <code className="rounded bg-slate-100 px-1 py-0.5">public/screenshots/</code>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-700">
                Simple 4-Step Guide
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                How it works
              </h2>
              <div className="mt-6 inline-flex rounded-full bg-slate-100 p-1">
                {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJourneyRole(key)}
                    className={`rounded-full px-4 py-2 text-xs font-bold capitalize transition-all ${
                      journeyRole === key
                        ? "bg-white text-blue-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <ol key={journeyRole} className="panel-enter mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, idx) => {
                const badgeBg =
                  idx === 0
                    ? "bg-blue-600"
                    : idx === 1
                      ? "bg-orange-500"
                      : idx === 2
                        ? "bg-violet-600"
                        : "bg-emerald-500";
                return (
                  <li
                    key={s.step}
                    className="rounded-3xl border border-slate-200/80 bg-[#fffcf7] p-6 shadow-xs"
                  >
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-extrabold text-white ${badgeBg}`}>
                      {s.step}
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.detail}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Programs & Certifications */}
        <section id="programs" className="bg-violet-50/45 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold text-blue-700">
                Programs &amp; Certifications
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Learn skills recruiters look for
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DESIGN_PROGRAMS.map((prog) => (
                <article
                  key={prog.id}
                  className="flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-sm transition-transform hover:-translate-y-1"
                >
                  <div className={`relative flex h-24 items-center justify-between bg-gradient-to-r px-5 text-white ${PROGRAM_BANNER_COLORS[prog.tone]}`}>
                    {prog.type === "course" ? (
                      <GraduationCap className="h-8 w-8 text-white/95" aria-hidden="true" />
                    ) : (
                      <BadgeCheck className="h-8 w-8 text-white/95" aria-hidden="true" />
                    )}
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-800">
                      {prog.duration}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold text-slate-900">{prog.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600">{prog.summary}</p>
                    <div className="mt-5 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${PASTEL_TONES[prog.tone]}`}>
                        {prog.tag}
                      </span>
                      <a
                        href={prog.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-900 hover:text-blue-600"
                      >
                        <span>{prog.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs */}
        <section id="jobs" className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-700">
                Job Portal
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
                Internships &amp; Entry-Level Roles
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Honest placeholder slots — connect verified live openings from Codelemon here.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {JOB_FEED_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/40 p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-900">{slot.slotLabel}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-orange-700">
                        {slot.typeLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{slot.note}</p>
                  </div>
                  <a
                    href={slot.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    <span>Open Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upbeat CTA */}
        <section className="px-4 pb-20 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-orange-500 px-6 py-14 text-center text-white shadow-2xl shadow-blue-900/15 sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Your career toolkit is waiting.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-blue-50 sm:text-base">
              Start practicing interviews, checking your resume, and discovering opportunities on Codelemon today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-blue-700 shadow-lg hover:bg-orange-50"
              >
                <span>Start Free Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-white/50 px-6 py-3 text-sm font-bold text-white hover:bg-white/15"
              >
                Sign In
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-orange-100 bg-white pb-24 pt-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <CodelemonLogo />
            <span>© {SITE_META.copyrightYear} · Design Sample 3 — Modern EdTech</span>
          </div>
          <div className="flex flex-wrap gap-5 font-semibold">
            <a href="#audiences" className="hover:text-orange-600">For You</a>
            <a href="#features" className="hover:text-orange-600">Toolkit</a>
            <a href="#programs" className="hover:text-orange-600">Programs</a>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600">Contact</a>
          </div>
        </div>
      </footer>

      <DesignSwitcherBar current="design-3" theme="light" />
    </div>
  );
}

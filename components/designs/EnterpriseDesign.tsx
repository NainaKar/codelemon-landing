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

export function EnterpriseDesign() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <div className="min-h-screen bg-white text-[#0b192c]">
      {/* Sticky corporate navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <a href="#top" aria-label="Codelemon Home" className="shrink-0">
              <CodelemonLogo />
            </a>
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {[
                { label: "Audiences", href: "#audiences" },
                { label: "Platform", href: "#features" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0b192c]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={EXTERNAL_URLS.signIn}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#0b192c] transition-colors hover:bg-slate-100"
            >
              Sign In
            </a>
            <a
              href={EXTERNAL_URLS.getStarted}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b192c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#162d4d]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <nav className="space-y-1">
              {[
                { label: "Audiences", href: "#audiences" },
                { label: "Platform", href: "#features" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-[#0b192c]"
              >
                Sign In
              </a>
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-lg bg-[#2563eb] px-3 py-2 text-sm font-semibold text-white"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Enterprise split hero */}
        <section className="border-b border-slate-200 bg-[linear-gradient(to_bottom,#f8fafc_0%,#ffffff_100%)]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#2563eb]">
                AI-Powered Career &amp; Placement Platform
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-[#0b192c] sm:text-5xl lg:text-[3.45rem]">
                Prepare talent. Hire smarter.{" "}
                <span className="text-[#2563eb]">Place every batch.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Codelemon unifies AI mock interviews, ATS resume scoring, structured
                learning tracks, and campus hiring workflows into one credible
                platform built for students, recruiters, and colleges.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={EXTERNAL_URLS.startFree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1d4ed8]"
                >
                  <span>Start Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={EXTERNAL_URLS.aiMockInterview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0b192c] transition-colors hover:bg-slate-50"
                >
                  Try AI Interview
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
                  Students
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
                  Recruiters
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-[#2563eb]" aria-hidden="true" />
                  Colleges
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  10 Integrated Platform Modules
                </span>
              </div>
            </div>

            {/* Right: Executive dashboard window preview */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Codelemon Platform Overview
                  </span>
                  <span className="rounded bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    Preview
                  </span>
                </div>
                <div className="p-6">
                  <FeaturePreviewPanel
                    feature={DESIGN_FEATURES[0]}
                    variant="enterprise"
                  />
                  <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-left">
                    {[
                      { label: "AI Prep Suite", value: "7 Tools" },
                      { label: "Learning Tracks", value: "Courses & Certs" },
                      { label: "Placement Flow", value: "Unified Portal" },
                    ].map((tile) => (
                      <div key={tile.label} className="rounded-lg bg-slate-50 p-3">
                        <p className="text-[11px] font-medium text-slate-500">{tile.label}</p>
                        <p className="mt-0.5 text-xs font-bold text-[#0b192c]">{tile.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-right text-[11px] text-slate-500">
                Illustrative UI layout — replace with live dashboard screenshots in{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5">public/screenshots/</code>.
              </p>
            </div>
          </div>
        </section>

        {/* Audiences — clean 3-column corporate grid */}
        <section id="audiences" className="border-b border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                Built for Every Stakeholder
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b192c] sm:text-4xl">
                One coordinated platform for students, recruiters, and colleges
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {DESIGN_AUDIENCES.map((aud) => (
                <article
                  key={aud.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full border-b border-slate-100">
                    <Image
                      src={aud.imageSrc}
                      alt={aud.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
                        {aud.number} · {aud.title}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-[#0b192c]">
                      {aud.headline}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {aud.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                      {aud.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={aud.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
                    >
                      <span>{aud.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Feature Showcase — crisp corporate underline tabs */}
        <section id="features" className="border-b border-slate-200 bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                  Platform Capabilities
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b192c] sm:text-4xl">
                  Explore all 10 integrated modules
                </h2>
              </div>
              <p className="text-sm text-slate-600">
                Select any module to inspect its role and UI preview.
              </p>
            </div>

            <div className="mt-10 border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Enterprise platform features"
                className="tablist-scroller flex items-center gap-1"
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
                      className={`feature-tab inline-flex flex-none items-center gap-2 whitespace-nowrap px-4 py-3.5 text-sm font-semibold transition-colors ${
                        selected
                          ? "text-[#2563eb]"
                          : "text-slate-600 hover:text-[#0b192c]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feat.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeFeature.id}
              className="panel-enter mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {activeFeature.audience}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-[#0b192c] sm:text-3xl">
                  {activeFeature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeFeature.description}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {activeFeature.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={activeFeature.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#0b192c] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a5f]"
                >
                  <span>{activeFeature.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                  <FeaturePreviewPanel feature={activeFeature} variant="enterprise" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works — crisp numbered horizontal band */}
        <section id="how-it-works" className="border-b border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                  How It Works
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b192c]">
                  A straightforward four-step workflow
                </h2>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
                {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJourneyRole(key)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                      journeyRole === key
                        ? "bg-white text-[#0b192c] shadow-xs"
                        : "text-slate-600 hover:text-[#0b192c]"
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <ol
              key={journeyRole}
              className="panel-enter mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4"
            >
              {steps.map((s) => (
                <li key={s.step} className="bg-white p-6 sm:p-7">
                  <span className="font-mono text-xs font-bold text-[#2563eb]">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0b192c]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Programs & Certifications */}
        <section id="programs" className="border-b border-slate-200 bg-slate-50 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                Programs &amp; Certifications
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b192c]">
                Structured learning tracks aligned with hiring expectations
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Program titles mirror your existing Codelemon homepage — confirm final enrollment links before launch.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DESIGN_PROGRAMS.map((prog) => (
                <article
                  key={prog.id}
                  className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold uppercase tracking-wider text-[#2563eb]">
                      {prog.type === "course" ? "Career Track" : "Certification"}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      {prog.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0b192c]">{prog.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {prog.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-medium text-slate-500">{prog.tag}</span>
                    <a
                      href={prog.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0b192c] hover:text-[#2563eb]"
                    >
                      <span>{prog.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs — honest live-feed placeholders */}
        <section id="jobs" className="border-b border-slate-200 bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563eb]">
                  Job Portal
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b192c]">
                  Latest Jobs &amp; Internships
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  No fabricated listings shown. Connect live openings from your platform below.
                </p>
              </div>
              <a
                href={EXTERNAL_URLS.jobs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0b192c] hover:bg-slate-50"
              >
                <span>Open Live Job Portal</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/60">
              <ul className="divide-y divide-slate-200/80">
                {JOB_FEED_SLOTS.map((slot) => (
                  <li
                    key={slot.id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-[#0b192c]">
                          {slot.slotLabel}
                        </span>
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#2563eb]">
                          {slot.typeLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{slot.note}</p>
                    </div>
                    <a
                      href={slot.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#2563eb] hover:text-[#1d4ed8]"
                    >
                      View on Codelemon →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Authoritative Enterprise CTA */}
        <section className="bg-[#0b192c] py-20 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to standardize career prep and placements?
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Open the existing Codelemon platform to sign in, start practicing, or set up your recruiter and campus workflows.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6]"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Sign In
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Corporate Footer */}
      <footer className="bg-white pb-24 pt-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <CodelemonLogo />
            <p className="mt-2 max-w-sm text-xs text-slate-500">
              {SITE_META.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
            <a href="#audiences" className="hover:text-[#0b192c]">Audiences</a>
            <a href="#features" className="hover:text-[#0b192c]">Platform</a>
            <a href="#programs" className="hover:text-[#0b192c]">Programs</a>
            <a href={EXTERNAL_URLS.jobs} target="_blank" rel="noopener noreferrer" className="hover:text-[#0b192c]">Jobs</a>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-[#0b192c]">Contact</a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-100 px-4 pt-6 text-xs text-slate-400 sm:px-6 lg:px-8">
          © {SITE_META.copyrightYear} {SITE_META.name}. Design Sample 1 — Enterprise SaaS.
        </div>
      </footer>

      <DesignSwitcherBar current="design-1" theme="light" />
    </div>
  );
}

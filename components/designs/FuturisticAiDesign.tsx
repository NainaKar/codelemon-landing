"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Check,
  Cpu,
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

export function FuturisticAiDesign() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [journeyRole, setJourneyRole] = useState<AudienceKey>("students");

  const activeFeature = DESIGN_FEATURES[activeFeatureIdx];
  const steps = HOW_IT_WORKS_BY_ROLE[journeyRole];

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      {/* Subtle atmospheric radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_12%,rgba(124,58,237,0.22),transparent_65%),radial-gradient(ellipse_50%_40%_at_82%_18%,rgba(6,182,212,0.16),transparent_65%),radial-gradient(ellipse_45%_45%_at_50%_92%,rgba(99,102,241,0.14),transparent_65%)]"
      />

      {/* Sticky glass navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" aria-label="Codelemon Home" className="shrink-0">
            <CodelemonLogo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
            {[
              { label: "Features", href: "#features" },
              { label: "Audiences", href: "#audiences" },
              { label: "Workflow", href: "#how-it-works" },
              { label: "Programs", href: "#programs" },
              { label: "Jobs", href: "#jobs" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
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
              className="px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
            >
              Sign In
            </a>
            <a
              href={EXTERNAL_URLS.getStarted}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-violet-950/50 transition-all hover:brightness-110"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#080d22] px-4 py-4 md:hidden">
            <nav className="space-y-1">
              {[
                { label: "Features", href: "#features" },
                { label: "Audiences", href: "#audiences" },
                { label: "Workflow", href: "#how-it-works" },
                { label: "Programs", href: "#programs" },
                { label: "Jobs", href: "#jobs" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white"
              >
                Sign In
              </a>
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-3 py-2 text-sm font-bold text-white"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10">
        {/* Bold centered AI-native hero */}
        <section className="px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-200">
              <Cpu className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>AI-Native Career &amp; Placement Infrastructure</span>
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4.1rem]">
              Get Hired. Hire Smarter.{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                Place Every Batch.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              One intelligent command center combining mock interviews, ATS resume scoring, spoken English coaching, roadmaps, certifications, and campus hiring.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={EXTERNAL_URLS.startFree}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-7 py-3 text-sm font-bold text-white shadow-[0_0_30px_rgba(124,58,237,0.45)] transition-all hover:brightness-110"
              >
                <span>Start Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={EXTERNAL_URLS.atsResumeScanner}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/10"
              >
                Free ATS Score Check
              </a>
            </div>
          </div>

          {/* Interactive dark glass command-center console */}
          <div id="features" className="mx-auto mt-16 max-w-6xl scroll-mt-24">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0a1026]/85 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-violet-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-500/70" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  codelemon / toolkit / {activeFeature.id}
                </span>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-violet-200">
                  UI Preview
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left vertical module rail */}
                <div
                  role="tablist"
                  aria-label="Futuristic AI feature switcher"
                  className="flex gap-1 overflow-x-auto border-b border-white/10 p-3 lg:col-span-4 lg:flex-col lg:border-b-0 lg:border-r lg:p-4"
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
                        className={`flex flex-none items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all lg:w-full ${
                          selected
                            ? "border border-cyan-400/35 bg-gradient-to-r from-violet-500/25 to-cyan-500/15 text-white"
                            : "border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            selected ? "text-cyan-300" : "text-slate-500"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap lg:whitespace-normal">{feat.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Right glowing showcase canvas */}
                <div
                  key={activeFeature.id}
                  className="panel-enter flex flex-col justify-between p-6 sm:p-8 lg:col-span-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                        {activeFeature.audience}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        0{activeFeatureIdx + 1 > 9 ? "" : ""}{activeFeatureIdx + 1} / 10
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                      {activeFeature.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {activeFeature.description}
                    </p>

                    <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5">
                      <FeaturePreviewPanel feature={activeFeature} variant="futuristic" />
                    </div>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {activeFeature.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <span className="text-[11px] text-slate-500">
                      Replace with real screenshots via <code className="text-slate-300">public/screenshots/</code>
                    </span>
                    <a
                      href={activeFeature.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-200"
                    >
                      <span>{activeFeature.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Audiences */}
        <section id="audiences" className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
                {"// Audience Architecture"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Engineered for three sides of hiring
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {DESIGN_AUDIENCES.map((aud, idx) => {
                const Icon =
                  aud.id === "students"
                    ? GraduationCap
                    : aud.id === "recruiters"
                      ? Briefcase
                      : Building2;
                return (
                  <article
                    key={aud.id}
                    className={`flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-violet-400/40 ${
                      idx === 0
                        ? "bg-[linear-gradient(160deg,rgba(124,58,237,0.16),rgba(10,16,38,0.6)_55%)]"
                        : idx === 1
                          ? "bg-[linear-gradient(160deg,rgba(6,182,212,0.14),rgba(10,16,38,0.6)_55%)]"
                          : "bg-[linear-gradient(160deg,rgba(99,102,241,0.16),rgba(10,16,38,0.6)_55%)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-cyan-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-slate-500">{aud.number}</span>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-white">{aud.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {aud.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-white/10 pt-4">
                      {aud.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={aud.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:text-white"
                    >
                      <span>{aud.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                  {"// How It Works"}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-white">
                  Simple path from onboarding to outcome
                </h2>
              </div>
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
                {(["students", "recruiters", "colleges"] as AudienceKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJourneyRole(key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
                      journeyRole === key
                        ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>

            <ol key={journeyRole} className="panel-enter mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li
                  key={s.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <span className="inline-flex rounded-md bg-violet-500/20 px-2.5 py-1 font-mono text-xs font-bold text-violet-200">
                    {s.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Programs & Certifications */}
        <section id="programs" className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
                {"// Programs & Certifications"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-white">
                Accelerated skill tracks &amp; exam prep
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {DESIGN_PROGRAMS.map((prog) => (
                <article
                  key={prog.id}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-cyan-400/35 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono uppercase text-cyan-300">
                      {prog.type}
                    </span>
                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-slate-300">
                      {prog.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{prog.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">
                    {prog.summary}
                  </p>
                  <a
                    href={prog.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-violet-300 hover:text-cyan-200"
                  >
                    <span>{prog.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs — honest placeholders */}
        <section id="jobs" className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">
                  {"// Job Portal"}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold text-white">
                  Openings Feed
                </h2>
                <p className="mt-1.5 text-xs text-slate-400">
                  Placeholder slots — no fabricated listings displayed.
                </p>
              </div>
              <a
                href={EXTERNAL_URLS.jobs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <span>Browse Live Portal</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {JOB_FEED_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="flex flex-col justify-between rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-5"
                >
                  <div>
                    <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                      {slot.typeLabel}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-white">{slot.slotLabel}</h3>
                    <p className="mt-1.5 text-xs text-slate-400">{slot.note}</p>
                  </div>
                  <a
                    href={slot.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 text-xs font-semibold text-violet-300 hover:text-white"
                  >
                    Open Job Portal →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/15 bg-[linear-gradient(135deg,rgba(124,58,237,0.32),rgba(15,23,42,0.92)_50%,rgba(6,182,212,0.28))] px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Step into the future of career readiness.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
              Launch the live Codelemon platform to practice interviews, optimize your resume, and connect with real opportunities.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={EXTERNAL_URLS.getStarted}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-cyan-200"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={EXTERNAL_URLS.signIn}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Sign In
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 pb-24 pt-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <CodelemonLogo />
            <span>© {SITE_META.copyrightYear} · Design Sample 2 — Futuristic AI</span>
          </div>
          <div className="flex flex-wrap gap-5">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#programs" className="hover:text-white">Programs</a>
            <a href={EXTERNAL_URLS.jobs} target="_blank" rel="noopener noreferrer" className="hover:text-white">Jobs</a>
            <a href={EXTERNAL_URLS.contact} target="_blank" rel="noopener noreferrer" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>

      <DesignSwitcherBar current="design-2" theme="dark" />
    </div>
  );
}

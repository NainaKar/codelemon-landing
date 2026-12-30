import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Briefcase,
  GraduationCap,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_CONTENT } from "@/data/content";

const AUDIENCE_ICONS = {
  students: GraduationCap,
  recruiters: Briefcase,
  colleges: Building2,
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#1e2438] text-white"
    >
      {/* Full-bleed background photograph with readable dark gradient scrim */}
      <Image
        src="/images/hero-students.jpg"
        alt="Smiling university students collaborating around a laptop in a lecture hall"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#171f36]/75 via-[#1f2438]/65 to-[#0f172a]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/35 via-transparent to-[#581c87]/35"
      />

      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-5xl flex-col items-center justify-center px-4 pb-24 pt-20 text-center sm:px-6 md:min-h-[640px] lg:pb-28 lg:pt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-lg shadow-slate-950/20 sm:text-sm">
          <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
          <span>{HERO_CONTENT.badge}</span>
        </div>

        {/* Main H1 */}
        <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-[3.5rem] lg:text-[4rem]">
          {HERO_CONTENT.headingPrimary}
          <span className="mt-1 block text-[#fbbf24]">
            {HERO_CONTENT.headingAccent}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-100/95 sm:text-lg">
          {HERO_CONTENT.subtitle}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={HERO_CONTENT.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563eb] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:bg-[#1d4ed8] hover:shadow-xl active:scale-[0.98] sm:text-base"
          >
            {HERO_CONTENT.primaryCta.label}
          </a>
          <a
            href={HERO_CONTENT.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-[0.98] sm:text-base"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{HERO_CONTENT.secondaryCta.label}</span>
          </a>
        </div>

        {/* Free ATS Resume Score Check highlight button */}
        <a
          href={HERO_CONTENT.atsBanner.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#ea580c] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition-all hover:brightness-105 hover:shadow-xl active:scale-[0.98]"
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{HERO_CONTENT.atsBanner.label}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        {/* Audience options */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-sm">
          <span className="mr-1 font-medium text-white/85">I&apos;m a:</span>
          {HERO_CONTENT.audienceShortcuts.map((item) => {
            const Icon = AUDIENCE_ICONS[item.id];
            return (
              <a
                key={item.id}
                href={item.target}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-900/45 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-white/60 hover:bg-white/20"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

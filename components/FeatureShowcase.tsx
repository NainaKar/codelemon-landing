"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileText,
  GraduationCap,
  Map,
  MessageSquareCode,
  Mic,
  Sparkles,
} from "lucide-react";
import { SHOW_PLACEHOLDER_NOTICES } from "@/config/site";
import { FEATURES, type FeatureItem } from "@/data/content";
import { FeaturePreview } from "@/components/FeaturePreviews";

const ICON_MAP = {
  MessageSquareCode,
  FileSearch,
  FileText,
  Mic,
  Map,
  Bot,
  Sparkles,
  GraduationCap,
  Briefcase,
  ClipboardCheck,
};

const ACCENT_BADGES: Record<FeatureItem["accent"], string> = {
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  orange: "bg-orange-100 text-orange-700",
  emerald: "bg-emerald-100 text-emerald-700",
};

const ACCENT_CHECKS: Record<FeatureItem["accent"], string> = {
  blue: "text-blue-600",
  purple: "text-purple-600",
  orange: "text-orange-600",
  emerald: "text-emerald-600",
};

const ACCENT_BTNS: Record<FeatureItem["accent"], string> = {
  blue: "bg-blue-600 hover:bg-blue-700",
  purple: "bg-purple-600 hover:bg-purple-700",
  orange: "bg-gradient-to-r from-amber-500 to-orange-600 hover:brightness-105",
  emerald: "bg-emerald-600 hover:bg-emerald-700",
};

export function FeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = (index: number, focus = false) => {
    const wrapped = (index + FEATURES.length) % FEATURES.length;
    setActiveIndex(wrapped);
    const tabEl = tabRefs.current[wrapped];
    if (tabEl) {
      tabEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
      if (focus) tabEl.focus();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0, true);
        break;
      case "End":
        event.preventDefault();
        selectTab(FEATURES.length - 1, true);
        break;
    }
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="section-glow-blue relative bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
            Complete Career Toolkit
          </p>
          <h2
            id="features-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Every AI Tool You Need in One Platform
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Explore all 10 tools built into Codelemon — from resume readiness
            and mock interviews to roadmaps, courses, and progress tracking.
          </p>
        </div>

        {/* Single-row scrollable accessible tablist */}
        <div className="mt-12 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-1.5 shadow-xs">
          <div
            role="tablist"
            aria-label="Codelemon platform features"
            className="tablist-scroller flex items-center gap-1"
          >
            {FEATURES.map((feature, index) => {
              const Icon = ICON_MAP[feature.iconName];
              const isSelected = index === activeIndex;
              return (
                <button
                  key={feature.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`feature-tab-${feature.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`feature-tab inline-flex flex-none items-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-blue-600" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{feature.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active tab panels (styling lives on inner wrapper, never on hidden panel) */}
        <div className="mt-6">
          {FEATURES.map((feature, index) => {
            const isSelected = index === activeIndex;
            const Icon = ICON_MAP[feature.iconName];

            return (
              <div
                key={feature.id}
                role="tabpanel"
                id={`feature-panel-${feature.id}`}
                aria-labelledby={`feature-tab-${feature.id}`}
                hidden={!isSelected}
              >
                <div className="panel-enter grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200/85 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
                  {/* Left: Feature narrative */}
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${ACCENT_BADGES[feature.accent]}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {feature.audience}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {feature.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {feature.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${ACCENT_CHECKS[feature.accent]}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={feature.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md active:scale-[0.98] ${ACCENT_BTNS[feature.accent]}`}
                      >
                        <span>{feature.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <span className="text-xs font-medium text-slate-400">
                        {index + 1} / {FEATURES.length}
                      </span>
                    </div>
                  </div>

                  {/* Right: Real screenshot (if provided) or realistic UI preview mockup */}
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 shadow-sm">
                      {/* Browser window chrome bar */}
                      <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-4 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">
                          Codelemon · {feature.shortLabel}
                        </span>
                        {SHOW_PLACEHOLDER_NOTICES && !feature.screenshotSrc ? (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
                            UI Preview
                          </span>
                        ) : (
                          <span className="w-12" aria-hidden="true" />
                        )}
                      </div>

                      <div className="bg-white p-5 sm:p-6">
                        {feature.screenshotSrc ? (
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-100">
                            <Image
                              src={feature.screenshotSrc}
                              alt={`${feature.title} dashboard screenshot`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 55vw"
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <FeaturePreview featureId={feature.id} />
                        )}
                      </div>
                    </div>
                    {SHOW_PLACEHOLDER_NOTICES && !feature.screenshotSrc && (
                      <p className="mt-2.5 text-center text-[11px] text-slate-500">
                        Illustrative UI preview — drop a real screenshot into{" "}
                        <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">
                          public/screenshots/
                        </code>{" "}
                        and set{" "}
                        <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">
                          screenshotSrc
                        </code>{" "}
                        in{" "}
                        <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">
                          data/content.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact overview grid of all 10 tools for quick scanning & jump navigation */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName];
            const isSelected = index === activeIndex;
            return (
              <button
                key={feature.id}
                type="button"
                onClick={() => selectTab(index)}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-blue-600 bg-blue-50/70 text-blue-800 shadow-xs"
                    : "border-slate-200/80 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isSelected ? "text-blue-600" : "text-slate-400"
                  }`}
                  aria-hidden="true"
                />
                <span className="line-clamp-2">{feature.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

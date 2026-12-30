"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { CodelemonLogo } from "@/components/CodelemonLogo";

type ConceptId =
  | "concept-a"
  | "concept-b"
  | "concept-c"
  | "design-1"
  | "design-2"
  | "design-3";
type ViewportId = "desktop" | "tablet" | "mobile";

interface ConceptCardMeta {
  id: ConceptId;
  badge: string;
  name: string;
  href: string;
  tagline: string;
  motionHighlights: string[];
  swatches: string[];
  accentBorder: string;
}

const NEW_CONCEPTS: ConceptCardMeta[] = [
  {
    id: "concept-a",
    badge: "CONCEPT A · NEW",
    name: "Kinetic Swiss Editorial",
    href: "/concept-a",
    tagline:
      "Instrument Serif + Space Grotesk on warm museum paper with cobalt & citrus-lime accents.",
    motionHighlights: [
      "Scroll-linked parallax hero photograph",
      "Masked word-by-word kinetic headline",
      "Infinite capability marquee (with pause)",
      "Spring layoutId index row & preview flip",
    ],
    swatches: ["#f5f2eb", "#111111", "#1d4ed8", "#c8f000"],
    accentBorder: "border-[#1d4ed8] ring-2 ring-[#1d4ed8]/15",
  },
  {
    id: "concept-b",
    badge: "CONCEPT B · NEW",
    name: "Spatial Dark Bento",
    href: "/concept-b",
    tagline:
      "True obsidian charcoal with mouse-tracking spotlight cards, lime, sky & amber accents.",
    motionHighlights: [
      "Interactive cursor-follow spotlight glow",
      "Spring command-bar pill switcher (10 tools)",
      "Smooth blur-to-sharp AnimatePresence swaps",
      "Scroll progress hairline ribbon",
    ],
    swatches: ["#070709", "#b6f233", "#38bdf8", "#fbbf24"],
    accentBorder: "border-[#65a30d] ring-2 ring-[#b6f233]/35",
  },
  {
    id: "concept-c",
    badge: "CONCEPT C · NEW",
    name: "Tactile Citrus Studio",
    href: "/concept-c",
    tagline:
      "Bold neo-brutal craft: crisp ink borders, offset shadows, sunny lemon, cobalt & coral.",
    motionHighlights: [
      "Spring-press tactile buttons & offset cards",
      "Floating bouncing hero sticker badges",
      "Card-deck rotate/scale feature flips",
      "Bold citrus ticker marquee (with pause)",
    ],
    swatches: ["#fffdf4", "#fde047", "#2563eb", "#ff6b35"],
    accentBorder: "border-[#111111] ring-2 ring-[#fde047]",
  },
];

const EARLIER_DRAFTS: { id: ConceptId; label: string; href: string }[] = [
  { id: "design-1", label: "Earlier Draft 1 · Enterprise SaaS", href: "/design-1" },
  { id: "design-2", label: "Earlier Draft 2 · Futuristic AI", href: "/design-2" },
  { id: "design-3", label: "Earlier Draft 3 · Modern EdTech", href: "/design-3" },
];

const VIEWPORT_WIDTHS: Record<ViewportId, string> = {
  desktop: "w-full",
  tablet: "w-[768px] max-w-full",
  mobile: "w-[390px] max-w-full",
};

export function ComparisonStudio() {
  const [selectedId, setSelectedId] = useState<ConceptId>("concept-a");
  const [viewport, setViewport] = useState<ViewportId>("desktop");

  const activeHref = `/${selectedId}`;
  const activeName =
    NEW_CONCEPTS.find((c) => c.id === selectedId)?.name ??
    EARLIER_DRAFTS.find((d) => d.id === selectedId)?.label ??
    "Selected Concept";

  return (
    <div className="font-grotesk min-h-screen bg-[#f4f4f1] text-[#111111]">
      {/* Studio header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <CodelemonLogo />
            <span className="hidden rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-[#c8f000] sm:inline-flex">
              Animated Concept Studio
            </span>
          </div>
          <a
            href={EXTERNAL_URLS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-50"
          >
            <span>Existing Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Fresh Round · Powered by Framer Motion &amp; UI/UX Pro Max
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
            3 completely new animated directions for Codelemon
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Distinct typography pairings, sharper Codelemon brand character, and real spring/scroll/spotlight animations. Pick any concept to preview live below or open full-screen.
          </p>
        </div>

        {/* 3 New Concept Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {NEW_CONCEPTS.map((concept) => {
            const isSelected = concept.id === selectedId;
            return (
              <motion.div
                key={concept.id}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className={`flex flex-col rounded-3xl border bg-white p-6 transition-all ${
                  isSelected ? `${concept.accentBorder} shadow-lg` : "border-neutral-200 hover:border-neutral-300"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-code text-[11px] font-bold text-neutral-500">
                      {concept.badge}
                    </span>
                    <h2 className="mt-0.5 text-2xl font-bold tracking-tight">
                      {concept.name}
                    </h2>
                  </div>
                  <div className="flex items-center -space-x-1">
                    {concept.swatches.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        style={{ backgroundColor: hex }}
                        className="h-5 w-5 rounded-full border border-neutral-300"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-2.5 text-sm text-neutral-600">{concept.tagline}</p>

                <ul className="mt-4 flex-1 space-y-1.5 border-t border-neutral-100 pt-4 text-xs text-neutral-700">
                  {concept.motionHighlights.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId(concept.id)}
                    className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-[#111111] text-[#c8f000]"
                        : "bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                    }`}
                  >
                    {isSelected ? "Previewing Below" : "Preview Live"}
                  </button>
                  <Link
                    href={concept.href}
                    className="inline-flex items-center gap-1 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-xs font-bold hover:bg-neutral-50"
                  >
                    <span>Full Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Interactive Preview Stage */}
        <section aria-label="Live concept preview" className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-neutral-300 bg-zinc-900 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-950 px-4 py-3 text-white sm:px-6">
              <div className="flex flex-wrap items-center gap-1.5">
                {NEW_CONCEPTS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      c.id === selectedId
                        ? "bg-[#c8f000] text-black"
                        : "text-zinc-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 p-0.5 sm:flex">
                  {([
                    { id: "desktop", label: "Desktop", Icon: Monitor },
                    { id: "tablet", label: "Tablet", Icon: Tablet },
                    { id: "mobile", label: "Mobile", Icon: Smartphone },
                  ] as const).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      aria-label={`${label} preview width`}
                      aria-pressed={viewport === id}
                      className={`inline-flex h-7 w-8 items-center justify-center rounded-full transition-colors ${
                        viewport === id ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <Link
                  href={activeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black hover:bg-[#c8f000]"
                >
                  <span>Open {activeHref}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex justify-center bg-zinc-800/80 p-2 sm:p-4">
              <div
                className={`overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl transition-all duration-300 ${VIEWPORT_WIDTHS[viewport]}`}
              >
                <iframe
                  key={selectedId}
                  src={activeHref}
                  title={`Live preview of ${activeName}`}
                  className="h-[740px] w-full border-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Secondary links to earlier drafts */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-xs text-neutral-600">
          <span className="font-semibold text-neutral-800">Earlier drafts (still available):</span>
          <div className="flex flex-wrap gap-2">
            {EARLIER_DRAFTS.map((draft) => (
              <button
                key={draft.id}
                type="button"
                onClick={() => setSelectedId(draft.id)}
                className={`rounded-full border px-3 py-1 font-medium transition-colors ${
                  selectedId === draft.id
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {draft.label}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Palette } from "lucide-react";

export type LmsPaletteId =
  | "royal-blue"
  | "emerald-campus"
  | "midnight-plum"
  | "terracotta-slate"
  | "ocean-cyan"
  | "codelemon-citrus";

export interface LmsPaletteOption {
  id: LmsPaletteId;
  name: string;
  vibe: string;
  swatches: [string, string, string];
  hexSummary: string;
}

export const LMS_PALETTES: LmsPaletteOption[] = [
  {
    id: "royal-blue",
    name: "Royal Academic",
    vibe: "Classic LMS trust (Blue + Indigo + Amber)",
    swatches: ["#1d4ed8", "#0f172a", "#f59e0b"],
    hexSummary: "#1d4ed8 · #0f172a · #f59e0b",
  },
  {
    id: "emerald-campus",
    name: "Emerald Campus",
    vibe: "Fresh growth & clarity (Emerald + Teal + Gold)",
    swatches: ["#047857", "#062820", "#d97706"],
    hexSummary: "#047857 · #062820 · #d97706",
  },
  {
    id: "midnight-plum",
    name: "Midnight Plum",
    vibe: "Premium modern EdTech (Violet + Indigo + Coral)",
    swatches: ["#6d28d9", "#190d2e", "#ea580c"],
    hexSummary: "#6d28d9 · #190d2e · #ea580c",
  },
  {
    id: "terracotta-slate",
    name: "Slate & Terracotta",
    vibe: "Warm editorial university (Terracotta + Charcoal + Teal)",
    swatches: ["#c2410c", "#1c1917", "#0f766e"],
    hexSummary: "#c2410c · #1c1917 · #0f766e",
  },
  {
    id: "ocean-cyan",
    name: "Ocean Tech",
    vibe: "Crisp AI & engineering LMS (Sky + Navy + Amber)",
    swatches: ["#0369a1", "#082f49", "#f59e0b"],
    hexSummary: "#0369a1 · #082f49 · #f59e0b",
  },
  {
    id: "codelemon-citrus",
    name: "Codelemon Brand",
    vibe: "Matches your logo (Forest Green + Blue + Citrus)",
    swatches: ["#15803d", "#0b1f17", "#eab308"],
    hexSummary: "#15803d · #0b1f17 · #eab308",
  },
];

interface PaletteSwitcherProps {
  value: LmsPaletteId;
  onChange: (next: LmsPaletteId) => void;
}

export function PaletteSwitcher({ value, onChange }: PaletteSwitcherProps) {
  const [open, setOpen] = useState(true);
  const current = LMS_PALETTES.find((p) => p.id === value) ?? LMS_PALETTES[0];

  return (
    <aside
      aria-label="Color palette options"
      className="fixed bottom-4 right-4 z-50 w-[300px] max-w-[calc(100vw-2rem)]"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50"
        >
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: "var(--lms-primary)" }}
            >
              <Palette className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900">
                Color Palette Preview
              </p>
              <p className="text-[11px] text-slate-500">{current.name}</p>
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-slate-500 transition-transform ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-slate-100"
            >
              <div className="space-y-1.5 p-2.5">
                {LMS_PALETTES.map((palette) => {
                  const selected = palette.id === value;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => onChange(palette.id)}
                      aria-pressed={selected}
                      className={`flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left transition-all ${
                        selected
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                          : "border-transparent bg-slate-50/80 text-slate-800 hover:border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-xs font-bold">
                            {palette.name}
                          </span>
                          {selected && (
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </div>
                        <p
                          className={`truncate text-[10px] ${
                            selected ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          {palette.vibe}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center -space-x-1">
                        {palette.swatches.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="h-5 w-5 rounded-full border-2 border-white shadow-xs"
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="border-t border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[10px] text-slate-500">
                Selected: <strong className="text-slate-700">{current.hexSummary}</strong>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}

"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";

interface DesignSwitcherBarProps {
  current: "concept-a" | "concept-b" | "concept-c" | "design-1" | "design-2" | "design-3";
  theme?: "light" | "dark";
}

const OPTIONS = [
  { id: "concept-a" as const, label: "A · Editorial", href: "/concept-a" },
  { id: "concept-b" as const, label: "B · Dark Bento", href: "/concept-b" },
  { id: "concept-c" as const, label: "C · Citrus Studio", href: "/concept-c" },
];

const emptySubscribe = () => () => {};

function getIsEmbeddedSnapshot(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function DesignSwitcherBar({
  current,
  theme = "light",
}: DesignSwitcherBarProps) {
  const isEmbedded = useSyncExternalStore(
    emptySubscribe,
    getIsEmbeddedSnapshot,
    () => true
  );

  if (isEmbedded) return null;

  const isDark = theme === "dark";

  return (
    <aside
      aria-label="Design concept switcher"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3"
    >
      <div
        className={`flex items-center gap-1 rounded-full border p-1.5 shadow-xl backdrop-blur-md ${
          isDark
            ? "border-white/15 bg-zinc-950/90 text-zinc-200"
            : "border-black/15 bg-white/92 text-neutral-800"
        }`}
      >
        <Link
          href="/"
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
            isDark
              ? "text-zinc-300 hover:bg-white/10 hover:text-white"
              : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">All Concepts</span>
        </Link>

        <span
          aria-hidden="true"
          className={`mx-0.5 h-4 w-px ${isDark ? "bg-white/15" : "bg-neutral-200"}`}
        />

        {OPTIONS.map((option) => {
          const active = option.id === current;
          return (
            <Link
              key={option.id}
              href={option.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? isDark
                    ? "bg-[#b6f233] text-black shadow-xs"
                    : "bg-[#111111] text-[#c8f000] shadow-xs"
                  : isDark
                    ? "text-zinc-300 hover:bg-white/10 hover:text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
              }`}
            >
              {option.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

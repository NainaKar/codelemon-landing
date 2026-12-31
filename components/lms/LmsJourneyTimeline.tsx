"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Building2, GraduationCap } from "lucide-react";
import { HOW_IT_WORKS_BY_ROLE, type AudienceKey } from "@/data/shared-content";

const ROLES: {
  id: AudienceKey;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "students", label: "Students", Icon: GraduationCap },
  { id: "recruiters", label: "Recruiters", Icon: Briefcase },
  { id: "colleges", label: "Colleges", Icon: Building2 },
];

export function LmsJourneyTimeline() {
  const [role, setRole] = useState<AudienceKey>("students");
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 45%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = HOW_IT_WORKS_BY_ROLE[role];

  return (
    <section
      ref={containerRef}
      aria-labelledby="how-heading"
      style={{ backgroundColor: "var(--lms-dark)" }}
      className="relative overflow-hidden border-y border-white/10 py-20 text-white transition-colors duration-300 lg:py-28"
    >
      {/* Subtle animated dot grid & glow */}
      <div
        aria-hidden="true"
        className="lms-dot-grid-dark pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        data-gsap-parallax="24"
        className="pointer-events-none absolute -top-28 left-1/4"
      >
        <motion.div
          animate={{ x: [0, 30, 0], opacity: [0.22, 0.34, 0.22] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{ backgroundColor: "var(--lms-primary)" }}
          className="h-72 w-72 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              style={{ color: "var(--lms-accent)" }}
              className="text-xs font-bold uppercase tracking-[0.18em]"
            >
              How It Works
            </p>
            <h2
              id="how-heading"
              data-gsap-heading
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]"
            >
              Your Path from Learning to Placement
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose journey"
            className="inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-xs"
          >
            {ROLES.map(({ id, label, Icon }) => {
              const selected = role === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setRole(id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selected ? "text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lms-journey-tab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Glowing scroll-driven progress line with milestone dots */}
        <div aria-hidden="true" className="relative mt-12 hidden lg:block">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/12">
            <motion.div
              style={{
                scaleX: lineScale,
                backgroundImage:
                  "linear-gradient(to right, var(--lms-primary), var(--lms-secondary), var(--lms-accent))",
              }}
              className="h-full origin-left rounded-full"
            />
          </div>
          <div className="pointer-events-none absolute -top-1.5 grid w-full grid-cols-4 px-6">
            {steps.map((s) => (
              <div key={s.step} className="flex items-center">
                <span
                  style={{
                    backgroundColor: "var(--lms-accent)",
                    boxShadow: "0 0 0 4px rgba(255,255,255,0.12)",
                  }}
                  className="h-4 w-4 rounded-full"
                />
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ol
            key={role}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s, idx) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.28)" }}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors"
              >
                <span
                  style={{ backgroundColor: "var(--lms-primary)" }}
                  className="inline-flex rounded-lg px-2.5 py-1 text-xs font-extrabold text-white shadow-sm"
                >
                  STEP {s.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {s.detail}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </AnimatePresence>
      </div>
    </section>
  );
}

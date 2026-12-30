"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check, Circle, Play } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { MagneticAnchor, MaskedWords } from "@/components/motion/MotionPrimitives";

export function LmsHero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Raw cursor position (% for spotlight, normalized -1..1 for 3D depth parallax)
  const rawSpotX = useMotionValue(50);
  const rawSpotY = useMotionValue(42);
  const spotX = useSpring(rawSpotX, { stiffness: 120, damping: 24 });
  const spotY = useSpring(rawSpotY, { stiffness: 120, damping: 24 });

  const rawNormX = useMotionValue(0);
  const rawNormY = useMotionValue(0);
  const normX = useSpring(rawNormX, { stiffness: 95, damping: 20 });
  const normY = useSpring(rawNormY, { stiffness: 95, damping: 20 });

  // Secondary cursor follower pixel coordinates (for subtle trailing aura orb)
  const rawPxX = useMotionValue(-300);
  const rawPxY = useMotionValue(-300);
  const followX = useSpring(rawPxX, { stiffness: 140, damping: 22 });
  const followY = useSpring(rawPxY, { stiffness: 140, damping: 22 });

  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotX}% ${spotY}%, var(--lms-glow-1), transparent 68%)`;

  // Layered parallax transforms (background rings, headline pill, portraits, foreground cards)
  const pillX = useTransform(normX, [-1, 1], [-8, 8]);
  const pillY = useTransform(normY, [-1, 1], [-5, 5]);
  const pillRotate = useTransform(normX, [-1, 1], [-2.5, 2.5]);

  const ringLeftX = useTransform(normX, [-1, 1], [14, -14]);
  const ringCenterX = useTransform(normX, [-1, 1], [-18, 18]);
  const ringRightX = useTransform(normX, [-1, 1], [12, -12]);

  const archSideX = useTransform(normX, [-1, 1], [-10, 10]);
  const archCenterX = useTransform(normX, [-1, 1], [12, -12]);
  const archY = useTransform(normY, [-1, 1], [-8, 8]);

  const cardX = useTransform(normX, [-1, 1], [-18, 18]);
  const cardY = useTransform(normY, [-1, 1], [-12, 12]);
  const centerCardX = useTransform(normX, [-1, 1], [20, -20]);
  const centerCardY = useTransform(normY, [-1, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    rawSpotX.set(px);
    rawSpotY.set(py);
    rawNormX.set((px - 50) / 50);
    rawNormY.set((py - 50) / 50);
    rawPxX.set(x);
    rawPxY.set(y);
  };

  const handleMouseLeave = () => {
    rawNormX.set(0);
    rawNormY.set(0);
    rawPxX.set(-300);
    rawPxY.set(-300);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background:
          "linear-gradient(180deg, #fafdf5 0%, #fafdf5 72%, #f2f7ec 100%)",
      }}
      className="relative overflow-hidden border-b border-[#14201a]/10 transition-colors duration-300"
    >
      {/* Subtle architectural dot grid matching the website background */}
      <div
        aria-hidden="true"
        className="lms-dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_78%_65%_at_50%_30%,black,transparent)]"
      />

      {/* Interactive cursor-following aurora spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 opacity-85"
      />

      {/* Subtle trailing cursor ring dot (desktop) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: followX,
          y: followY,
          borderColor: "var(--lms-primary)",
          backgroundColor: "var(--lms-primary-soft)",
        }}
        className="pointer-events-none absolute left-0 top-0 z-0 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-30 blur-[2px] lg:block"
      />

      {/* Top Headline Area */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 lg:px-8 lg:pt-16">
        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.032em] text-[#14201a] sm:text-5xl lg:text-[4.25rem]">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <MaskedWords text="Your" delay={0.04} />
            <motion.span
              initial={{ opacity: 0, scale: 0.72, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
              transition={{
                delay: 0.16,
                type: "spring",
                stiffness: 320,
                damping: 18,
              }}
              style={{
                x: pillX,
                y: pillY,
                rotate: pillRotate,
                backgroundColor: "var(--lms-accent)",
              }}
              className="shimmer-badge inline-block rounded-2xl px-4 py-0.5 text-[#14201a] shadow-lg shadow-[#14201a]/10"
            >
              first job
            </motion.span>
          </span>
          <span className="mt-2 block">
            <MaskedWords
              text="starts with practice"
              className="justify-center"
              delay={0.26}
            />
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.62, type: "spring", stiffness: 400, damping: 16 }}
              style={{ color: "var(--lms-accent)" }}
              className="inline-block"
            >
              .
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-base font-normal leading-[1.6] text-[#14201a]/75 sm:text-lg"
        >
          Rehearse with AI, sharpen your resume, then apply where you fit.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticAnchor
            href={EXTERNAL_URLS.startFree}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: "var(--lms-primary)" }}
            className="shimmer-badge inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition-all hover:brightness-105"
          >
            <span>Start Learning Free</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticAnchor>

          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            href={EXTERNAL_URLS.aiMockInterview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-400 hover:shadow-md"
          >
            <Play
              className="h-3.5 w-3.5"
              style={{ color: "var(--lms-primary)", fill: "var(--lms-primary)" }}
              aria-hidden="true"
            />
            <span>Try AI Interview</span>
          </motion.a>
        </motion.div>

        {/* Role shortcut links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.45 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500"
        >
          <span>Not a student?</span>
          <a
            href="#about"
            style={{ color: "var(--lms-primary-text)" }}
            className="font-semibold underline-offset-4 hover:underline"
          >
            For recruiters
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#about"
            style={{ color: "var(--lms-primary-text)" }}
            className="font-semibold underline-offset-4 hover:underline"
          >
            For colleges
          </a>
        </motion.div>
      </div>

      {/* Iconic 3-Portrait Arch Stage with Multi-Layer Cursor Parallax */}
      <div className="relative z-10 mx-auto mt-10 max-w-6xl px-4 pb-8 sm:px-6 lg:mt-12 lg:px-8 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
          {/* LEFT ARCH — Practice */}
          <motion.div
            style={{ x: archSideX, y: archY }}
            initial={{ opacity: 0, y: 70, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.3,
              type: "spring",
              stiffness: 180,
              damping: 22,
            }}
            className="group relative mx-auto w-full max-w-[300px] md:max-w-none"
          >
            {/* Outer floating orbital halo ring */}
            <motion.div
              aria-hidden="true"
              style={{ x: ringLeftX, borderColor: "var(--lms-primary-border)" }}
              className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl border-[1.5px] opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div
              style={{ backgroundColor: "var(--lms-primary)" }}
              className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-xl shadow-slate-900/12"
            >
              <Image
                src="/images/hero-portrait-left.jpg"
                alt="Smiling female university student with headphones"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 32vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Preview Card */}
            <motion.div
              style={{ x: cardX, y: cardY }}
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.45 }}
              className="relative z-20 -mt-16 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xl shadow-slate-900/12 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">Practice</p>
                  <p className="text-[11px] text-slate-500">
                    Sample AI interview notes
                  </p>
                </div>
                <span className="inline-flex gap-1 pt-1" aria-hidden="true">
                  <span
                    style={{ backgroundColor: "var(--lms-primary)" }}
                    className="h-2.5 w-1.5 rounded-full"
                  />
                  <span
                    style={{ backgroundColor: "var(--lms-primary)" }}
                    className="h-3.5 w-1.5 rounded-full opacity-75"
                  />
                  <span
                    style={{ backgroundColor: "var(--lms-primary)" }}
                    className="h-2 w-1.5 rounded-full opacity-45"
                  />
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[11px] font-medium text-slate-700">
                <li className="flex items-center gap-1.5">
                  <Check
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: "var(--lms-primary)" }}
                    aria-hidden="true"
                  />
                  <span>Clear answer structure</span>
                </li>
                <li className="flex items-center gap-1.5 text-slate-500">
                  <Circle className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Next: add a concrete result</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* CENTER ARCH (Taller focal hero) — Prove it */}
          <motion.div
            style={{ x: archCenterX, y: archY }}
            initial={{ opacity: 0, y: 90, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.18,
              type: "spring",
              stiffness: 170,
              damping: 20,
            }}
            className="group relative mx-auto w-full max-w-[320px] md:-mt-6 md:max-w-none"
          >
            {/* Outer floating orbital halo ring */}
            <motion.div
              aria-hidden="true"
              style={{ x: ringCenterX, borderColor: "var(--lms-accent)" }}
              className="pointer-events-none absolute -inset-3.5 rounded-t-full rounded-b-3xl border-2 opacity-65 transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div
              style={{ backgroundColor: "var(--lms-accent)" }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-2xl shadow-slate-900/18"
            >
              <Image
                src="/images/hero-portrait-center.jpg"
                alt="Confident smiling male university student holding a notebook"
                fill
                priority
                sizes="(max-width: 768px) 88vw, 34vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Preview Card */}
            <motion.div
              style={{ x: centerCardX, y: centerCardY }}
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.64, duration: 0.45 }}
              className="relative z-20 -mt-16 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xl shadow-slate-900/14 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">Prove it</p>
                  <p className="text-[11px] text-slate-500">
                    Sample ATS resume check
                  </p>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--lms-accent-soft)",
                    color: "var(--lms-accent-text)",
                  }}
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                >
                  Preview
                </span>
              </div>
              <div className="mt-3">
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 0.78 }}
                    transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ backgroundColor: "var(--lms-primary)" }}
                    className="h-full origin-left rounded-full"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Upload your resume on Codelemon for your real score
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT ARCH — Get placed */}
          <motion.div
            style={{ x: archSideX, y: archY }}
            initial={{ opacity: 0, y: 70, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              delay: 0.36,
              type: "spring",
              stiffness: 180,
              damping: 22,
            }}
            className="group relative mx-auto w-full max-w-[300px] md:max-w-none"
          >
            {/* Outer floating orbital halo ring */}
            <motion.div
              aria-hidden="true"
              style={{ x: ringRightX, borderColor: "var(--lms-primary-border)" }}
              className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl border-[1.5px] opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div
              style={{ backgroundColor: "var(--lms-primary-soft)" }}
              className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-xl shadow-slate-900/12"
            >
              <Image
                src="/images/hero-portrait-right.jpg"
                alt="Joyful smiling female university student wearing glasses and a blazer"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 32vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Floating Preview Card */}
            <motion.div
              style={{ x: cardX, y: cardY }}
              whileHover={{ y: -5, scale: 1.02 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.45 }}
              className="relative z-20 -mt-16 mx-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xl shadow-slate-900/12 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">Get placed</p>
                  <p className="text-[11px] text-slate-500">
                    Unified job portal matching
                  </p>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--lms-primary-soft)",
                    color: "var(--lms-primary-text)",
                  }}
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                >
                  Portal
                </span>
              </div>
              <p className="mt-2.5 text-[11px] font-medium text-slate-600">
                Explore internships &amp; full-time roles on Codelemon when ready.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
} from "lucide-react";
import { DESIGN_AUDIENCES, type DesignAudience } from "@/data/shared-content";
import { LMS_WHY_PILLARS } from "@/data/lms-content";
import { MotionReveal, SpotlightCard } from "@/components/motion/MotionPrimitives";

const NAVBAR_HEIGHT = 64; // Matches h-16 sticky LmsNavbar
const PANEL_GAP = 24; // px gap between sliding panels

const ROLE_ICONS = {
  students: GraduationCap,
  recruiters: Briefcase,
  colleges: Building2,
};

interface PanelTheme {
  cardStyle: React.CSSProperties;
  isLight: boolean;
  iconStyle: React.CSSProperties;
  checkColor: string;
  buttonStyle: React.CSSProperties;
}

function getPanelTheme(id: DesignAudience["id"]): PanelTheme {
  if (id === "recruiters") {
    return {
      cardStyle: { backgroundColor: "var(--lms-primary)" },
      isLight: false,
      iconStyle: { backgroundColor: "var(--lms-dark)", color: "#ffffff" },
      checkColor: "var(--lms-accent)",
      buttonStyle: { backgroundColor: "#ffffff", color: "#14201a" },
    };
  }
  if (id === "colleges") {
    return {
      cardStyle: { backgroundColor: "var(--lms-accent)" },
      isLight: true,
      iconStyle: { backgroundColor: "var(--lms-dark)", color: "#ffffff" },
      checkColor: "var(--lms-dark)",
      buttonStyle: { backgroundColor: "var(--lms-dark)", color: "#ffffff" },
    };
  }
  return {
    cardStyle: { backgroundColor: "var(--lms-dark)" },
    isLight: false,
    iconStyle: { backgroundColor: "var(--lms-accent)", color: "#14201a" },
    checkColor: "var(--lms-accent)",
    buttonStyle: { backgroundColor: "var(--lms-primary)", color: "#ffffff" },
  };
}

/** Single pinned desktop panel driven smoothly by scrollYProgress */
function HorizontalStoryPanel({
  aud,
  index,
  progress,
  panelWidth,
  onFocusPanel,
}: {
  aud: DesignAudience;
  index: number;
  progress: MotionValue<number>;
  panelWidth: number;
  onFocusPanel: (idx: number) => void;
}) {
  const Icon = ROLE_ICONS[aud.id];
  const theme = getPanelTheme(aud.id);
  const center = index * 0.5; // 0, 0.5, 1

  // Subtle arrival opacity & vertical fade-up windows around each panel's center
  const contentRange =
    index === 0
      ? [0, 0.28, 0.48]
      : index === 1
        ? [0.18, 0.42, 0.62, 0.85]
        : [0.55, 0.82, 1];

  const titleOpacity = useTransform(
    progress,
    index === 0 ? [0, 0.35, 0.5] : index === 1 ? [0.16, 0.4, 0.62, 0.85] : [0.52, 0.78, 1],
    index === 0 ? [1, 1, 0.35] : index === 1 ? [0.25, 1, 1, 0.35] : [0.25, 1, 1]
  );
  const titleY = useTransform(
    progress,
    contentRange,
    index === 0 ? [0, 0, -10] : index === 1 ? [18, 0, 0, -10] : [20, 0, 0]
  );

  const listOpacity = useTransform(
    progress,
    index === 0 ? [0, 0.32, 0.5] : index === 1 ? [0.22, 0.45, 0.64, 0.88] : [0.58, 0.84, 1],
    index === 0 ? [1, 1, 0.3] : index === 1 ? [0.2, 1, 1, 0.3] : [0.2, 1, 1]
  );
  const listY = useTransform(
    progress,
    index === 0 ? [0, 0.32, 0.5] : index === 1 ? [0.22, 0.45, 0.64, 0.88] : [0.58, 0.84, 1],
    index === 0 ? [0, 0, -8] : index === 1 ? [22, 0, 0, -8] : [24, 0, 0]
  );

  const btnOpacity = useTransform(
    progress,
    index === 0 ? [0, 0.32, 0.5] : index === 1 ? [0.26, 0.48, 0.65, 0.88] : [0.62, 0.88, 1],
    index === 0 ? [1, 1, 0.3] : index === 1 ? [0.15, 1, 1, 0.3] : [0.15, 1, 1]
  );
  const btnY = useTransform(
    progress,
    index === 0 ? [0, 0.32, 0.5] : index === 1 ? [0.26, 0.48, 0.65, 0.88] : [0.62, 0.88, 1],
    index === 0 ? [0, 0, -6] : index === 1 ? [24, 0, 0, -6] : [26, 0, 0]
  );

  // Gentle horizontal image parallax (moves slightly slower than the card)
  const imageX = useTransform(
    progress,
    [Math.max(0, center - 0.5), center, Math.min(1, center + 0.5)],
    index === 0 ? ["0%", "0%", "6%"] : index === 1 ? ["-6%", "0%", "6%"] : ["-6%", "0%", "0%"]
  );

  return (
    <article
      style={{
        ...theme.cardStyle,
        width: panelWidth ? `${panelWidth}px` : "100%",
      }}
      className={`grid shrink-0 grid-cols-1 items-center gap-5 overflow-hidden rounded-[1.75rem] p-5 shadow-xl shadow-slate-900/12 sm:p-7 lg:grid-cols-12 lg:gap-8 lg:p-8 ${
        theme.isLight ? "text-slate-950" : "text-white"
      }`}
    >
      {/* Left column: icon, label, title, description, points, button */}
      <div className="flex flex-col justify-center lg:col-span-7">
        <div className="flex items-center gap-3">
          <span
            style={theme.iconStyle}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span
            className={`text-sm font-bold uppercase tracking-[0.12em] ${
              theme.isLight ? "text-slate-900/80" : "text-white/85"
            }`}
          >
            For {aud.title}
          </span>
        </div>

        <motion.div style={{ opacity: titleOpacity, y: titleY }}>
          <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.1rem]">
            {aud.headline}
          </h3>
          <p
            className={`mt-2.5 max-w-xl text-sm leading-relaxed sm:text-base ${
              theme.isLight ? "text-slate-900/80" : "text-white/85"
            }`}
          >
            {aud.description}
          </p>
        </motion.div>

        <motion.ul
          style={{ opacity: listOpacity, y: listY }}
          className="mt-4 space-y-2"
        >
          {aud.benefits.map((benefit) => (
            <li
              key={benefit}
              className={`flex items-start gap-2.5 text-sm font-medium ${
                theme.isLight ? "text-slate-950" : "text-white/95"
              }`}
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: theme.checkColor }}
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div style={{ opacity: btnOpacity, y: btnY }} className="mt-5">
          <a
            href={aud.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            onFocus={() => onFocusPanel(index)}
            style={theme.buttonStyle}
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold shadow-md transition-all hover:brightness-105 active:scale-[0.98]"
          >
            <span>{aud.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Right column: editorial photo with gentle parallax */}
      <div className="lg:col-span-5">
        <div className="relative aspect-[4/3] max-h-[340px] w-full overflow-hidden rounded-2xl border border-black/10 bg-white/10 shadow-lg xl:max-h-[380px]">
          <motion.div
            style={{ x: imageX }}
            className="relative -inset-x-[7%] h-full w-[114%]"
          >
            <Image
              src={aud.imageSrc}
              alt={aud.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </article>
  );
}

/** Stacked panel for <900px width, short viewports, and prefers-reduced-motion */
function StackedPanel({
  aud,
  reduceMotion,
}: {
  aud: DesignAudience;
  reduceMotion: boolean;
}) {
  const Icon = ROLE_ICONS[aud.id];
  const theme = getPanelTheme(aud.id);

  const inner = (
    <article
      style={theme.cardStyle}
      className={`grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[1.75rem] p-6 shadow-lg shadow-slate-900/10 sm:p-8 md:grid-cols-12 md:gap-8 ${
        theme.isLight ? "text-slate-950" : "text-white"
      }`}
    >
      <div className="md:col-span-7">
        <div className="flex items-center gap-3">
          <span
            style={theme.iconStyle}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow-sm"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span
            className={`text-sm font-bold uppercase tracking-[0.12em] ${
              theme.isLight ? "text-slate-900/80" : "text-white/85"
            }`}
          >
            For {aud.title}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {aud.headline}
        </h3>
        <p
          className={`mt-3 text-sm leading-relaxed sm:text-base ${
            theme.isLight ? "text-slate-900/80" : "text-white/85"
          }`}
        >
          {aud.description}
        </p>

        <ul className="mt-5 space-y-2.5">
          {aud.benefits.map((benefit) => (
            <li
              key={benefit}
              className={`flex items-start gap-2.5 text-sm font-medium ${
                theme.isLight ? "text-slate-950" : "text-white/95"
              }`}
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: theme.checkColor }}
                aria-hidden="true"
              />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <a
            href={aud.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            style={theme.buttonStyle}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-md transition-all hover:brightness-105"
          >
            <span>{aud.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="md:col-span-5">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/10 bg-white/10 shadow-md">
          <Image
            src={aud.imageSrc}
            alt={aud.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
      </div>
    </article>
  );

  if (reduceMotion) return inner;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {inner}
    </motion.div>
  );
}

/** Pinned horizontal scroll story container (desktop >= 900px, tall viewport, motion allowed) */
function PinnedHorizontalStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [panelWidth, setPanelWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 64px", "end end"],
  });

  // Measure container width so panel widths & max horizontal distance match cleanly
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      setPanelWidth(frame.clientWidth);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const totalDistance =
    panelWidth > 0 ? (DESIGN_AUDIENCES.length - 1) * (panelWidth + PANEL_GAP) : 0;

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -totalDistance]);
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = v < 0.33 ? 0 : v < 0.67 ? 1 : 2;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const scrollToPanel = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTopDoc = rect.top + window.scrollY;
    const scrollableDistance =
      track.offsetHeight - (window.innerHeight - NAVBAR_HEIGHT);
    if (scrollableDistance <= 0) return;

    const fraction = idx / (DESIGN_AUDIENCES.length - 1);
    const targetY = trackTopDoc - NAVBAR_HEIGHT + fraction * scrollableDistance;

    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  return (
    <div ref={trackRef} className="relative h-[300vh]">
      <div
        className="sticky top-16 flex flex-col justify-center overflow-x-clip bg-[#fafdf5] py-4"
        style={{ height: `calc(100vh - ${NAVBAR_HEIGHT}px)` }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Fixed heading above the sliding panels */}
          <div className="max-w-2xl">
            <p
              style={{ color: "var(--lms-primary-text)" }}
              className="text-sm font-bold tracking-tight"
            >
              Made for everyone
            </p>
            <h2
              id="pick-your-path-heading"
              className="mt-0.5 text-3xl font-extrabold tracking-[-0.025em] text-[#14201a] sm:text-4xl lg:text-[2.45rem]"
            >
              Pick your path
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Tap a card to see how Codelemon works for you.
            </p>
          </div>

          {/* Horizontal sliding card stage */}
          <div ref={frameRef} className="mt-5 w-full">
            <motion.div
              style={{ x: trackX, gap: `${PANEL_GAP}px` }}
              className="flex flex-nowrap will-change-transform"
            >
              {DESIGN_AUDIENCES.map((aud, idx) => (
                <HorizontalStoryPanel
                  key={aud.id}
                  aud={aud}
                  index={idx}
                  progress={scrollYProgress}
                  panelWidth={panelWidth}
                  onFocusPanel={scrollToPanel}
                />
              ))}
            </motion.div>
          </div>

          {/* Progress line + 3 clickable panel labels */}
          <div className="mt-5">
            <div
              aria-hidden="true"
              className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
            >
              <motion.div
                style={{
                  scaleX: lineScaleX,
                  backgroundColor: "var(--lms-primary)",
                }}
                className="h-full origin-left rounded-full"
              />
            </div>

            <nav
              aria-label="Pick your path steps"
              className="mt-3.5 grid grid-cols-3 gap-4"
            >
              {DESIGN_AUDIENCES.map((aud, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={aud.id}
                    type="button"
                    onClick={() => scrollToPanel(idx)}
                    aria-current={isActive ? "step" : undefined}
                    style={
                      isActive ? { color: "var(--lms-primary-text)" } : undefined
                    }
                    className={`rounded-lg py-1 text-left text-xs font-bold transition-colors sm:text-sm ${
                      idx === 1
                        ? "text-center"
                        : idx === 2
                          ? "text-right"
                          : "text-left"
                    } ${
                      isActive
                        ? ""
                        : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {aud.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LmsAboutSection() {
  const [canPin, setCanPin] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const widthMq = window.matchMedia("(min-width: 900px)");
    const heightMq = window.matchMedia("(min-height: 620px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setReduceMotion(motionMq.matches);
      setCanPin(widthMq.matches && heightMq.matches && !motionMq.matches);
    };

    sync();
    widthMq.addEventListener("change", sync);
    heightMq.addEventListener("change", sync);
    motionMq.addEventListener("change", sync);

    return () => {
      widthMq.removeEventListener("change", sync);
      heightMq.removeEventListener("change", sync);
      motionMq.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="pick-your-path-heading"
      className="scroll-mt-16 bg-[#fafdf5]"
    >
      {canPin ? (
        <PinnedHorizontalStory />
      ) : (
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p
              style={{ color: "var(--lms-primary-text)" }}
              className="text-sm font-bold tracking-tight"
            >
              Made for everyone
            </p>
            <h2
              id="pick-your-path-heading"
              className="mt-1.5 text-3xl font-extrabold tracking-[-0.025em] text-[#14201a] sm:text-4xl lg:text-[2.85rem]"
            >
              Pick your path
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Tap a card to see how Codelemon works for you.
            </p>
          </div>

          <div className="mt-10 space-y-6">
            {DESIGN_AUDIENCES.map((aud) => (
              <StackedPanel
                key={aud.id}
                aud={aud}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      )}

      {/* Existing 4 Spotlight hover value pillars preserved cleanly below */}
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LMS_WHY_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.title} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="var(--lms-glow-1)"
                  className="h-full rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs transition-shadow hover:shadow-lg"
                >
                  <span
                    style={{
                      backgroundColor: "var(--lms-primary-soft)",
                      color: "var(--lms-primary-text)",
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold transition-transform duration-300 group-hover:scale-110"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

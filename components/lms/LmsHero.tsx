"use client";

import React, { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, Circle, Play } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";

export function LmsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    let removePointerHandlers: (() => void) | undefined;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Cinematic Hero Entrance Timeline
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from("[data-hero-word]", {
        yPercent: 115,
        opacity: 0,
        duration: 0.72,
        stagger: 0.065,
      })
        .from(
          "[data-hero-pill]",
          {
            scale: 0.72,
            rotate: -6,
            opacity: 0,
            duration: 0.62,
            ease: "back.out(1.7)",
          },
          "-=0.52"
        )
        .from(
          "[data-hero-dot]",
          {
            scale: 0,
            opacity: 0,
            duration: 0.4,
            ease: "back.out(2.2)",
          },
          "-=0.32"
        )
        .from(
          "[data-hero-sub]",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
          },
          "-=0.45"
        )
        .from(
          "[data-hero-cta]",
          {
            y: 16,
            opacity: 0,
            duration: 0.48,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.38"
        )
        .from(
          "[data-hero-arch]",
          {
            y: 68,
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.58"
        )
        .fromTo(
          "[data-hero-portrait-clip]",
          {
            clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)",
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)",
            duration: 0.95,
            stagger: 0.1,
            ease: "power3.inOut",
          },
          "-=0.82"
        )
        .from(
          "[data-hero-card]",
          {
            y: 26,
            opacity: 0,
            duration: 0.58,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.5"
        )
        .fromTo(
          "[data-hero-bar]",
          { scaleX: 0 },
          { scaleX: 0.78, duration: 0.85, ease: "power3.out" },
          "-=0.42"
        );

      // 2. Continuous ScrollTrigger Parallax on the 3 arch columns
      gsap.to("[data-hero-parallax='side']", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to("[data-hero-parallax='center']", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to("[data-hero-parallax='bg']", {
        y: 52,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // 3. Smooth GSAP quickTo Cursor-Following Parallax & Spotlight (desktop pointer)
      if (window.matchMedia("(pointer: fine)").matches) {
        const pill = section.querySelector<HTMLElement>("[data-cursor='pill']");
        const ringL = section.querySelector<HTMLElement>("[data-cursor='ring-left']");
        const ringC = section.querySelector<HTMLElement>("[data-cursor='ring-center']");
        const ringR = section.querySelector<HTMLElement>("[data-cursor='ring-right']");
        const archSide = gsap.utils.toArray<HTMLElement>("[data-cursor='arch-side']");
        const archCenter = section.querySelector<HTMLElement>("[data-cursor='arch-center']");
        const cardsSide = gsap.utils.toArray<HTMLElement>("[data-cursor='card-side']");
        const cardCenter = section.querySelector<HTMLElement>("[data-cursor='card-center']");
        const spotlight = spotlightRef.current;
        const follower = followerRef.current;

        const followerX = follower
          ? gsap.quickTo(follower, "x", { duration: 0.42, ease: "power3.out" })
          : null;
        const followerY = follower
          ? gsap.quickTo(follower, "y", { duration: 0.42, ease: "power3.out" })
          : null;

        const pillX = pill
          ? gsap.quickTo(pill, "x", { duration: 0.45, ease: "power3.out" })
          : null;
        const pillY = pill
          ? gsap.quickTo(pill, "y", { duration: 0.45, ease: "power3.out" })
          : null;
        const pillRot = pill
          ? gsap.quickTo(pill, "rotation", { duration: 0.5, ease: "power3.out" })
          : null;

        const ringLTo = ringL
          ? gsap.quickTo(ringL, "x", { duration: 0.6, ease: "power3.out" })
          : null;
        const ringCTo = ringC
          ? gsap.quickTo(ringC, "x", { duration: 0.65, ease: "power3.out" })
          : null;
        const ringRTo = ringR
          ? gsap.quickTo(ringR, "x", { duration: 0.6, ease: "power3.out" })
          : null;

        const archSideX = archSide.map((el) =>
          gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" })
        );
        const archCenterX = archCenter
          ? gsap.quickTo(archCenter, "x", { duration: 0.55, ease: "power3.out" })
          : null;

        const cardSideX = cardsSide.map((el) =>
          gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" })
        );
        const cardSideY = cardsSide.map((el) =>
          gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" })
        );
        const cardCenterX = cardCenter
          ? gsap.quickTo(cardCenter, "x", { duration: 0.42, ease: "power3.out" })
          : null;
        const cardCenterY = cardCenter
          ? gsap.quickTo(cardCenter, "y", { duration: 0.42, ease: "power3.out" })
          : null;

        const onMove = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const nx = (x / rect.width - 0.5) * 2; // -1..1
          const ny = (y / rect.height - 0.5) * 2; // -1..1

          if (spotlight) {
            spotlight.style.background = `radial-gradient(560px circle at ${x}px ${y}px, var(--lms-glow-1), transparent 68%)`;
            spotlight.style.opacity = "0.9";
          }
          followerX?.(x);
          followerY?.(y);
          pillX?.(nx * 9);
          pillY?.(ny * 5);
          pillRot?.(-1.5 + nx * 2.5);
          ringLTo?.(nx * -15);
          ringCTo?.(nx * 18);
          ringRTo?.(nx * -13);
          archSideX.forEach((fn) => fn(nx * 10));
          archCenterX?.(nx * -12);
          cardSideX.forEach((fn) => fn(nx * 17));
          cardSideY.forEach((fn) => fn(ny * 10));
          cardCenterX?.(nx * -19);
          cardCenterY?.(ny * 9);
        };

        const onLeave = () => {
          if (spotlight) spotlight.style.opacity = "0";
          followerX?.(-300);
          followerY?.(-300);
          pillX?.(0);
          pillY?.(0);
          pillRot?.(-1.5);
          ringLTo?.(0);
          ringCTo?.(0);
          ringRTo?.(0);
          archSideX.forEach((fn) => fn(0));
          archCenterX?.(0);
          cardSideX.forEach((fn) => fn(0));
          cardSideY.forEach((fn) => fn(0));
          cardCenterX?.(0);
          cardCenterY?.(0);
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        removePointerHandlers = () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }
    }, section);

    return () => {
      removePointerHandlers?.();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        background:
          "linear-gradient(180deg, #fafdf5 0%, #fafdf5 72%, #f2f7ec 100%)",
      }}
      className="relative overflow-hidden border-b border-[#14201a]/10"
    >
      {/* Subtle architectural dot grid with scrubbed parallax */}
      <div
        aria-hidden="true"
        data-hero-parallax="bg"
        className="lms-dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_78%_65%_at_50%_30%,black,transparent)]"
      />

      {/* Cursor-following GSAP aurora spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      {/* Soft trailing cursor ring (desktop) */}
      <div
        ref={followerRef}
        aria-hidden="true"
        style={{
          borderColor: "var(--lms-primary)",
          backgroundColor: "var(--lms-primary-soft)",
          transform: "translate(-300px, -300px)",
        }}
        className="pointer-events-none absolute left-0 top-0 z-0 hidden h-28 w-28 -ml-14 -mt-14 rounded-full border opacity-30 blur-[2px] lg:block"
      />

      {/* Top Headline Area */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 lg:px-8 lg:pt-16">
        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.032em] text-[#14201a] sm:text-5xl lg:text-[4.25rem]">
          <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span className="inline-block overflow-hidden pb-[0.06em]">
              <span data-hero-word className="inline-block">
                Your
              </span>
            </span>
            <span
              data-hero-pill
              data-cursor="pill"
              style={{
                backgroundColor: "var(--lms-accent)",
                transform: "rotate(-1.5deg)",
              }}
              className="shimmer-badge inline-block rounded-2xl px-4 py-0.5 text-[#14201a] shadow-lg shadow-[#14201a]/10 will-change-transform"
            >
              first job
            </span>
          </span>
          <span className="mt-2 block">
            {["starts", "with", "practice"].map((word) => (
              <span
                key={word}
                className="mr-[0.26em] inline-block overflow-hidden pb-[0.06em] last:mr-0"
              >
                <span data-hero-word className="inline-block">
                  {word}
                </span>
              </span>
            ))}
            <span
              data-hero-dot
              style={{ color: "var(--lms-accent)" }}
              className="inline-block"
            >
              .
            </span>
          </span>
        </h1>

        <p
          data-hero-sub
          className="mx-auto mt-5 max-w-xl text-base font-normal leading-[1.6] text-[#14201a]/75 sm:text-lg"
        >
          Rehearse with AI, sharpen your resume, then apply where you fit.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            data-hero-cta
            data-gsap-magnetic
            href={EXTERNAL_URLS.startFree}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: "var(--lms-primary)" }}
            className="shimmer-badge inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#14201a]/15 transition-shadow hover:brightness-105 hover:shadow-xl"
          >
            <span>Start Learning Free</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            data-hero-cta
            href={EXTERNAL_URLS.aiMockInterview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#14201a]/20 bg-white px-6 py-3 text-sm font-semibold text-[#14201a] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#166534]/50 hover:shadow-md"
          >
            <Play
              className="h-3.5 w-3.5"
              style={{ color: "var(--lms-primary)", fill: "var(--lms-primary)" }}
              aria-hidden="true"
            />
            <span>Try AI Interview</span>
          </a>
        </div>

        {/* Role shortcut links */}
        <div
          data-hero-sub
          className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-[#14201a]/65"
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
        </div>
      </div>

      {/* Iconic 3-Portrait Arch Stage with GSAP Clip-Path Reveals + Scroll & Cursor Parallax */}
      <div className="relative z-10 mx-auto mt-10 max-w-6xl px-4 pb-8 sm:px-6 lg:mt-12 lg:px-8 lg:pb-12">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
          {/* LEFT ARCH — Practice */}
          <div data-hero-parallax="side" className="mx-auto w-full max-w-[300px] md:max-w-none">
            <div data-hero-arch data-cursor="arch-side" className="group relative will-change-transform">
              <div
                aria-hidden="true"
                data-cursor="ring-left"
                style={{ borderColor: "var(--lms-primary-border)" }}
                className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl border-[1.5px] opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div
                data-hero-portrait-clip
                style={{ backgroundColor: "var(--lms-primary)" }}
                className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-xl shadow-[#14201a]/12"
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

              <div
                data-hero-card
                data-cursor="card-side"
                className="relative z-20 -mt-16 mx-3 rounded-2xl border border-[#14201a]/10 bg-white/95 p-4 shadow-xl shadow-[#14201a]/12 backdrop-blur-md transition-shadow hover:shadow-2xl will-change-transform"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-heading text-sm font-bold text-[#14201a]">
                      Practice
                    </p>
                    <p className="text-[11px] text-[#14201a]/60">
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
                <ul className="mt-2.5 space-y-1.5 text-[11px] font-medium text-[#14201a]/85">
                  <li className="flex items-center gap-1.5">
                    <Check
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--lms-primary)" }}
                      aria-hidden="true"
                    />
                    <span>Clear answer structure</span>
                  </li>
                  <li className="flex items-center gap-1.5 text-[#14201a]/55">
                    <Circle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Next: add a concrete result</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CENTER ARCH (Taller focal hero) — Prove it */}
          <div data-hero-parallax="center" className="mx-auto w-full max-w-[320px] md:-mt-6 md:max-w-none">
            <div data-hero-arch data-cursor="arch-center" className="group relative will-change-transform">
              <div
                aria-hidden="true"
                data-cursor="ring-center"
                style={{ borderColor: "var(--lms-accent)" }}
                className="pointer-events-none absolute -inset-3.5 rounded-t-full rounded-b-3xl border-2 opacity-65 transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div
                data-hero-portrait-clip
                style={{ backgroundColor: "var(--lms-accent)" }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-2xl shadow-[#14201a]/18"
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

              <div
                data-hero-card
                data-cursor="card-center"
                className="relative z-20 -mt-16 mx-3 rounded-2xl border border-[#14201a]/10 bg-white/95 p-4 shadow-xl shadow-[#14201a]/14 backdrop-blur-md transition-shadow hover:shadow-2xl will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-[#14201a]">
                      Prove it
                    </p>
                    <p className="text-[11px] text-[#14201a]/60">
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
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#f2f7ec]">
                    <div
                      data-hero-bar
                      style={{ backgroundColor: "var(--lms-primary)" }}
                      className="h-full origin-left rounded-full"
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#14201a]/60">
                    Upload your resume on Codelemon for your real score
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT ARCH — Get placed */}
          <div data-hero-parallax="side" className="mx-auto w-full max-w-[300px] md:max-w-none">
            <div data-hero-arch data-cursor="arch-side" className="group relative will-change-transform">
              <div
                aria-hidden="true"
                data-cursor="ring-right"
                style={{ borderColor: "var(--lms-primary-border)" }}
                className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-3xl border-[1.5px] opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div
                data-hero-portrait-clip
                style={{ backgroundColor: "var(--lms-primary-soft)" }}
                className="relative aspect-[4/4.6] w-full overflow-hidden rounded-t-full rounded-b-[1.75rem] shadow-xl shadow-[#14201a]/12"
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

              <div
                data-hero-card
                data-cursor="card-side"
                className="relative z-20 -mt-16 mx-3 rounded-2xl border border-[#14201a]/10 bg-white/95 p-4 shadow-xl shadow-[#14201a]/12 backdrop-blur-md transition-shadow hover:shadow-2xl will-change-transform"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-heading text-sm font-bold text-[#14201a]">
                      Get placed
                    </p>
                    <p className="text-[11px] text-[#14201a]/60">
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
                <p className="mt-2.5 text-[11px] font-medium text-[#14201a]/75">
                  Explore internships &amp; full-time roles on Codelemon when ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

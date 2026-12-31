"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefNavbar } from "./RefNavbar";
import { RefHero } from "./RefHero";
import { RefToolkit } from "./RefToolkit";
import { RefAudienceStatement } from "./RefAudienceStatement";
import { RefAudiencePanels } from "./RefAudiencePanels";
import { RefJourneySection } from "./RefJourneySection";
import { RefPrograms } from "./RefPrograms";
import { RefJobs } from "./RefJobs";
import { RefFaq } from "./RefFaq";
import { RefReviews } from "./RefReviews";
import { RefContact } from "./RefContact";
import { RefFooter } from "./RefFooter";
import "./reference.css";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

const progressOf = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  const denom = r.height - window.innerHeight;
  if (denom <= 0) return 0;
  return clamp(-r.top / denom);
};

export function CodelemonReferenceLanding() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const hero = root.querySelector<HTMLElement>('[data-ref="hero"]');
    const heroPin = root.querySelector<HTMLElement>('[data-ref="hero-pin"]');
    const head = root.querySelector<HTMLElement>('[data-ref="head"]');
    const under = root.querySelector<HTMLElement>('[data-ref="under"]');
    const dot = root.querySelector<HTMLElement>('[data-ref="dot"]');
    const flood = root.querySelector<HTMLElement>('[data-ref="flood"]');
    const tools = root.querySelector<HTMLElement>('[data-ref="tools"]');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-ref="card"]'));
    const count = root.querySelector<HTMLElement>('[data-ref="count"]');
    const light = root.querySelector<HTMLElement>('[data-ref="light"]');
    const words = root.querySelector<HTMLElement>('[data-ref="words"]');
    const spans = Array.from(root.querySelectorAll<HTMLElement>('[data-ref="w"]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-ref="panel"]'));
    const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-ref="tile"]'));
    const band = root.querySelector<HTMLElement>('[data-ref="band"]');
    const footer = root.querySelector<HTMLElement>('[data-ref="footer"]');
    const cursor = root.querySelector<HTMLElement>('[data-ref="cursor"]');

    // Reduced-motion mode: show everything immediately with no pinning or scroll math.
    if (calm) {
      spans.forEach((s) => s.classList.add("on"));
      panels.forEach((p) => p.classList.add("in"));
      tiles.forEach((t) => t.classList.add("in"));
      footer?.classList.add("in");
      return;
    }

    // IntersectionObserver for panels, program tiles, and footer wordmark.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    [...panels, ...tiles, ...(footer ? [footer] : [])].forEach((el) =>
      io.observe(el)
    );

    // Exact reference requestAnimationFrame scroll frame.
    const frame = () => {
      const far = Math.hypot(window.innerWidth, window.innerHeight);

      // 1. Hero: headline scales up, then the full stop floods dark navy.
      if (hero && head && under && dot && flood && heroPin) {
        const h = progressOf(hero);
        head.style.transform = `scale(${1 + h * 0.35})`;
        under.style.opacity = String(1 - clamp(h * 3));
        const d = dot.getBoundingClientRect();
        const pin = heroPin.getBoundingClientRect();
        const f = clamp((h - 0.3) / 0.6);
        flood.style.clipPath = `circle(${f * f * far * 1.2}px at ${
          d.left + d.width / 2 - pin.left
        }px ${d.top + d.height / 2 - pin.top}px)`;
      }

      // 2. Toolkit: 6 cards fly toward the viewer, then light circle reveals paper.
      if (tools && count && light) {
        const t = progressOf(tools) * 6.2;
        cards.forEach((c, i) => {
          const k = t - i - 0.35;
          const scale =
            k < 0
              ? Math.pow(2.4, k)
              : 1 + Math.pow(Math.max(0, k - 0.25), 2) * 5;
          const o = k < 0 ? clamp(1 + k) : clamp(1 - (k - 0.4) * 3.3);
          const x = k < 0 ? -k * (i % 2 ? -22 : 22) : 0;
          c.style.transform = `translateX(${x}vw) scale(${scale})`;
          c.style.opacity = String(o);
          c.style.zIndex = String(10 - i);
          c.style.visibility = o > 0.02 ? "visible" : "hidden";
        });
        count.textContent = `${Math.min(6, Math.floor(t + 0.15) + 1)} / 6`;
        const l = clamp((t - 5.9) / 0.3);
        light.style.clipPath = `circle(${l * far}px at 50% 50%)`;
      }

      // 3. Statement lights up word by word and opens photo capsules.
      if (words) {
        const w = words.getBoundingClientRect();
        const lit =
          clamp((window.innerHeight * 0.9 - w.top) / (window.innerHeight * 0.5)) *
          spans.length;
        spans.forEach((s, i) => s.classList.toggle("on", i < lit));
      }

      // 4. Audience panels sink and dim as the next panel covers them.
      panels.forEach((p, i) => {
        const next = panels[i + 1];
        if (!next) return;
        const c = clamp(1 - next.getBoundingClientRect().top / window.innerHeight);
        p.style.transform = `scale(${1 - c * 0.08})`;
        p.style.filter = `brightness(${1 - c * 0.45})`;
      });

      // 5. Dark band widens to full viewport width on scroll.
      if (band) {
        const b = band.getBoundingClientRect();
        const g = clamp(
          (window.innerHeight - b.top) / (window.innerHeight * 0.8)
        );
        band.style.clipPath = `inset(0 ${7 * (1 - g)}% round ${34 * (1 - g)}px)`;
      }
    };

    let busy = false;
    let rafScrollId = 0;
    const onScrollOrResize = () => {
      if (busy) return;
      busy = true;
      rafScrollId = window.requestAnimationFrame(() => {
        frame();
        busy = false;
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    frame();

    // Pointer-only cursor dot, 3D tilt, and magnetic buttons.
    const cleanups: Array<() => void> = [];
    let rafCursorId = 0;

    if (finePointer) {
      if (cursor) {
        let x = 0;
        let y = 0;
        let tx = 0;
        let ty = 0;

        const onMove = (e: PointerEvent) => {
          tx = e.clientX;
          ty = e.clientY;
          cursor.style.opacity = "1";
          const target = e.target as HTMLElement | null;
          cursor.classList.toggle(
            "is-big",
            Boolean(target?.closest("a, button"))
          );
        };

        const onLeaveWindow = () => {
          cursor.style.opacity = "0";
        };

        const follow = () => {
          x += (tx - x) * 0.18;
          y += (ty - y) * 0.18;
          cursor.style.transform = `translate(${x}px, ${y}px)`;
          rafCursorId = window.requestAnimationFrame(follow);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeaveWindow);
        follow();

        cleanups.push(() => {
          window.removeEventListener("pointermove", onMove);
          document.removeEventListener("pointerleave", onLeaveWindow);
          window.cancelAnimationFrame(rafCursorId);
        });
      }

      const shots = Array.from(root.querySelectorAll<HTMLElement>('[data-ref="shot"]'));
      shots.forEach((node) => {
        const handleMove = (e: PointerEvent) => {
          const r = node.getBoundingClientRect();
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
          const rx = (0.5 - (e.clientY - r.top) / r.height) * 9;
          node.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
        };
        const handleLeave = () => {
          node.style.transform = "";
        };
        node.addEventListener("pointermove", handleMove);
        node.addEventListener("pointerleave", handleLeave);
        cleanups.push(() => {
          node.removeEventListener("pointermove", handleMove);
          node.removeEventListener("pointerleave", handleLeave);
        });
      });

      const buttons = Array.from(root.querySelectorAll<HTMLElement>(".cl-btn"));
      buttons.forEach((btn) => {
        const handleMove = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - r.left - r.width / 2) * 0.18;
          const dy = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.transform = `translate(${dx}px, ${dy}px)`;
        };
        const handleLeave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("pointermove", handleMove);
        btn.addEventListener("pointerleave", handleLeave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", handleMove);
          btn.removeEventListener("pointerleave", handleLeave);
        });
      });
    }

    // GSAP ScrollTrigger choreography for How It Works, extended AI tools, and footer glow.
    gsap.registerPlugin(ScrollTrigger);
    const gsapCtx = gsap.context(() => {
      const journeyEl = root.querySelector<HTMLElement>('[data-gsap="journey"]');
      if (journeyEl) {
        gsap.from('[data-gsap="reveal"]', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: journeyEl,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        const lineFill = root.querySelector<HTMLElement>('[data-gsap="line-fill"]');
        if (lineFill) {
          gsap.to(lineFill, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: journeyEl,
              start: "top 72%",
              end: "center 55%",
              scrub: 0.6,
            },
          });
        }

        gsap.from('[data-gsap="step"]', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: journeyEl,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from('[data-gsap="cap-card"]', {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: '[data-gsap="caps"]',
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const reviewsEl = root.querySelector<HTMLElement>('[data-gsap="reviews"]');
      if (reviewsEl) {
        gsap.from('[data-gsap="reviews-head"]', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: reviewsEl,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from('[data-gsap="review-card"]', {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: reviewsEl,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const contactEl = root.querySelector<HTMLElement>('[data-gsap="contact"]');
      if (contactEl) {
        gsap.from('[data-gsap="contact-left"]', {
          x: -32,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contactEl,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from('[data-gsap="contact-channel"]', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contactEl,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from('[data-gsap="contact-right"]', {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contactEl,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const glow = root.querySelector<HTMLElement>('[data-gsap="footer-glow"]');
      if (glow && footer) {
        gsap.fromTo(
          glow,
          { yPercent: -24, scale: 0.9 },
          {
            yPercent: 22,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, root);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.cancelAnimationFrame(rafScrollId);
      cleanups.forEach((fn) => fn());
      gsapCtx.revert();
    };
  }, []);

  return (
    <div className="cl-ref" ref={rootRef}>
      <div className="cl-cursor" data-ref="cursor" aria-hidden="true" />
      <RefNavbar />
      <main>
        <RefHero />
        <RefToolkit />
        <RefAudienceStatement />
        <RefAudiencePanels />
        <RefJourneySection />
        <RefPrograms />
        <RefJobs />
        <RefFaq />
        <RefReviews />
        <RefContact />
      </main>
      <RefFooter />
    </div>
  );
}

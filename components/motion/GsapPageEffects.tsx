"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Site-wide GSAP + ScrollTrigger choreographer for the Fresh Lemon landing page.
 * Targets declarative `data-gsap-*` attributes and cleans up completely on unmount.
 * Strictly respects `prefers-reduced-motion: reduce`.
 */
export function GsapPageEffects() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const cleanupHandlers: Array<() => void> = [];

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Scroll-triggered heading & text reveal
      const headings = gsap.utils.toArray<HTMLElement>("[data-gsap-heading]");
      headings.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      });

      // 2. Scroll-triggered image reveal wipe (clip-path + subtle scale)
      const imageWraps = gsap.utils.toArray<HTMLElement>(
        "[data-gsap-image-reveal]"
      );
      imageWraps.forEach((wrap, idx) => {
        const img = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: "inset(14% 0% 0% 0% round 16px)", opacity: 0.85 },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            opacity: 1,
            duration: 0.85,
            delay: (idx % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrap,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.05,
              delay: (idx % 3) * 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: wrap,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // 3. Staggered ScrollTrigger entrances for card groups
      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        "[data-gsap-stagger]"
      );
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-gsap-item]");
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 4. Gentle continuous scrubbed parallax layers
      const parallaxEls = gsap.utils.toArray<HTMLElement>(
        "[data-gsap-parallax]"
      );
      parallaxEls.forEach((el) => {
        const strength = Number(el.dataset.gsapParallax ?? "14");
        gsap.fromTo(
          el,
          { y: -strength },
          {
            y: strength,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // 5. Magnetic buttons powered by gsap.quickTo (desktop pointer devices)
      if (window.matchMedia("(pointer: fine)").matches) {
        const magnets = gsap.utils.toArray<HTMLElement>("[data-gsap-magnetic]");
        magnets.forEach((btn) => {
          const xTo = gsap.quickTo(btn, "x", {
            duration: 0.35,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(btn, "y", {
            duration: 0.35,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
            xTo(Math.max(-9, Math.min(9, dx)));
            yTo(Math.max(-7, Math.min(7, dy)));
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
          cleanupHandlers.push(() => {
            btn.removeEventListener("pointermove", onMove);
            btn.removeEventListener("pointerleave", onLeave);
          });
        });
      }
    });

    return () => {
      cleanupHandlers.forEach((fn) => fn());
      mm.revert();
    };
  }, []);

  return null;
}

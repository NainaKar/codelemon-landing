"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { CodelemonLogo } from "@/components/CodelemonLogo";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "courses", label: "Courses", href: "#courses" },
  { id: "features", label: "AI Tools", href: "#features" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function LmsNavbar() {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 14);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#14201a]/12 bg-[#fafdf5]/95 shadow-sm backdrop-blur-md"
          : "border-b border-[#14201a]/8 bg-[#fafdf5]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          aria-label="Codelemon Home"
          className="shrink-0 py-1"
        >
          <CodelemonLogo />
        </a>

        {/* Desktop navigation with animated scroll-spy highlight */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                style={{ color: isActive ? "var(--lms-primary-text)" : undefined }}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? "" : "text-[#14201a]/75 hover:text-[#14201a]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="lms-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    style={{ backgroundColor: "var(--lms-primary-soft)" }}
                    className="absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop auth buttons */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={EXTERNAL_URLS.signIn}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#14201a] transition-colors hover:bg-[#edf7ee] hover:text-[#166534]"
          >
            Sign In
          </a>
          <motion.a
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            href={EXTERNAL_URLS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: "var(--lms-primary)" }}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-95"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  style={
                    activeId === item.id
                      ? {
                          backgroundColor: "var(--lms-primary-soft)",
                          color: "var(--lms-primary-text)",
                        }
                      : undefined
                  }
                  className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    activeId === item.id ? "" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={EXTERNAL_URLS.signIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-800"
                >
                  Sign In
                </a>
                <a
                  href={EXTERNAL_URLS.getStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: "var(--lms-primary)" }}
                  className="inline-flex items-center justify-center rounded-xl py-2.5 text-sm font-semibold text-white"
                >
                  Get Started
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

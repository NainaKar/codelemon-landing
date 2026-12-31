"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";
import { REF_NAV_LINKS } from "@/data/reference-content";

export function RefNavbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <nav className="cl-nav" aria-label="Primary navigation">
        <a href="#top" className="cl-nav-brand">
          <span className="cl-nav-brand-dot" aria-hidden="true" />
          CODELEMON
        </a>

        <div className="cl-nav-links">
          {REF_NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="cl-nav-actions">
          <a
            href={EXTERNAL_URLS.signIn}
            target="_blank"
            rel="noopener noreferrer"
            className="cl-nav-signin"
          >
            Sign in
          </a>
          <a
            href={EXTERNAL_URLS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            className="cl-btn cl-nav-cta"
          >
            Get started
          </a>
          <button
            type="button"
            className="cl-nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="cl-mobile-drawer"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="cl-mobile-drawer" className="cl-nav-drawer" role="dialog" aria-label="Mobile menu">
          {REF_NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={EXTERNAL_URLS.signIn}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Sign in
          </a>
          <a
            href={EXTERNAL_URLS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            className="cl-btn cl-btn-purple"
            style={{ marginTop: 6 }}
            onClick={() => setOpen(false)}
          >
            Get started
          </a>
        </div>
      )}
    </>
  );
}

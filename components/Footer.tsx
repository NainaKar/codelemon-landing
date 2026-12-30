import React from "react";
import { ArrowRight } from "lucide-react";
import { EXTERNAL_URLS, SHOW_PLACEHOLDER_NOTICES, SITE_META } from "@/config/site";
import { CodelemonLogo } from "@/components/CodelemonLogo";

const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features", external: false },
      { label: "Programs & Certs", href: "#programs", external: false },
      { label: "Jobs", href: "#jobs", external: false },
      { label: "How It Works", href: "#how-it-works", external: false },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Contact", href: EXTERNAL_URLS.contact, external: true },
      {
        label: "Recruiter login",
        href: EXTERNAL_URLS.recruiterSignIn,
        external: true,
      },
      {
        label: "Recruiter sign up",
        href: EXTERNAL_URLS.recruiterSignUp,
        external: true,
      },
      {
        label: "College partnerships",
        href: EXTERNAL_URLS.collegePartner,
        external: true,
      },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: EXTERNAL_URLS.signIn, external: true },
      {
        label: "Create account",
        href: EXTERNAL_URLS.getStarted,
        external: true,
      },
      {
        label: "ATS Resume Check",
        href: EXTERNAL_URLS.atsResumeScanner,
        external: true,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200/80 bg-white pt-16 pb-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Codelemon Home" className="inline-block">
              <CodelemonLogo />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
              Empowering students, recruiters, and colleges with AI-driven
              interview practice, resume readiness, and career guidance.
            </p>
            {SHOW_PLACEHOLDER_NOTICES && (
              <p className="mt-3 text-xs text-slate-500">
                Contact: {SITE_META.contactEmailPlaceholder}
              </p>
            )}
          </div>

          {FOOTER_COLUMNS.map((col, idx) => (
            <div
              key={col.heading}
              className={idx === 1 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-900">
                {col.heading}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-slate-600 transition-colors hover:text-blue-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {SITE_META.copyrightYear} {SITE_META.name}. All rights reserved.
          </p>
          <a
            href={EXTERNAL_URLS.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 transition-colors hover:text-blue-600"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

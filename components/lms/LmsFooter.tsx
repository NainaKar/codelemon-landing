import React from "react";
import { ArrowRight } from "lucide-react";
import { EXTERNAL_URLS, SITE_META } from "@/config/site";
import { CodelemonLogo } from "@/components/CodelemonLogo";

const COLUMNS = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "#home", external: false },
      { label: "About", href: "#about", external: false },
      { label: "Courses", href: "#courses", external: false },
      { label: "AI Tools", href: "#features", external: false },
      { label: "Reviews", href: "#reviews", external: false },
      { label: "Contact", href: "#contact", external: false },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "AI Mock Interviews", href: EXTERNAL_URLS.aiMockInterview, external: true },
      { label: "ATS Resume Check", href: EXTERNAL_URLS.atsResumeScanner, external: true },
      { label: "Resume Builder", href: EXTERNAL_URLS.resumeBuilder, external: true },
      { label: "Job Portal", href: EXTERNAL_URLS.jobs, external: true },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign In", href: EXTERNAL_URLS.signIn, external: true },
      { label: "Get Started", href: EXTERNAL_URLS.getStarted, external: true },
      { label: "Recruiter Sign Up", href: EXTERNAL_URLS.recruiterSignUp, external: true },
      { label: "College Partnerships", href: EXTERNAL_URLS.collegePartner, external: true },
    ],
  },
];

export function LmsFooter() {
  return (
    <footer
      style={{ backgroundColor: "var(--lms-surface)" }}
      className="border-t border-slate-200 pb-10 pt-16 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Codelemon Home" className="inline-block">
              <CodelemonLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {SITE_META.description}
            </p>
          </div>

          {COLUMNS.map((col, idx) => (
            <div
              key={col.title}
              className={idx === 1 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
                {col.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-slate-600 transition-colors hover:text-[var(--lms-primary-text)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {SITE_META.copyrightYear} {SITE_META.name}. All rights reserved.
          </p>
          <a
            href={EXTERNAL_URLS.home}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 transition-colors hover:text-[var(--lms-primary-text)]"
          >
            <span>Open Existing Platform</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

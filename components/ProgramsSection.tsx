import React from "react";
import { ArrowRight, BadgeCheck, GraduationCap } from "lucide-react";
import { SHOW_PLACEHOLDER_NOTICES } from "@/config/site";
import { PROGRAMS } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function ProgramsSection() {
  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="section-glow-purple bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
            Programs &amp; Certifications
          </p>
          <h2
            id="programs-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Get Certified. Get Hired.
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Mentor-led career programs and industry certifications, mapped to
            the skills recruiters actually hire for.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program, idx) => {
            const Icon =
              program.iconType === "cap" ? GraduationCap : BadgeCheck;
            return (
              <RevealOnScroll key={program.id} delayMs={(idx % 3) * 60}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5">
                  <div
                    className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${program.headerGradient}`}
                  >
                    <Icon
                      className="h-9 w-9 text-white/95"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
                      {program.duration}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-extrabold leading-snug text-slate-900">
                      {program.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {program.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                      <span
                        className={`text-xs font-bold ${program.accentText}`}
                      >
                        {program.badge}
                      </span>
                      <a
                        href={program.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 transition-colors hover:text-blue-600"
                      >
                        <span>{program.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {SHOW_PLACEHOLDER_NOTICES && (
          <p className="mt-6 text-center text-xs text-slate-500">
            Program names and durations mirror the existing Codelemon homepage —
            confirm exact enrollment links in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">
              config/site.ts
            </code>
            .
          </p>
        )}
      </div>
    </section>
  );
}

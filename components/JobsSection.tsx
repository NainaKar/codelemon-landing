import React from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { EXTERNAL_URLS, SHOW_PLACEHOLDER_NOTICES } from "@/config/site";
import { SAMPLE_JOBS } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export function JobsSection() {
  return (
    <section
      id="jobs"
      aria-labelledby="jobs-heading"
      className="bg-[#f6f7fb] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
            Opportunities
          </p>
          <h2
            id="jobs-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Latest Jobs &amp; Internships
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Openings matched to your skills on the Codelemon Job Portal.
          </p>
          {SHOW_PLACEHOLDER_NOTICES && (
            <p className="mx-auto mt-3 inline-flex items-center rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/90">
              Sample listings for preview — replace with verified live jobs in
              data/content.ts
            </p>
          )}
        </div>

        <RevealOnScroll>
          <ul className="mt-10 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-slate-900/5">
            {SAMPLE_JOBS.map((job) => (
              <li
                key={job.id}
                className="flex flex-col gap-4 p-5 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-base font-extrabold text-blue-700"
                  >
                    {job.initial}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                      {job.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600">
                      <span>{job.company}</span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.location}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {job.type}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {job.compensation}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={job.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#2563eb] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#1d4ed8] active:scale-[0.98]"
                >
                  Apply Now
                </a>
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        <div className="mt-7 text-center">
          <a
            href={EXTERNAL_URLS.jobs}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 transition-colors hover:text-blue-700"
          >
            <span>Browse all opportunities on Codelemon</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

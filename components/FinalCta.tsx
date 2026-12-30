import React from "react";
import { ArrowRight, Play } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-white px-4 pb-20 pt-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563eb] via-[#4f46e5] to-[#7c3aed] px-6 py-14 text-center text-white shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-16">
        <h2
          id="final-cta-heading"
          className="text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          Stop Guessing. Start Getting{" "}
          <span className="text-[#fbbf24]">Hired.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-blue-50/95">
          Practice interviews, strengthen your resume, explore certifications,
          and connect with hiring opportunities on Codelemon AI.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={EXTERNAL_URLS.getStarted}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-950/30 ring-1 ring-white/25 transition-all hover:from-[#6d28d9] hover:to-[#5b21b6] hover:shadow-xl active:scale-[0.98]"
          >
            <span>Start Free Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={EXTERNAL_URLS.aiMockInterview}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Try AI Interview</span>
          </a>
        </div>
      </div>
    </section>
  );
}

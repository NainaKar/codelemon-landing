"use client";

import React from "react";
import Image from "next/image";
import {
  BadgeCheck,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  FileSearch,
  FileText,
  Mic,
  Send,
  Sparkles,
} from "lucide-react";
import type { DesignFeature } from "@/data/shared-content";

interface FeaturePreviewPanelProps {
  feature: DesignFeature;
  variant: "enterprise" | "futuristic" | "edtech";
}

/**
 * Renders an uploaded real dashboard screenshot if `feature.screenshotSrc` is
 * set in `data/shared-content.ts`, otherwise displays a clearly labeled,
 * theme-matched illustrative UI preview layout.
 */
export function FeaturePreviewPanel({
  feature,
  variant,
}: FeaturePreviewPanelProps) {
  if (feature.screenshotSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-current/10">
        <Image
          src={feature.screenshotSrc}
          alt={`${feature.title} dashboard screenshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />
      </div>
    );
  }

  const isDark = variant === "futuristic";
  const isEdtech = variant === "edtech";

  const surface = isDark
    ? "bg-white/[0.04] border-white/10 text-slate-200"
    : isEdtech
      ? "bg-orange-50/45 border-orange-200/70 text-slate-800"
      : "bg-slate-50 border-slate-200/80 text-slate-800";

  const mutedText = isDark ? "text-slate-400" : "text-slate-500";
  const headingText = isDark ? "text-white" : "text-slate-900";
  const pillAccent = isDark
    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/20"
    : isEdtech
      ? "bg-orange-100 text-orange-800"
      : "bg-[var(--lms-primary-soft)] text-[var(--lms-primary-text)]";

  switch (feature.id) {
    case "ai-interviews":
      return (
        <div className="space-y-3.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs font-semibold ${headingText}`}>
              Mock Interview Workspace
            </span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${pillAccent}`}>
              Interactive Prompt Flow
            </span>
          </div>
          <div className={`max-w-[85%] rounded-2xl rounded-tl-sm border px-4 py-2.5 text-xs sm:text-sm ${surface}`}>
            Tell me about a project challenge you solved and what you would improve next time.
          </div>
          <div
            className={`ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs text-white sm:text-sm ${
              isDark
                ? "bg-gradient-to-r from-violet-600 to-cyan-600"
                : isEdtech
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600"
                  : "bg-[var(--lms-dark)]"
            }`}
          >
            I built a team web app for our semester showcase and split API and UI milestones...
          </div>
          <div
            className={`rounded-xl border p-3 text-xs ${
              isDark
                ? "border-violet-400/25 bg-violet-500/10 text-violet-100"
                : isEdtech
                  ? "border-blue-200 bg-blue-50/80 text-slate-700"
                  : "border-[var(--lms-primary-border)] bg-[var(--lms-primary-soft)] text-slate-700"
            }`}
          >
            <p className={`font-bold ${isDark ? "text-cyan-300" : isEdtech ? "text-blue-900" : "text-[var(--lms-primary-text)]"}`}>
              Feedback Preview Structure
            </p>
            <p className="mt-1">
              Highlights clarity, role ownership, and concrete outcomes — no live score fabricated here.
            </p>
          </div>
          <div className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs ${surface}`}>
            <span className={`flex-1 ${mutedText}`}>Draft your answer or practice aloud...</span>
            <Send className={`h-3.5 w-3.5 ${isDark ? "text-cyan-400" : isEdtech ? "text-blue-600" : "text-[var(--lms-primary)]"}`} aria-hidden="true" />
          </div>
        </div>
      );

    case "ats-scoring":
      return (
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div
              className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 ${
                isDark
                  ? "border-cyan-400/70 bg-slate-900/80"
                  : isEdtech
                    ? "border-orange-400 bg-white"
                    : "border-[var(--lms-primary)] bg-white"
              }`}
            >
              <div className="text-center">
                <FileSearch
                  className={`mx-auto h-6 w-6 ${
                    isDark ? "text-cyan-300" : isEdtech ? "text-orange-500" : "text-[var(--lms-primary)]"
                  }`}
                  aria-hidden="true"
                />
                <span className={`mt-1 block text-[10px] font-bold uppercase ${mutedText}`}>
                  ATS Scan
                </span>
              </div>
            </div>
            <div className="text-center sm:text-left">
              <p className={`text-sm font-bold ${headingText}`}>
                Section-by-Section Readiness Check
              </p>
              <p className={`mt-1 text-xs leading-relaxed ${mutedText}`}>
                Upload your real resume on the live platform to calculate your actual ATS score and missing keywords.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {[
              "Document structure & clean heading parsing",
              "Role keyword alignment checklist",
              "Action-verb & bullet readability review",
            ].map((checkpoint) => (
              <div
                key={checkpoint}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${surface}`}
              >
                <span className="font-medium">{checkpoint}</span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${pillAccent}`}>
                  Check
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "resume-builder":
      return (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
          <div className="space-y-1.5 sm:col-span-5">
            {["Profile Header", "Education", "Projects", "Skills", "Certifications"].map((sec, idx) => (
              <div
                key={sec}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium ${
                  idx === 2
                    ? isDark
                      ? "border-violet-400/40 bg-violet-500/15 text-white"
                      : isEdtech
                        ? "border-orange-300 bg-orange-100/70 text-orange-950"
                        : "border-[var(--lms-primary-border)] bg-[var(--lms-primary-soft)] text-[var(--lms-primary-text)]"
                    : surface
                }`}
              >
                <span>{sec}</span>
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    isDark ? "text-cyan-400" : isEdtech ? "text-orange-500" : "text-[var(--lms-primary)]"
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
          <div
            className={`rounded-2xl border p-4 sm:col-span-7 ${
              isDark ? "border-white/10 bg-slate-900/75" : "border-slate-200 bg-white shadow-xs"
            }`}
          >
            <div className={`h-3 w-32 rounded ${isDark ? "bg-slate-200" : "bg-slate-800"}`} />
            <div className={`mt-1.5 h-2 w-44 rounded ${isDark ? "bg-slate-700" : "bg-slate-300"}`} />
            <div className="mt-4 space-y-2.5">
              <div className={`h-2 w-20 rounded ${isDark ? "bg-cyan-400/70" : isEdtech ? "bg-orange-400" : "bg-[var(--lms-primary)]"}`} />
              <div className={`h-2 w-full rounded ${isDark ? "bg-slate-700" : "bg-slate-200"}`} />
              <div className={`h-2 w-5/6 rounded ${isDark ? "bg-slate-700" : "bg-slate-200"}`} />
              <div className={`mt-3 h-2 w-24 rounded ${isDark ? "bg-violet-400/70" : isEdtech ? "bg-blue-500" : "bg-slate-700"}`} />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Projects", "Skills", "ATS Layout"].map((chip) => (
                  <span key={chip} className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${pillAccent}`}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <p className={`mt-4 flex items-center gap-1.5 text-[11px] font-semibold ${mutedText}`}>
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Structured resume template preview
            </p>
          </div>
        </div>
      );

    case "english-tutor":
      return (
        <div className="space-y-4">
          <div className={`flex items-start gap-3 rounded-2xl border p-4 ${surface}`}>
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${
                isDark
                  ? "bg-gradient-to-br from-violet-500 to-cyan-500"
                  : isEdtech
                    ? "bg-gradient-to-br from-orange-500 to-pink-500"
                    : "bg-[var(--lms-primary)]"
              }`}
            >
              <Mic className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className={`text-xs font-bold ${headingText}`}>Speaking Practice Prompt</p>
              <p className={`mt-1 text-xs leading-relaxed ${mutedText}`}>
                &ldquo;Walk me through your background and the kind of role you are preparing for.&rdquo;
              </p>
            </div>
          </div>
          <div className={`flex items-center justify-between rounded-full border px-4 py-2.5 text-xs ${surface}`}>
            <span className={mutedText}>Tell me about yourself...</span>
            <Mic className={`h-4 w-4 ${isDark ? "text-cyan-400" : isEdtech ? "text-orange-500" : "text-[var(--lms-primary)]"}`} aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {["Clarity", "Pacing", "Confidence"].map((pill) => (
              <div key={pill} className={`rounded-xl border px-2 py-2.5 text-xs font-semibold ${surface}`}>
                {pill}
              </div>
            ))}
          </div>
        </div>
      );

    case "career-roadmap":
      return (
        <ol className="space-y-2.5">
          {[
            { step: "1", title: "Choose target career path" },
            { step: "2", title: "Build foundational & applied skills" },
            { step: "3", title: "Polish resume with ATS checks" },
            { step: "4", title: "Complete mock interviews & apply" },
          ].map((item, idx) => (
            <li key={item.step} className={`flex items-center gap-3 rounded-xl border p-3 text-xs ${surface}`}>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-bold text-white ${
                  idx < 2
                    ? isDark
                      ? "bg-gradient-to-br from-violet-500 to-cyan-500"
                      : isEdtech
                        ? "bg-orange-500"
                        : "bg-[var(--lms-primary)]"
                    : isDark
                      ? "bg-slate-700"
                      : "bg-slate-400"
                }`}
              >
                {item.step}
              </span>
              <span className={`font-semibold ${headingText}`}>{item.title}</span>
            </li>
          ))}
        </ol>
      );

    case "ai-tutor":
      return (
        <div className="space-y-3">
          <div className={`rounded-2xl border p-3.5 text-xs ${surface}`}>
            <p className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
              Question Prompt
            </p>
            <p className={`mt-1 font-semibold ${headingText}`}>
              How should I explain SQL JOINs during a technical screening?
            </p>
          </div>
          <div
            className={`rounded-2xl border p-4 text-xs leading-relaxed ${
              isDark
                ? "border-cyan-400/20 bg-cyan-500/10 text-slate-200"
                : isEdtech
                  ? "border-blue-200 bg-blue-50/70 text-slate-700"
                  : "border-[var(--lms-primary-border)] bg-[var(--lms-primary-soft)] text-slate-700"
            }`}
          >
            <p className={`flex items-center gap-1.5 font-bold ${isDark ? "text-cyan-300" : isEdtech ? "text-blue-900" : "text-[var(--lms-primary-text)]"}`}>
              <Bot className="h-4 w-4" aria-hidden="true" />
              Structured Explanation Preview
            </p>
            <p className="mt-1.5">
              Compare <strong>INNER JOIN</strong> vs. <strong>LEFT JOIN</strong> first, then share one practical table example showing how unmatched rows behave.
            </p>
          </div>
        </div>
      );

    case "summarizer":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className={`rounded-2xl border p-3.5 ${surface}`}>
            <p className={`text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
              Original Notes
            </p>
            <div className="mt-2.5 space-y-2">
              {[100, 92, 85, 96, 72].map((w, i) => (
                <div
                  key={i}
                  style={{ width: `${w}%` }}
                  className={`h-2 rounded ${isDark ? "bg-slate-700" : "bg-slate-300/80"}`}
                />
              ))}
            </div>
          </div>
          <div
            className={`rounded-2xl border p-3.5 ${
              isDark
                ? "border-violet-400/25 bg-violet-500/10 text-violet-100"
                : isEdtech
                  ? "border-orange-200 bg-orange-50 text-slate-700"
                  : "border-[var(--lms-primary-border)] bg-[var(--lms-primary-soft)] text-slate-700"
            }`}
          >
            <p className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ${isDark ? "text-cyan-300" : isEdtech ? "text-orange-700" : "text-[var(--lms-primary-text)]"}`}>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Condensed Takeaways
            </p>
            <ul className="mt-2 space-y-1.5 text-xs">
              <li>• Main ideas grouped into bullets</li>
              <li>• Key terms isolated for review</li>
              <li>• Ready for quick exam revision</li>
            </ul>
          </div>
        </div>
      );

    case "courses":
      return (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            { name: "Full-Stack Career Track", len: "6 months" },
            { name: "Data Analytics Program", len: "4 months" },
            { name: "Product Management Track", len: "3 months" },
            { name: "Project-Based Modules", len: "Self-paced" },
          ].map((course) => (
            <div key={course.name} className={`rounded-xl border p-3.5 ${surface}`}>
              <BookOpen className={`h-4 w-4 ${isDark ? "text-cyan-400" : isEdtech ? "text-orange-500" : "text-[var(--lms-primary)]"}`} aria-hidden="true" />
              <p className={`mt-2 text-xs font-bold ${headingText}`}>{course.name}</p>
              <p className={`mt-0.5 text-[11px] ${mutedText}`}>{course.len}</p>
            </div>
          ))}
        </div>
      );

    case "certifications":
      return (
        <div className="space-y-2.5">
          {[
            { name: "AWS Certified Cloud Practitioner", meta: "6 weeks · Prep Track" },
            { name: "Google Data Analytics Certificate", meta: "8 weeks · Prep Track" },
            { name: "PMP Exam Prep", meta: "10 weeks · Prep Track" },
          ].map((cert) => (
            <div key={cert.name} className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 ${surface}`}>
              <div className="flex items-center gap-3">
                <BadgeCheck className={`h-5 w-5 shrink-0 ${isDark ? "text-violet-400" : isEdtech ? "text-orange-500" : "text-[var(--lms-primary)]"}`} aria-hidden="true" />
                <div>
                  <p className={`text-xs font-bold ${headingText}`}>{cert.name}</p>
                  <p className={`text-[11px] ${mutedText}`}>{cert.meta}</p>
                </div>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${pillAccent}`}>
                Exam Prep
              </span>
            </div>
          ))}
        </div>
      );

    case "job-portal":
      return (
        <div className="space-y-2.5">
          {[
            "Internship Role Slot (connect live feed)",
            "Full-Time Role Slot (connect live feed)",
            "Campus Drive Slot (connect live feed)",
          ].map((slot) => (
            <div key={slot} className={`flex items-center justify-between gap-3 rounded-xl border border-dashed p-3.5 ${surface}`}>
              <div className="flex items-center gap-2.5">
                <Briefcase className={`h-4 w-4 shrink-0 ${mutedText}`} aria-hidden="true" />
                <span className="text-xs font-medium">{slot}</span>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${pillAccent}`}>
                Portal
              </span>
            </div>
          ))}
        </div>
      );
  }
}

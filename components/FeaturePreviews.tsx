"use client";

import React from "react";
import {
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  FileSearch,
  FileText,
  GraduationCap,
  MapPin,
  Mic,
  Send,
  Sparkles,
} from "lucide-react";
import type { FeatureId } from "@/data/content";

/**
 * Built-in illustrative UI preview mockups for each of the 10 Codelemon tools.
 * These are labeled as UI previews and contain no backend logic or live user data.
 * Drop a real screenshot into `public/screenshots/` and set `screenshotSrc` on
 * the corresponding item in `data/content.ts` to replace any mockup automatically.
 */
export function FeaturePreview({ featureId }: { featureId: FeatureId }) {
  switch (featureId) {
    case "mock-interview":
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  AI Interview Practice Session
                </p>
                <p className="text-[11px] text-slate-500">
                  Behavioral &amp; Technical Round · Sample View
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              Guided Prompt
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-2.5 text-slate-800">
              Tell me about a challenging project you led and what you learned
              from it.
            </div>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2.5 text-white">
              I coordinated a student team to build and present a web app under
              a tight semester deadline...
            </div>
            <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-slate-700">
              <p className="font-bold text-blue-900">AI Feedback Preview</p>
              <ul className="mt-1.5 space-y-1">
                <li>• Clear opening context — add your specific contribution.</li>
                <li>• Summarize the measurable outcome at the end.</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-400">
            <span className="flex-1">Type your response or practice aloud...</span>
            <Send className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
          </div>
        </div>
      );

    case "ats-scanner":
      return (
        <div className="space-y-5">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(#2563eb_0%_82%,#e2e8f0_82%_100%)] p-2.5">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center">
                <span className="text-2xl font-extrabold text-slate-900">
                  82%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Sample
                </span>
              </div>
            </div>
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700">
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                ATS Resume Check Preview
              </div>
              <p className="text-base font-bold text-slate-900">
                Format &amp; Keyword Checkpoints
              </p>
              <p className="text-xs text-slate-500">
                Illustrative layout showing how section feedback is presented.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              { label: "Standard section headings", status: "Passed", ok: true },
              { label: "Readable single-column layout", status: "Passed", ok: true },
              { label: "Role-specific skill keywords", status: "Review", ok: false },
              { label: "Quantified project bullet points", status: "Review", ok: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-slate-700">{row.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-semibold ${
                    row.ok
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "resume-builder":
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="space-y-2 sm:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Sections
            </p>
            {[
              "Contact Details",
              "Summary",
              "Education",
              "Projects",
              "Technical Skills",
              "Certifications",
            ].map((section, idx) => (
              <div
                key={section}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                  idx === 3
                    ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                    : "bg-slate-50 text-slate-700"
                }`}
              >
                <span>{section}</span>
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    idx < 5 ? "text-emerald-500" : "text-slate-300"
                  }`}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:col-span-7">
            <div className="border-b border-slate-100 pb-2.5">
              <div className="h-3.5 w-36 rounded bg-slate-800" />
              <div className="mt-1.5 h-2 w-48 rounded bg-slate-300" />
            </div>
            <div className="mt-3 space-y-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Projects
                </p>
                <div className="mt-1.5 h-2.5 w-3/4 rounded bg-slate-700/80" />
                <div className="mt-1.5 h-2 w-full rounded bg-slate-200" />
                <div className="mt-1 h-2 w-5/6 rounded bg-slate-200" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Skills
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {["TypeScript", "SQL", "Python", "React"].map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              ATS-optimized template layout
            </div>
          </div>
        </div>
      );

    case "english-tutor":
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-600 text-white">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Guided Speaking Prompt
              </p>
              <p className="text-xs text-slate-600">
                &ldquo;Introduce yourself and describe your favorite academic
                project in 60 seconds.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
            <span className="flex-1">Tell me about yourself...</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-purple-700">
              <Mic className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              { title: "Pronunciation", hint: "Guided feedback" },
              { title: "Clarity & Pacing", hint: "Structured tips" },
              { title: "Confidence", hint: "Repeat anytime" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center"
              >
                <p className="text-xs font-bold text-slate-800">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{item.hint}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "career-roadmap":
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-900">
              Example Learning Path
            </p>
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700">
              Step-by-step
            </span>
          </div>
          <ol className="space-y-2.5">
            {[
              { stage: "Stage 1", title: "Core Fundamentals", state: "Done" },
              { stage: "Stage 2", title: "Applied Projects", state: "Active" },
              { stage: "Stage 3", title: "Resume & ATS Check", state: "Next" },
              { stage: "Stage 4", title: "Mock Interviews & Applying", state: "Upcoming" },
            ].map((node, i) => (
              <li
                key={node.stage}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    i === 0
                      ? "bg-emerald-600 text-white"
                      : i === 1
                        ? "bg-purple-600 text-white"
                        : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {node.stage}
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {node.title}
                  </p>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                  {node.state}
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case "ai-tutor":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5">
            <p className="text-[11px] font-semibold text-slate-500">
              Student Question (Sample)
            </p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              How do I explain SQL JOIN types clearly in an interview?
            </p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-700">
            <div className="flex items-center gap-2 font-bold text-blue-900">
              <Bot className="h-4 w-4 text-blue-600" aria-hidden="true" />
              AI Tutor Explanation Preview
            </div>
            <p className="mt-2">
              Start with <strong className="text-slate-900">INNER JOIN</strong>{" "}
              (only matching rows), then contrast{" "}
              <strong className="text-slate-900">LEFT JOIN</strong> (all rows
              from the left table plus matches). Finish with one real table
              example such as <em>students</em> and <em>applications</em>.
            </p>
          </div>
        </div>
      );

    case "ai-summarizer":
      return (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Source Notes
            </p>
            <div className="mt-2.5 space-y-2">
              <div className="h-2 w-full rounded bg-slate-300" />
              <div className="h-2 w-11/12 rounded bg-slate-300" />
              <div className="h-2 w-4/5 rounded bg-slate-300" />
              <div className="h-2 w-full rounded bg-slate-200" />
              <div className="h-2 w-3/4 rounded bg-slate-200" />
              <div className="h-2 w-5/6 rounded bg-slate-200" />
            </div>
          </div>
          <div className="rounded-2xl border border-orange-200/80 bg-orange-50/60 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Key Takeaways
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
              <li>• Core concept summary in concise bullets</li>
              <li>• Key definitions highlighted for quick review</li>
              <li>• Ready for pre-interview revision</li>
            </ul>
          </div>
        </div>
      );

    case "courses":
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              title: "Full-Stack Development",
              duration: "6 months",
              color: "from-blue-600 to-blue-700",
            },
            {
              title: "AWS Cloud Practitioner",
              duration: "6 weeks",
              color: "from-amber-500 to-orange-600",
            },
            {
              title: "Data Analytics Program",
              duration: "4 months",
              color: "from-purple-600 to-violet-700",
            },
            {
              title: "Product Management",
              duration: "3 months",
              color: "from-emerald-500 to-emerald-600",
            },
          ].map((track) => (
            <div
              key={track.title}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs"
            >
              <div
                className={`flex items-center justify-between bg-gradient-to-r px-3.5 py-2.5 text-white ${track.color}`}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-semibold">
                  {track.duration}
                </span>
              </div>
              <div className="p-3">
                <p className="text-xs font-bold text-slate-900">{track.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Structured track &amp; practice
                </p>
              </div>
            </div>
          ))}
        </div>
      );

    case "job-portal":
      return (
        <div className="space-y-2.5">
          {[
            {
              initial: "T",
              role: "Frontend Developer Intern",
              meta: "Remote · Internship",
            },
            {
              initial: "B",
              role: "Data Analyst",
              meta: "Bengaluru · Full-time",
            },
            {
              initial: "N",
              role: "Product Design Intern",
              meta: "Hybrid · Internship",
            },
          ].map((job) => (
            <div
              key={job.role}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-700 ring-1 ring-slate-200">
                  {job.initial}
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">{job.role}</p>
                  <p className="flex items-center gap-1 text-[11px] text-slate-500">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {job.meta} (Sample)
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-semibold text-white">
                <Briefcase className="h-3 w-3" aria-hidden="true" />
                Apply
              </span>
            </div>
          ))}
        </div>
      );

    case "progress-tracking":
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-900">
              Batch &amp; Assignment Overview (Sample)
            </p>
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-semibold text-purple-700">
              Progress View
            </span>
          </div>
          <div className="space-y-2.5">
            {[
              { label: "Resume Review Assignment", pct: 100, status: "Done" },
              { label: "Mock Interview Practice 1", pct: 65, status: "In progress" },
              { label: "Career Roadmap Milestone 2", pct: 30, status: "Upcoming" },
            ].map((task) => (
              <div
                key={task.label}
                className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">
                    {task.label}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {task.status}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      task.pct === 100
                        ? "bg-emerald-500"
                        : task.pct >= 50
                          ? "bg-blue-600"
                          : "bg-purple-500"
                    }`}
                    style={{ width: `${task.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

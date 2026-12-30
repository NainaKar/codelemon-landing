"use client";

import React, { useState } from "react";
import { Briefcase, Building2, GraduationCap } from "lucide-react";
import { HOW_IT_WORKS, type AudienceId } from "@/data/content";

const ROLES: {
  id: AudienceId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "students", label: "For Students", icon: GraduationCap },
  { id: "recruiters", label: "For Recruiters", icon: Briefcase },
  { id: "colleges", label: "For Colleges", icon: Building2 },
];

export function HowItWorks() {
  const [role, setRole] = useState<AudienceId>("students");
  const steps = HOW_IT_WORKS[role];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-[#f6f7fb] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            From Sign Up to Placement Ready
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A simple four-step journey tailored to your role on Codelemon.
          </p>

          {/* Role toggle tabs */}
          <div
            role="tablist"
            aria-label="Choose user journey"
            className="mt-8 inline-flex flex-wrap justify-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-xs"
          >
            {ROLES.map((item) => {
              const Icon = item.icon;
              const isSelected = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setRole(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <ol className="panel-enter mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" key={role}>
          {steps.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-sm font-extrabold text-white shadow-xs">
                  {item.step}
                </span>
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 border-t-2 border-dashed border-slate-200 ml-3 lg:block"
                  />
                )}
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

import React from "react";
import { Building2, Star, Users } from "lucide-react";
import { SHOW_PLACEHOLDER_NOTICES } from "@/config/site";
import { TRUST_STATS, VERIFIED_COMPANIES } from "@/data/content";

export function TrustedCompanies() {
  return (
    <section
      aria-labelledby="trusted-companies-heading"
      className="relative bg-white pb-14"
    >
      {/* Floating dark navy metrics card overlapping hero bottom */}
      <div className="mx-auto -mt-12 max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-1 divide-y divide-white/10 rounded-2xl border border-slate-800 bg-[#111c33] shadow-xl shadow-slate-950/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {TRUST_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="flex items-center justify-between gap-4 px-7 py-6"
            >
              <div>
                <p className="text-3xl font-extrabold tracking-tight text-white">
                  {stat.value}
                  {SHOW_PLACEHOLDER_NOTICES && stat.isPlaceholder ? (
                    <span className="ml-1 text-base font-semibold text-amber-400">
                      *
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {stat.label}
                </p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                {idx === 0 ? (
                  <Users className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Star className="h-6 w-6 fill-amber-400" aria-hidden="true" />
                )}
              </div>
            </div>
          ))}
        </div>
        {SHOW_PLACEHOLDER_NOTICES && (
          <p className="mt-2.5 text-center text-xs text-slate-500">
            *Metrics displayed on the existing Codelemon homepage — confirm
            before public launch in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">
              data/content.ts
            </code>
            .
          </p>
        )}
      </div>

      {/* Verified company associations strip */}
      <div className="mx-auto mt-12 max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="trusted-companies-heading"
          className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500"
        >
          Verified Company &amp; Hiring Associations
        </h2>
        {SHOW_PLACEHOLDER_NOTICES && (
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-500">
            Placeholder slots below — add only verified company logos and
            confirmed partnerships inside{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">
              VERIFIED_COMPANIES
            </code>{" "}
            in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-700">
              data/content.ts
            </code>
            .
          </p>
        )}
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {VERIFIED_COMPANIES.map((company) => (
            <li
              key={company.id}
              className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300/90 bg-slate-50/70 px-3 py-3.5 text-xs font-semibold text-slate-500"
            >
              <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
              <span>{company.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

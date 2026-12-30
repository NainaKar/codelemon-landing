import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";
import { AUDIENCES, type AudienceItem } from "@/data/content";
import { RevealOnScroll } from "@/components/RevealOnScroll";

const ACCENT_STYLES: Record<
  AudienceItem["accent"],
  {
    badgeBg: string;
    badgeText: string;
    numberText: string;
    checkText: string;
    buttonBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  blue: {
    badgeBg: "bg-blue-600",
    badgeText: "text-white",
    numberText: "text-blue-600/10",
    checkText: "text-blue-600",
    buttonBg: "bg-blue-600 hover:bg-blue-700",
    icon: GraduationCap,
  },
  emerald: {
    badgeBg: "bg-emerald-500",
    badgeText: "text-white",
    numberText: "text-emerald-600/12",
    checkText: "text-emerald-600",
    buttonBg: "bg-blue-600 hover:bg-blue-700",
    icon: Briefcase,
  },
  purple: {
    badgeBg: "bg-purple-600",
    badgeText: "text-white",
    numberText: "text-purple-600/12",
    checkText: "text-purple-600",
    buttonBg: "bg-blue-600 hover:bg-blue-700",
    icon: Building2,
  },
};

export function AudienceSection() {
  return (
    <section
      id="who-is-it-for"
      aria-labelledby="audience-heading"
      className="section-glow-purple bg-[#f8f9fc] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
            Audience
          </p>
          <h2
            id="audience-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
          >
            Who is Codelemon For?
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            One platform, built for everyone in the hiring and placement journey.
          </p>
        </div>

        <div className="mt-16 space-y-20 lg:space-y-24">
          {AUDIENCES.map((audience, index) => {
            const style = ACCENT_STYLES[audience.accent];
            const Icon = style.icon;
            const imageFirst = index % 2 === 0;

            return (
              <RevealOnScroll key={audience.id}>
                <article
                  id={`audience-${audience.id}`}
                  className="grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-slate-900/5">
                      <div className="relative aspect-[4/3] w-full">
                        <Image
                          src={audience.imageSrc}
                          alt={audience.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text Column */}
                  <div
                    className={`relative lg:col-span-6 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none text-7xl font-black leading-none tracking-tight sm:text-8xl ${style.numberText}`}
                      >
                        {audience.number}
                      </span>
                      <div className="-mt-10 flex items-center gap-3.5 sm:-mt-12">
                        <span
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm ${style.badgeBg} ${style.badgeText}`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                          {audience.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-base font-semibold text-slate-800">
                      {audience.tagline}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {audience.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {audience.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${style.checkText}`}
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <a
                        href={audience.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md active:scale-[0.98] ${style.buttonBg}`}
                      >
                        <span>{audience.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

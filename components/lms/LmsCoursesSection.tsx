"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, Clock } from "lucide-react";
import { LMS_COURSES } from "@/data/lms-content";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

type CourseFilter = "all" | "track" | "certification";

const FILTERS: { id: CourseFilter; label: string }[] = [
  { id: "all", label: "All Programs" },
  { id: "track", label: "Career Tracks" },
  { id: "certification", label: "Certifications" },
];

export function LmsCoursesSection() {
  const [filter, setFilter] = useState<CourseFilter>("all");
  const visibleCourses =
    filter === "all"
      ? LMS_COURSES
      : LMS_COURSES.filter((c) => c.category === filter);

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      style={{ backgroundColor: "var(--lms-surface)" }}
      className="scroll-mt-16 border-y border-slate-200/80 py-20 transition-colors duration-300 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p
                style={{ color: "var(--lms-primary-text)" }}
                className="text-xs font-bold uppercase tracking-[0.18em]"
              >
                Programs &amp; Certifications
              </p>
              <h2
                id="courses-heading"
                data-gsap-heading
                className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14201a] sm:text-4xl lg:text-[2.65rem]"
              >
                Featured Courses &amp; Exam Prep
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Practical career tracks and certification preparation mirrored from the Codelemon platform. Confirm final syllabi and enrollment URLs before launch.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter courses"
              className="inline-flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white p-1.5 shadow-sm"
            >
              {FILTERS.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item.id)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      selected ? "text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lms-course-filter"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        style={{ backgroundColor: "var(--lms-dark)" }}
                        className="absolute inset-0 rounded-full shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCourses.map((course, idx) => (
              <motion.article
                layout
                key={course.id}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -7 }}
                transition={{
                  duration: 0.34,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                <div
                  data-gsap-image-reveal
                  className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100"
                >
                  <Image
                    src={course.imageSrc}
                    alt={course.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-800 shadow-sm backdrop-blur-xs">
                    {course.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--lms-primary)" }}
                        aria-hidden="true"
                      />
                      {course.duration}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Award
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--lms-accent)" }}
                        aria-hidden="true"
                      />
                      {course.level}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                    {course.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {course.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <a
                      href={course.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--lms-primary-text)" }}
                      className="inline-flex items-center gap-1.5 text-sm font-bold transition-opacity hover:opacity-80"
                    >
                      <span>{course.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Animated bottom accent bar revealed on hover */}
                <span
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, var(--lms-primary), var(--lms-accent))",
                  }}
                  className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  Users,
} from "lucide-react";
import { EXTERNAL_URLS, SITE_META } from "@/config/site";
import {
  MagneticAnchor,
  MotionReveal,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";

export function LmsContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-16 bg-[#fafdf5] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left info column */}
            <MotionReveal className="lg:col-span-5">
              <p
                style={{ color: "var(--lms-primary-text)" }}
                className="text-xs font-bold uppercase tracking-[0.18em]"
              >
                Contact
              </p>
              <h2
                id="contact-heading"
                data-gsap-heading
                className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#14201a] sm:text-4xl lg:text-[2.65rem]"
              >
                Get in Touch With Codelemon
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Have questions about student preparation, recruiter hiring, or onboarding your college placement cell? Send an inquiry or open the live platform directly.
              </p>

              <div data-gsap-stagger className="mt-8 space-y-3.5">
                {[
                  {
                    Icon: Users,
                    title: "Students & Learners",
                    desc: "Questions about courses, certifications, or AI mock interviews.",
                  },
                  {
                    Icon: MessageSquare,
                    title: "Recruiters & Hiring Teams",
                    desc: "Post openings and connect with interview-ready candidates.",
                  },
                  {
                    Icon: Building2,
                    title: "Colleges & Placement Cells",
                    desc: "Equip entire batches with structured AI career readiness tools.",
                  },
                  {
                    Icon: Mail,
                    title: "Direct Contact",
                    desc: SITE_META.contactEmailPlaceholder,
                  },
                ].map(({ Icon, title, desc }) => (
                  <motion.div
                    key={title}
                    data-gsap-item
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  >
                    <SpotlightCard
                      spotlightColor="var(--lms-glow-1)"
                      className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          style={{
                            backgroundColor: "var(--lms-primary-soft)",
                            color: "var(--lms-primary)",
                          }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {desc}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </MotionReveal>

            {/* Right inquiry form UI */}
            <MotionReveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/6 sm:p-8 lg:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="py-10 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -25 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.1 }}
                      style={{
                        backgroundColor: "var(--lms-primary-soft)",
                        color: "var(--lms-primary)",
                      }}
                      className="mx-auto flex h-16 w-16 items-center justify-center rounded-full shadow-inner"
                    >
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-5 text-2xl font-bold text-slate-900">
                      Inquiry preview received
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                      Thanks, <strong>{name}</strong>! This landing page runs without a backend database, so no email was transmitted yet. Connect your form handler or visit the live Codelemon platform to continue.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={EXTERNAL_URLS.contact}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ backgroundColor: "var(--lms-primary)" }}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white hover:brightness-105"
                      >
                        <span>Open Live Platform</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setEmail("");
                          setMessage("");
                        }}
                        className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Send Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        Send a Message
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Frontend inquiry preview — wire up your email/CRM endpoint later.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-role"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        I am a
                      </label>
                      <select
                        id="contact-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
                      >
                        <option value="Student">Student / Job Seeker</option>
                        <option value="Recruiter">Recruiter / Hiring Team</option>
                        <option value="College">College / Placement Cell</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us how we can help..."
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white focus:ring-2 focus:ring-slate-900/10"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <motion.button
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        type="submit"
                        style={{ backgroundColor: "var(--lms-primary)" }}
                        className="shimmer-badge inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-105"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </motion.button>
                      <a
                        href={EXTERNAL_URLS.contact}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
                      >
                        Or visit live platform →
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Band with Ambient Orbs */}
      <section className="bg-[#fafdf5] px-4 pb-24 sm:px-6 lg:px-8">
        <MotionReveal>
          <div
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--lms-dark) 0%, var(--lms-dark-mid) 55%, var(--lms-dark-end) 100%)",
            }}
            className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] px-6 py-16 text-center text-white shadow-2xl shadow-slate-900/20 transition-all duration-300 sm:px-12 sm:py-20"
          >
            {/* Ambient drifting orbs inside banner (scrubbed parallax via GSAP) */}
            <div
              aria-hidden="true"
              data-gsap-parallax="22"
              className="pointer-events-none absolute -left-20 -top-20"
            >
              <motion.div
                animate={{ x: [0, 36, 0], opacity: [0.28, 0.42, 0.28] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundColor: "var(--lms-primary)" }}
                className="h-64 w-64 rounded-full blur-3xl"
              />
            </div>
            <div
              aria-hidden="true"
              data-gsap-parallax="-20"
              className="pointer-events-none absolute -bottom-24 -right-16"
            >
              <motion.div
                animate={{ x: [0, -28, 0], opacity: [0.22, 0.34, 0.22] }}
                transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                style={{ backgroundColor: "var(--lms-accent)" }}
                className="h-64 w-64 rounded-full blur-3xl"
              />
            </div>
            <div
              aria-hidden="true"
              className="lms-dot-grid-dark pointer-events-none absolute inset-0 opacity-35"
            />

            <div className="relative z-10">
              <h2
                data-gsap-heading
                className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
              >
                Start Learning &amp; Preparing With Codelemon Today
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/85">
                Access AI mock interviews, ATS resume checks, career tracks, certifications, and the job portal from one platform.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticAnchor
                  href={EXTERNAL_URLS.getStarted}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shimmer-badge inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#14201a] shadow-xl transition-colors hover:bg-[#fafdf5]"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticAnchor>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  href={EXTERNAL_URLS.signIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
                >
                  Sign In
                </motion.a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>
    </>
  );
}

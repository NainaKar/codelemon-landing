/**
 * Central configuration for all external Codelemon URLs.
 *
 * All buttons and links that authenticate users or open the live platform
 * read from this file. Right now, every route safely falls back to the
 * existing Codelemon homepage until the exact internal routes are confirmed.
 *
 * To point a button to a dedicated page later, replace its fallback value
 * with the real path, e.g. `${BASE_URL}/login`.
 */

export const SITE_BASE_URL =
  "https://codelemon-job-platform-production.up.railway.app/";

export const EXTERNAL_URLS = {
  home: SITE_BASE_URL,

  // Authentication & Onboarding (replace with confirmed routes later)
  signIn: SITE_BASE_URL,
  getStarted: SITE_BASE_URL,
  startFree: SITE_BASE_URL,
  recruiterSignIn: SITE_BASE_URL,
  recruiterSignUp: SITE_BASE_URL,
  collegePartner: SITE_BASE_URL,

  // Core Platform & Features (replace with confirmed routes later)
  aiMockInterview: SITE_BASE_URL,
  atsResumeScanner: SITE_BASE_URL,
  resumeBuilder: SITE_BASE_URL,
  aiEnglishTutor: SITE_BASE_URL,
  aiCareerRoadmap: SITE_BASE_URL,
  aiTutor: SITE_BASE_URL,
  aiSummarizer: SITE_BASE_URL,
  programs: SITE_BASE_URL,
  jobs: SITE_BASE_URL,
  progressTracking: SITE_BASE_URL,

  // General
  contact: SITE_BASE_URL,
} as const;

/**
 * Toggle visibility of honest placeholder / verification labels.
 * Set to `false` ONLY after replacing all sample companies, stats,
 * jobs, testimonials, and UI preview mockups with verified live data.
 */
export const SHOW_PLACEHOLDER_NOTICES = true;

export const SITE_META = {
  name: "Codelemon",
  tagline: "AI-Powered Career & Placement Platform",
  description:
    "AI-powered tools for students to get interview-ready, recruiters to hire faster, and colleges to place every batch — all in one platform.",
  copyrightYear: 2026,
  contactEmailPlaceholder: "Add verified contact email in config/site.ts",
} as const;

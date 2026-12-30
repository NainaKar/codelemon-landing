import { EXTERNAL_URLS } from "@/config/site";

export interface LmsCourse {
  id: string;
  title: string;
  category: "track" | "certification";
  categoryLabel: string;
  duration: string;
  level: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface LmsReviewPlaceholder {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  accentStyle: "primary" | "secondary" | "dark" | "accent";
}

export const LMS_COURSES: LmsCourse[] = [
  {
    id: "fullstack",
    title: "Full-Stack Development Career Track",
    category: "track",
    categoryLabel: "Career Track",
    duration: "6 months",
    level: "Beginner to Job-Ready",
    summary:
      "Build real-world web applications with AI-reviewed code feedback and structured interview preparation.",
    imageSrc: "/images/course-coding.jpg",
    imageAlt: "Clean software development workspace with laptop showing code",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
  },
  {
    id: "aws-cloud",
    title: "AWS Certified Cloud Practitioner",
    category: "certification",
    categoryLabel: "Certification Prep",
    duration: "6 weeks",
    level: "Foundational",
    summary:
      "Focused cloud fundamentals and structured practice exams to prepare with confidence.",
    imageSrc: "/images/course-analytics.jpg",
    imageAlt: "Bright workspace displaying cloud and analytics visual dashboards",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
  },
  {
    id: "data-analytics",
    title: "Data Analytics Professional Program",
    category: "track",
    categoryLabel: "Career Track",
    duration: "4 months",
    level: "Beginner Friendly",
    summary:
      "Master SQL, Python, and dashboard storytelling through hands-on capstone projects.",
    imageSrc: "/images/course-analytics.jpg",
    imageAlt: "Modern analytics charts displayed on a clean desk setup",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
  },
  {
    id: "google-data",
    title: "Google Data Analytics Certificate",
    category: "certification",
    categoryLabel: "Certification Prep",
    duration: "8 weeks",
    level: "Recruiter-Recognized",
    summary:
      "Guided labs and practical datasets aligned directly with the certification exam blueprint.",
    imageSrc: "/images/audience-students.jpg",
    imageAlt: "Student studying data analytics on a laptop by a sunlit window",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
  },
  {
    id: "product-management",
    title: "Product Management Accelerator",
    category: "track",
    categoryLabel: "Career Track",
    duration: "3 months",
    level: "Intermediate",
    summary:
      "Practice roadmapping, stakeholder alignment, and ship a real portfolio product case study.",
    imageSrc: "/images/course-teamwork.jpg",
    imageAlt: "Young professionals collaborating around a laptop in a bright studio",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
  },
  {
    id: "pmp-prep",
    title: "PMP Exam Prep",
    category: "certification",
    categoryLabel: "Certification Prep",
    duration: "10 weeks",
    level: "Professional",
    summary:
      "Structured mock exams and weekly concept review to close knowledge gaps before test day.",
    imageSrc: "/images/audience-recruiters.jpg",
    imageAlt: "Professionals discussing project plans across a modern desk",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
  },
];

/**
 * Placeholder review slots so no fabricated reviews are published as real.
 * Replace with verified learner, recruiter, or college feedback before launch.
 */
export const LMS_REVIEW_SLOTS: LmsReviewPlaceholder[] = [
  {
    id: "rev-1",
    name: "Verified Student Review",
    role: "Replace with cohort & branch",
    initials: "S1",
    quote:
      "Placeholder slot — add a real quote from a student who used Codelemon AI Mock Interviews or ATS Resume Scoring.",
    accentStyle: "primary",
  },
  {
    id: "rev-2",
    name: "Verified Recruiter Review",
    role: "Replace with hiring team role",
    initials: "R1",
    quote:
      "Placeholder slot — add genuine feedback from a recruiter hiring prepared graduates through Codelemon.",
    accentStyle: "secondary",
  },
  {
    id: "rev-3",
    name: "Verified College Review",
    role: "Replace with placement officer",
    initials: "C1",
    quote:
      "Placeholder slot — add a verified statement from a partner college placement cell or faculty coordinator.",
    accentStyle: "dark",
  },
  {
    id: "rev-4",
    name: "Verified Learner Review",
    role: "Replace with certification track",
    initials: "L1",
    quote:
      "Placeholder slot — add real learner feedback on Codelemon courses, AI Tutor, or certification prep.",
    accentStyle: "accent",
  },
];

export const LMS_WHY_PILLARS = [
  {
    title: "Practical AI Coaching",
    description:
      "Practice interviews, spoken English, and resume checks on demand before real hiring conversations.",
  },
  {
    title: "Structured Learning Paths",
    description:
      "Combine career roadmaps, courses, certification prep, and AI summarization in one clear dashboard.",
  },
  {
    title: "Built for Every Placement Role",
    description:
      "Align students, recruiters, and college placement cells on a single preparation-to-hiring workflow.",
  },
  {
    title: "Direct Platform Access",
    description:
      "Jump straight into the existing Codelemon web application for live sessions, tracks, and job applications.",
  },
];

import { EXTERNAL_URLS } from "@/config/site";

export interface RefToolkitCard {
  id: string;
  title: string;
  description: string;
  bg: string;
  fg: string;
  href: string;
  ctaLabel: string;
}

export interface RefAudiencePanel {
  id: "students" | "recruiters" | "colleges";
  label: string;
  description: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  bg: string;
  fg: string;
  imageSrc: string;
  imageAlt: string;
}

export interface RefJourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface RefCapability {
  id: string;
  title: string;
  description: string;
  tag: string;
  href: string;
  accent: string;
}

export interface RefProgramTile {
  id: string;
  duration: string;
  title: string;
  summary: string;
  badge: string;
  ctaLabel: string;
  ctaHref: string;
  bg: string;
  fg: string;
}

export interface RefJobRow {
  id: string;
  title: string;
  meta: string;
  type: "Internship" | "Full-time";
  ctaHref: string;
}

export interface RefFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RefReviewItem {
  id: string;
  name: string;
  cohort: string;
  initials: string;
  accent: string;
  fg: string;
  rating: number;
  quote: string;
}

export interface RefContactChannel {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: string;
}

export const REF_NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Toolkit", href: "#tools" },
  { label: "Programs & Certs", href: "#programs" },
  { label: "Jobs", href: "#jobs" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact-section" },
] as const;

export const REF_TOOLKIT_CARDS: RefToolkitCard[] = [
  {
    id: "ats-resume",
    title: "ATS Resume Score",
    description:
      "Build an ATS-optimised resume that actually gets you shortlisted.",
    bg: "var(--cl-blue)",
    fg: "#ffffff",
    href: EXTERNAL_URLS.atsResumeScanner,
    ctaLabel: "Check score",
  },
  {
    id: "ai-mock-interview",
    title: "AI Mock Interview",
    description:
      "Practise real interview questions and get instant AI feedback.",
    bg: "var(--cl-purple)",
    fg: "#ffffff",
    href: EXTERNAL_URLS.aiMockInterview,
    ctaLabel: "Try interview",
  },
  {
    id: "spoken-english",
    title: "Spoken English",
    description:
      "Improve your spoken English with live, AI-guided practice.",
    bg: "var(--cl-amber)",
    fg: "var(--cl-ink)",
    href: EXTERNAL_URLS.aiEnglishTutor,
    ctaLabel: "Start speaking",
  },
  {
    id: "global-job-search",
    title: "Global Job Search",
    description:
      "Find the best-matched jobs and internships, wherever you are.",
    bg: "#ffffff",
    fg: "var(--cl-ink)",
    href: EXTERNAL_URLS.jobs,
    ctaLabel: "Browse roles",
  },
  {
    id: "skill-learning",
    title: "Skill Learning",
    description:
      "Sharpen in-demand skills with structured online classes.",
    bg: "#d93b92",
    fg: "#ffffff",
    href: EXTERNAL_URLS.programs,
    ctaLabel: "View programs",
  },
  {
    id: "job-postings",
    title: "Job Postings",
    description:
      "Apply directly to verified openings from top companies.",
    bg: "var(--cl-green)",
    fg: "var(--cl-ink)",
    href: EXTERNAL_URLS.jobs,
    ctaLabel: "Open portal",
  },
];

export const REF_MARQUEE_ITEMS = [
  "ATS Resume Score",
  "AI Mock Interview",
  "Spoken English",
  "Global Job Search",
  "Skill Learning",
  "Job Postings",
  "AI Career Roadmap",
  "Resume Builder",
  "AI Tutor",
  "AI Summarizer",
] as const;

export const REF_AUDIENCE_PANELS: RefAudiencePanel[] = [
  {
    id: "students",
    label: "Students",
    description:
      "Practise interviews, build a stronger resume, and get matched with real opportunities.",
    points: [
      "ATS resume score & Resume Builder",
      "AI mock interview with instant feedback",
      "Spoken English & AI Career Roadmap",
    ],
    ctaLabel: "Get Started",
    ctaHref: EXTERNAL_URLS.getStarted,
    bg: "#2b4fe0",
    fg: "#ffffff",
    imageSrc: "/images/audience-students.jpg",
    imageAlt: "Student working on interview preparation with a laptop",
  },
  {
    id: "recruiters",
    label: "Recruiters",
    description:
      "Find pre-screened, interview-ready candidates faster than any job board.",
    points: [
      "Pre-screened, ATS-aligned candidates",
      "Interview-ready profiles across cohorts",
      "Job postings & hiring in one place",
    ],
    ctaLabel: "Start Hiring",
    ctaHref: EXTERNAL_URLS.recruiterSignUp,
    bg: "#0f6b47",
    fg: "#ffffff",
    imageSrc: "/images/audience-recruiters.jpg",
    imageAlt: "Recruiter and candidate shaking hands across an office desk",
  },
  {
    id: "colleges",
    label: "Colleges",
    description:
      "Give your placement cell AI-powered tools to prep and place every batch.",
    points: [
      "Resume & interview prep for every batch",
      "Assignments & readiness progress tracking",
      "A single partner for your placement cell",
    ],
    ctaLabel: "Partner With Us",
    ctaHref: EXTERNAL_URLS.collegePartner,
    bg: "#7422e0",
    fg: "#ffffff",
    imageSrc: "/images/audience-colleges.jpg",
    imageAlt: "Graduating college students walking together on campus",
  },
];

export const REF_JOURNEY_STEPS: RefJourneyStep[] = [
  {
    step: "01",
    title: "Choose your path & sign in",
    description:
      "Enter Codelemon as a student, recruiter, or college placement team using one unified platform.",
  },
  {
    step: "02",
    title: "Score & sharpen your profile",
    description:
      "Run a free ATS resume score check, tighten weak sections in the Resume Builder, and map your role roadmap.",
  },
  {
    step: "03",
    title: "Practise with live AI tools",
    description:
      "Rehearse mock interviews, spoken English, coursework Q&A with AI Tutor, and fast revision via AI Summarizer.",
  },
  {
    step: "04",
    title: "Certify & apply prepared",
    description:
      "Complete structured programs, track assignments, and apply directly to internships and full-time openings.",
  },
];

export const REF_EXTRA_CAPABILITIES: RefCapability[] = [
  {
    id: "resume-builder",
    title: "Resume Builder",
    description:
      "Create clean, ATS-friendly resumes structured around skills, projects, and certifications.",
    tag: "Resume",
    href: EXTERNAL_URLS.resumeBuilder,
    accent: "var(--cl-blue)",
  },
  {
    id: "career-roadmap",
    title: "AI Career Roadmap",
    description:
      "Break any target role into ordered milestones covering fundamentals, projects, and interview prep.",
    tag: "Planning",
    href: EXTERNAL_URLS.aiCareerRoadmap,
    accent: "var(--cl-purple)",
  },
  {
    id: "ai-tutor",
    title: "AI Tutor",
    description:
      "Ask questions on technical concepts or coursework and get step-by-step explanations on demand.",
    tag: "Learning",
    href: EXTERNAL_URLS.aiTutor,
    accent: "var(--cl-amber)",
  },
  {
    id: "ai-summarizer",
    title: "AI Summarizer",
    description:
      "Turn lengthy notes and reference articles into concise bullet takeaways for quicker revision.",
    tag: "Revision",
    href: EXTERNAL_URLS.aiSummarizer,
    accent: "#d93b92",
  },
  {
    id: "progress-tracking",
    title: "Assignments & Progress",
    description:
      "Keep learners and placement cells aligned with clear assignment tracking across every cohort.",
    tag: "Colleges",
    href: EXTERNAL_URLS.progressTracking,
    accent: "var(--cl-green)",
  },
];

export const REF_PROGRAMS: RefProgramTile[] = [
  {
    id: "fullstack",
    duration: "6 months",
    title: "Full-Stack Development Career Track",
    summary:
      "Build real projects, get AI-reviewed code feedback, and graduate interview-ready.",
    badge: "Beginner to Job-Ready",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "var(--cl-blue)",
    fg: "#ffffff",
  },
  {
    id: "aws",
    duration: "6 weeks",
    title: "AWS Certified Cloud Practitioner",
    summary:
      "Structured prep with practice exams to help you prepare with confidence.",
    badge: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "var(--cl-amber)",
    fg: "var(--cl-ink)",
  },
  {
    id: "data-analytics",
    duration: "4 months",
    title: "Data Analytics Professional Program",
    summary:
      "Master SQL, Python & dashboards with hands-on capstone projects.",
    badge: "Beginner Friendly",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "var(--cl-purple)",
    fg: "#ffffff",
  },
  {
    id: "google-data",
    duration: "8 weeks",
    title: "Google Data Analytics Certificate",
    summary:
      "Hands-on labs and real datasets mapped to the certification blueprint.",
    badge: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "#c52a7e",
    fg: "#ffffff",
  },
  {
    id: "product-mgmt",
    duration: "3 months",
    title: "Product Management Accelerator",
    summary:
      "Learn roadmapping, stakeholder management & ship a real product case study.",
    badge: "Intermediate",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "var(--cl-green)",
    fg: "var(--cl-ink)",
  },
  {
    id: "pmp",
    duration: "10 weeks",
    title: "PMP Exam Prep",
    summary:
      "Mock exams plus structured study guidance to close knowledge gaps.",
    badge: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    bg: "var(--cl-ink)",
    fg: "#ffffff",
  },
];

export const REF_JOBS: RefJobRow[] = [
  {
    id: "frontend-intern",
    title: "Frontend Developer Intern",
    meta: "Remote · ₹20k–25k/mo",
    type: "Internship",
    ctaHref: EXTERNAL_URLS.jobs,
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    meta: "Bengaluru · ₹8–12 LPA",
    type: "Full-time",
    ctaHref: EXTERNAL_URLS.jobs,
  },
  {
    id: "product-design-intern",
    title: "Product Design Intern",
    meta: "Hybrid · ₹15k–20k/mo",
    type: "Internship",
    ctaHref: EXTERNAL_URLS.jobs,
  },
];

export const REF_FAQS: RefFaqItem[] = [
  {
    id: "free-ats",
    question: "Is the ATS Resume Score Check free for students?",
    answer:
      "Yes. Students can start on the Codelemon platform to run a free ATS resume score check and spot formatting or alignment gaps before applying.",
  },
  {
    id: "who-is-it-for",
    question: "Can students, recruiters, and colleges all use Codelemon?",
    answer:
      "Yes. Codelemon supports students preparing for interviews, recruiters posting roles and reviewing prepared talent, and colleges coordinating placement readiness across batches.",
  },
  {
    id: "where-do-buttons-go",
    question: "Where do Sign In, Get Started, and AI tool buttons open?",
    answer:
      "Every account, dashboard, program, job, and AI tool button opens the existing live Codelemon platform. All URLs are stored centrally in config/site.ts so routes can be updated in one place.",
  },
  {
    id: "certifications",
    question: "How are programs and certifications structured?",
    answer:
      "Career tracks and certification prep programs combine structured lessons, hands-on practice, and exam-focused preparation mapped to skills recruiters evaluate.",
  },
];

/**
 * Sample review cards modeled after the existing Codelemon homepage preview.
 * Replace with verified quotes obtained with permission before public launch.
 */
export const REF_REVIEWS: RefReviewItem[] = [
  {
    id: "rev-1",
    name: "Ananya S.",
    cohort: "B.Tech 2025 · Sample",
    initials: "AS",
    accent: "var(--cl-blue)",
    fg: "#ffffff",
    rating: 5,
    quote:
      "Codelemon AI interviews helped me practice answering clearly and feel ready for my first campus placement.",
  },
  {
    id: "rev-2",
    name: "Rina V.",
    cohort: "BCA 2024 · Sample",
    initials: "RV",
    accent: "var(--cl-purple)",
    fg: "#ffffff",
    rating: 5,
    quote:
      "Resume scoring and job matching made it much easier to understand what recruiters actually look for in a profile.",
  },
  {
    id: "rev-3",
    name: "Priya M.",
    cohort: "MBA 2024 · Sample",
    initials: "PM",
    accent: "var(--cl-amber)",
    fg: "var(--cl-ink)",
    rating: 5,
    quote:
      "The structured feedback on my communication skills and self-introduction made a real difference during mock rounds.",
  },
  {
    id: "rev-4",
    name: "Arovi K.",
    cohort: "B.Sc CS 2025 · Sample",
    initials: "AK",
    accent: "var(--cl-green)",
    fg: "var(--cl-ink)",
    rating: 5,
    quote:
      "Checking my ATS score first showed me which resume sections to tighten before applying to internships.",
  },
];

export const REF_CONTACT_CHANNELS: RefContactChannel[] = [
  {
    id: "ch-students",
    title: "Students & Learners",
    description:
      "Questions about mock interviews, ATS checks, courses, or certifications.",
    ctaLabel: "Open platform",
    href: EXTERNAL_URLS.contact,
    accent: "var(--cl-blue)",
  },
  {
    id: "ch-recruiters",
    title: "Recruiters & Hiring Teams",
    description:
      "Post internships, full-time openings, or campus hiring drives.",
    ctaLabel: "Recruiter sign up",
    href: EXTERNAL_URLS.recruiterSignUp,
    accent: "var(--cl-green)",
  },
  {
    id: "ch-colleges",
    title: "Colleges & Placement Cells",
    description:
      "Roll out AI interview, resume, and readiness tools for your batches.",
    ctaLabel: "Partner with us",
    href: EXTERNAL_URLS.collegePartner,
    accent: "var(--cl-purple)",
  },
];

export const REF_FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "AI Toolkit", href: "#tools" },
      { label: "Programs & Certs", href: "#programs" },
      { label: "Jobs", href: "#jobs" },
      { label: "How It Works", href: "#how-it-works" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Contact", href: EXTERNAL_URLS.contact, external: true },
      { label: "Recruiter login", href: EXTERNAL_URLS.recruiterSignIn, external: true },
      { label: "Recruiter sign up", href: EXTERNAL_URLS.recruiterSignUp, external: true },
      { label: "College partnerships", href: EXTERNAL_URLS.collegePartner, external: true },
    ],
  },
  {
    heading: "Account",
    links: [
      { label: "Sign in", href: EXTERNAL_URLS.signIn, external: true },
      { label: "Create account", href: EXTERNAL_URLS.getStarted, external: true },
      { label: "Free ATS Check", href: EXTERNAL_URLS.atsResumeScanner, external: true },
      { label: "FAQ", href: "#faq" },
    ],
  },
] as const;

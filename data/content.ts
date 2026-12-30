import { EXTERNAL_URLS } from "@/config/site";

export type AudienceId = "students" | "recruiters" | "colleges";

export interface AudienceItem {
  id: AudienceId;
  number: string;
  title: string;
  tagline: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
  accent: "blue" | "emerald" | "purple";
  imageSrc: string;
  imageAlt: string;
}

export interface StatItem {
  value: string;
  label: string;
  note: string;
  isPlaceholder: boolean;
}

export interface CompanyPlaceholder {
  id: string;
  label: string;
}

export type FeatureId =
  | "mock-interview"
  | "ats-scanner"
  | "resume-builder"
  | "english-tutor"
  | "career-roadmap"
  | "ai-tutor"
  | "ai-summarizer"
  | "courses"
  | "job-portal"
  | "progress-tracking";

export interface FeatureItem {
  id: FeatureId;
  shortLabel: string;
  title: string;
  audience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  accent: "blue" | "purple" | "orange" | "emerald";
  iconName:
    | "MessageSquareCode"
    | "FileSearch"
    | "FileText"
    | "Mic"
    | "Map"
    | "Bot"
    | "Sparkles"
    | "GraduationCap"
    | "Briefcase"
    | "ClipboardCheck";
  /**
   * Drop real dashboard screenshots into `public/screenshots/` and set the
   * path here (e.g. "/screenshots/mock-interview.png") to replace the
   * built-in UI preview mockup automatically.
   */
  screenshotSrc?: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  duration: string;
  description: string;
  badge: string;
  ctaLabel: string;
  ctaHref: string;
  headerGradient: string;
  accentText: string;
  iconType: "cap" | "award";
}

export interface JobItem {
  id: string;
  initial: string;
  title: string;
  company: string;
  location: string;
  type: "Internship" | "Full-time";
  compensation: string;
  ctaHref: string;
  isSample: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  cohort: string;
  initials: string;
  rating: number;
  quote: string;
  isSample: boolean;
}

export const HERO_CONTENT = {
  badge: "AI-Powered Career Platform",
  headingPrimary: "Get Hired. Hire Smarter.",
  headingAccent: "Place Every Batch.",
  subtitle:
    "AI-powered tools for students to get interview-ready, recruiters to hire faster, and colleges to place every batch — all in one platform.",
  primaryCta: {
    label: "Start Free",
    href: EXTERNAL_URLS.startFree,
  },
  secondaryCta: {
    label: "Try AI Interview",
    href: EXTERNAL_URLS.aiMockInterview,
  },
  atsBanner: {
    label: "Free ATS Resume Score Check — for Students",
    href: EXTERNAL_URLS.atsResumeScanner,
  },
  audienceShortcuts: [
    { id: "students" as const, label: "Student", target: "#audience-students" },
    { id: "recruiters" as const, label: "Recruiter", target: "#audience-recruiters" },
    { id: "colleges" as const, label: "College", target: "#audience-colleges" },
  ],
};

/**
 * Note: Existing homepage displays "10,000+" and "8.8", marked here for
 * verification before publishing. Replace with verified live metrics.
 */
export const TRUST_STATS: StatItem[] = [
  {
    value: "10,000+",
    label: "People Trust Us",
    note: "Shown on existing homepage — verify before launch",
    isPlaceholder: true,
  },
  {
    value: "8.8",
    label: "Average Rating",
    note: "Shown on existing homepage — verify before launch",
    isPlaceholder: true,
  },
];

/**
 * Only add verified company associations here before launching publicly.
 * Placeholder slots are shown by default so no unverified partnerships are claimed.
 */
export const VERIFIED_COMPANIES: CompanyPlaceholder[] = [
  { id: "partner-1", label: "Verified Partner 1" },
  { id: "partner-2", label: "Verified Partner 2" },
  { id: "partner-3", label: "Verified Partner 3" },
  { id: "partner-4", label: "Verified Partner 4" },
  { id: "partner-5", label: "Verified Partner 5" },
  { id: "partner-6", label: "Verified Partner 6" },
];

export const AUDIENCES: AudienceItem[] = [
  {
    id: "students",
    number: "01",
    title: "Students",
    tagline: "Go from classroom to offer letter with guided AI practice.",
    description:
      "Practice interviews, build a stronger resume, and get matched with relevant jobs and internships — all from one student dashboard.",
    benefits: [
      "Rehearse realistic questions with AI Mock Interviews and instant feedback",
      "Check and improve formatting with the ATS Resume Scanner & Builder",
      "Strengthen spoken communication with the AI English Tutor",
      "Follow structured roadmaps, courses, and assignments to track progress",
    ],
    ctaLabel: "Get Started",
    ctaHref: EXTERNAL_URLS.getStarted,
    accent: "blue",
    imageSrc: "/images/audience-students.jpg",
    imageAlt: "College student preparing for interviews on a laptop by a window",
  },
  {
    id: "recruiters",
    number: "02",
    title: "Recruiters",
    tagline: "Reach prepared candidates faster with less manual screening.",
    description:
      "Find pre-screened, interview-ready candidates faster than a traditional job board and manage hiring openings in one place.",
    benefits: [
      "Post internships and full-time openings directly to student talent pools",
      "Discover candidates building verified skills through programs and practice",
      "Save screening hours with ATS-aligned resumes and structured profiles",
      "Coordinate opportunities across multiple student cohorts seamlessly",
    ],
    ctaLabel: "Start Hiring",
    ctaHref: EXTERNAL_URLS.recruiterSignUp,
    accent: "emerald",
    imageSrc: "/images/audience-recruiters.jpg",
    imageAlt: "Recruiter and candidate shaking hands during a modern office interview",
  },
  {
    id: "colleges",
    number: "03",
    title: "Colleges",
    tagline: "Equip your placement cell to prepare and place every batch.",
    description:
      "Give your placement team AI-powered preparation, learning, and tracking tools so students graduate ready for real hiring drives.",
    benefits: [
      "Provide batch-wide access to AI interview, resume, and English prep tools",
      "Guide students with structured career roadmaps and certification tracks",
      "Monitor readiness through assignments and progress tracking dashboards",
      "Connect placement drives with recruiter job postings in one workspace",
    ],
    ctaLabel: "Partner With Us",
    ctaHref: EXTERNAL_URLS.collegePartner,
    accent: "purple",
    imageSrc: "/images/audience-colleges.jpg",
    imageAlt: "Graduating college students walking together through a campus archway",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "mock-interview",
    shortLabel: "AI Mock Interview",
    title: "AI Mock Interview",
    audience: "Students & Placement Prep",
    description:
      "Practice realistic behavioral and technical interview prompts in a guided chat format and receive instant AI feedback to build confidence before the real call.",
    highlights: [
      "Practice common and role-specific interview questions",
      "Receive structured feedback on clarity and answer quality",
      "Repeat sessions anytime at your own pace",
    ],
    ctaLabel: "Try AI Interview",
    ctaHref: EXTERNAL_URLS.aiMockInterview,
    accent: "blue",
    iconName: "MessageSquareCode",
  },
  {
    id: "ats-scanner",
    shortLabel: "ATS Resume Scanner",
    title: "ATS Resume Scanner",
    audience: "Students — Free Check",
    description:
      "Scan your resume for Applicant Tracking System readiness, review formatting health, and spot missing keywords or structure issues before you apply.",
    highlights: [
      "Instant ATS compatibility score overview",
      "Clear breakdown of format and keyword checkpoints",
      "Actionable guidance to strengthen weak sections",
    ],
    ctaLabel: "Check ATS Score",
    ctaHref: EXTERNAL_URLS.atsResumeScanner,
    accent: "orange",
    iconName: "FileSearch",
  },
  {
    id: "resume-builder",
    shortLabel: "Resume Builder",
    title: "Resume Builder",
    audience: "Students & Job Seekers",
    description:
      "Build a clean, recruiter-friendly, ATS-optimized resume using structured sections designed to highlight your skills, projects, and education.",
    highlights: [
      "Structured layout optimized for ATS parsing",
      "Live section checklist for projects, skills, and experience",
      "Pairs directly with the ATS Resume Scanner",
    ],
    ctaLabel: "Build Your Resume",
    ctaHref: EXTERNAL_URLS.resumeBuilder,
    accent: "blue",
    iconName: "FileText",
  },
  {
    id: "english-tutor",
    shortLabel: "AI English Tutor",
    title: "AI English Tutor",
    audience: "Communication Practice",
    description:
      "Improve your spoken English, interview introductions, and everyday workplace fluency through live, AI-guided practice prompts.",
    highlights: [
      "Voice-ready prompts for self-introduction and HR rounds",
      "Guided practice focused on clarity and confidence",
      "Built for non-native speakers preparing for global roles",
    ],
    ctaLabel: "Practice Spoken English",
    ctaHref: EXTERNAL_URLS.aiEnglishTutor,
    accent: "purple",
    iconName: "Mic",
  },
  {
    id: "career-roadmap",
    shortLabel: "AI Career Roadmap",
    title: "AI Career Roadmap",
    audience: "Goal-Based Planning",
    description:
      "Turn a target role into a clear, step-by-step learning and preparation path so you always know what skill, project, or practice module comes next.",
    highlights: [
      "Organized milestones from fundamentals to interview prep",
      "Helps students stay focused across semesters",
      "Connects seamlessly with courses and assignments",
    ],
    ctaLabel: "Explore Roadmaps",
    ctaHref: EXTERNAL_URLS.aiCareerRoadmap,
    accent: "purple",
    iconName: "Map",
  },
  {
    id: "ai-tutor",
    shortLabel: "AI Tutor",
    title: "AI Tutor",
    audience: "24/7 Learning Support",
    description:
      "Ask questions on tricky technical concepts, coursework, or interview topics and get clear, structured explanations whenever you get stuck.",
    highlights: [
      "On-demand Q&A for technical and career subjects",
      "Breaks complex topics down step by step",
      "Supports independent study between classes",
    ],
    ctaLabel: "Open AI Tutor",
    ctaHref: EXTERNAL_URLS.aiTutor,
    accent: "blue",
    iconName: "Bot",
  },
  {
    id: "ai-summarizer",
    shortLabel: "AI Summarizer",
    title: "AI Summarizer",
    audience: "Faster Revision",
    description:
      "Condense long notes, articles, or study material into concise takeaways so students can revise core ideas faster before assessments and interviews.",
    highlights: [
      "Converts dense reading material into structured bullet points",
      "Speeds up pre-interview and exam revision",
      "Works right inside the student toolkit",
    ],
    ctaLabel: "Try AI Summarizer",
    ctaHref: EXTERNAL_URLS.aiSummarizer,
    accent: "orange",
    iconName: "Sparkles",
  },
  {
    id: "courses",
    shortLabel: "Courses & Certs",
    title: "Courses and Certifications",
    audience: "Skill Development",
    description:
      "Sharpen in-demand skills with structured online programs and certification preparation tracks mapped to the abilities recruiters hire for.",
    highlights: [
      "Career tracks in full-stack development, data analytics, and product",
      "Structured prep for industry certification exams",
      "Guided progression aligned with placement readiness",
    ],
    ctaLabel: "Browse Programs",
    ctaHref: EXTERNAL_URLS.programs,
    accent: "emerald",
    iconName: "GraduationCap",
  },
  {
    id: "job-portal",
    shortLabel: "Job Portal",
    title: "Job Portal",
    audience: "Students & Recruiters",
    description:
      "Discover curated internships and full-time roles matched to your profile, and let recruiters post openings directly to prepared candidates.",
    highlights: [
      "Internships and entry-level roles in one unified board",
      "Simple application flow linked to your Codelemon profile",
      "Dedicated posting workflow for recruiters",
    ],
    ctaLabel: "View Open Jobs",
    ctaHref: EXTERNAL_URLS.jobs,
    accent: "emerald",
    iconName: "Briefcase",
  },
  {
    id: "progress-tracking",
    shortLabel: "Assignments & Progress",
    title: "Assignments and Progress Tracking",
    audience: "Students & Colleges",
    description:
      "Keep learners and placement cells aligned with structured assignments, completion status, and clear visibility into readiness across every milestone.",
    highlights: [
      "Track pending, in-progress, and completed assignments",
      "Give students a visible picture of their preparation momentum",
      "Helps colleges support batches ahead of placement drives",
    ],
    ctaLabel: "Open Platform",
    ctaHref: EXTERNAL_URLS.progressTracking,
    accent: "purple",
    iconName: "ClipboardCheck",
  },
];

export const HOW_IT_WORKS: Record<AudienceId, JourneyStep[]> = {
  students: [
    {
      step: "01",
      title: "Create your account",
      description:
        "Sign up on Codelemon and choose your target role to access the student career toolkit.",
    },
    {
      step: "02",
      title: "Audit & build your resume",
      description:
        "Run a free ATS Resume Score Check and refine your sections using the Resume Builder.",
    },
    {
      step: "03",
      title: "Practice with AI tools",
      description:
        "Rehearse mock interviews, improve spoken English, and follow your AI Career Roadmap and courses.",
    },
    {
      step: "04",
      title: "Apply with confidence",
      description:
        "Track your progress, complete assignments, and apply to internships and full-time openings.",
    },
  ],
  recruiters: [
    {
      step: "01",
      title: "Register as a recruiter",
      description:
        "Create your recruiter account on the Codelemon platform to unlock hiring workflows.",
    },
    {
      step: "02",
      title: "Publish your openings",
      description:
        "Post internship or full-time roles with clear requirements, location, and compensation details.",
    },
    {
      step: "03",
      title: "Review prepared candidates",
      description:
        "Connect with students who have practiced interviews and built ATS-aligned resumes.",
    },
    {
      step: "04",
      title: "Shortlist & hire faster",
      description:
        "Streamline screening and move interview-ready candidates into your hiring rounds.",
    },
  ],
  colleges: [
    {
      step: "01",
      title: "Connect your placement cell",
      description:
        "Reach out via the existing platform to set up Codelemon for your campus cohorts.",
    },
    {
      step: "02",
      title: "Onboard student batches",
      description:
        "Give every student unified access to AI mock interviews, resume tools, and learning tracks.",
    },
    {
      step: "03",
      title: "Guide & track readiness",
      description:
        "Use assignments, roadmaps, and progress tracking to identify gaps before campus drives.",
    },
    {
      step: "04",
      title: "Support batch placements",
      description:
        "Connect prepared graduates with relevant job and internship opportunities.",
    },
  ],
};

/**
 * Programs & Certifications listed on the existing Codelemon homepage.
 * Confirm duration, descriptions, and destination URLs before publishing.
 */
export const PROGRAMS: ProgramItem[] = [
  {
    id: "fullstack",
    title: "Full-Stack Development Career Track",
    duration: "6 months",
    description:
      "Build real projects, get AI-reviewed code feedback, and graduate interview-ready.",
    badge: "Beginner to Job-Ready",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#2563eb] to-[#1d4ed8]",
    accentText: "text-[#2563eb]",
    iconType: "cap",
  },
  {
    id: "aws-cloud",
    title: "AWS Certified Cloud Practitioner",
    duration: "6 weeks",
    description:
      "Structured prep with practice exams to pass on your first attempt.",
    badge: "Recruiter-Recognized",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#f59e0b] to-[#ea580c]",
    accentText: "text-[#d97706]",
    iconType: "award",
  },
  {
    id: "data-analytics-pro",
    title: "Data Analytics Professional Program",
    duration: "4 months",
    description:
      "Master SQL, Python & dashboards with hands-on capstone projects.",
    badge: "Beginner Friendly",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#7c3aed] to-[#6d28d9]",
    accentText: "text-[#7c3aed]",
    iconType: "cap",
  },
  {
    id: "google-data-analytics",
    title: "Google Data Analytics Certificate",
    duration: "8 weeks",
    description:
      "Hands-on labs and real datasets, mapped to the exam blueprint.",
    badge: "Recruiter-Recognized",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#ec4899] to-[#db2777]",
    accentText: "text-[#db2777]",
    iconType: "award",
  },
  {
    id: "product-management",
    title: "Product Management Accelerator",
    duration: "3 months",
    description:
      "Learn roadmapping, stakeholder management & ship a real product case study.",
    badge: "Intermediate",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#10b981] to-[#059669]",
    accentText: "text-[#059669]",
    iconType: "cap",
  },
  {
    id: "pmp-prep",
    title: "PMP Exam Prep",
    duration: "10 weeks",
    description:
      "Mock exams plus weekly mentor Q&A to close knowledge gaps.",
    badge: "Recruiter-Recognized",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    headerGradient: "from-[#2563eb] to-[#4f46e5]",
    accentText: "text-[#2563eb]",
    iconType: "award",
  },
];

/**
 * Sample job listings shown on the existing Codelemon homepage preview.
 * Replace with verified live openings before publishing.
 */
export const SAMPLE_JOBS: JobItem[] = [
  {
    id: "job-1",
    initial: "T",
    title: "Frontend Developer Intern",
    company: "TechNova Labs (Sample)",
    location: "Remote",
    type: "Internship",
    compensation: "₹20k–25k/mo",
    ctaHref: EXTERNAL_URLS.jobs,
    isSample: true,
  },
  {
    id: "job-2",
    initial: "B",
    title: "Data Analyst",
    company: "Brightlane Analytics (Sample)",
    location: "Bengaluru",
    type: "Full-time",
    compensation: "₹8–12 LPA",
    ctaHref: EXTERNAL_URLS.jobs,
    isSample: true,
  },
  {
    id: "job-3",
    initial: "N",
    title: "Product Design Intern",
    company: "Northwind Studio (Sample)",
    location: "Hybrid",
    type: "Internship",
    compensation: "₹15k–20k/mo",
    ctaHref: EXTERNAL_URLS.jobs,
    isSample: true,
  },
];

/**
 * Sample testimonials modeled as placeholders matching the existing homepage layout.
 * Replace with verified student, recruiter, and college feedback before launch.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    name: "Ananya S.",
    cohort: "B.Tech 2025 · Placeholder",
    initials: "AS",
    rating: 5,
    quote:
      "Codelemon AI interviews helped me practice answering clearly and feel ready for my first campus placement.",
    isSample: true,
  },
  {
    id: "t-2",
    name: "Rina V.",
    cohort: "BCA 2024 · Placeholder",
    initials: "RV",
    rating: 5,
    quote:
      "Resume scoring and job matching made it much easier to understand what recruiters look for in a profile.",
    isSample: true,
  },
  {
    id: "t-3",
    name: "Priya M.",
    cohort: "MBA 2024 · Placeholder",
    initials: "PM",
    rating: 5,
    quote:
      "The structured feedback on my communication skills and self-introduction made a real difference in practice.",
    isSample: true,
  },
  {
    id: "t-4",
    name: "Arovi K.",
    cohort: "B.Sc CS 2025 · Placeholder",
    initials: "AK",
    rating: 5,
    quote:
      "Checking my ATS score first showed me which resume sections to tighten before applying to internships.",
    isSample: true,
  },
];

import { EXTERNAL_URLS } from "@/config/site";

export type AudienceKey = "students" | "recruiters" | "colleges";

export type FeatureKey =
  | "ai-interviews"
  | "ats-scoring"
  | "resume-builder"
  | "english-tutor"
  | "career-roadmap"
  | "ai-tutor"
  | "summarizer"
  | "courses"
  | "certifications"
  | "job-portal";

export interface DesignFeature {
  id: FeatureKey;
  shortLabel: string;
  title: string;
  audience: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  iconName:
    | "MessageSquareCode"
    | "FileSearch"
    | "FileText"
    | "Mic"
    | "Map"
    | "Bot"
    | "Sparkles"
    | "BookOpen"
    | "BadgeCheck"
    | "Briefcase";
  /**
   * Drop real dashboard screenshots into `public/screenshots/` and add the
   * path here (e.g. "/screenshots/ai-interview.png") to display real product
   * imagery instead of the illustrative preview layout.
   */
  screenshotSrc?: string;
}

export interface DesignAudience {
  id: AudienceKey;
  number: string;
  title: string;
  headline: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ProgramEntry {
  id: string;
  title: string;
  duration: string;
  summary: string;
  tag: string;
  ctaLabel: string;
  ctaHref: string;
  tone: "blue" | "orange" | "purple" | "pink" | "emerald" | "indigo";
  type: "course" | "certification";
}

export interface JobSlotPlaceholder {
  id: string;
  slotLabel: string;
  typeLabel: string;
  note: string;
  ctaHref: string;
}

export const DESIGN_AUDIENCES: DesignAudience[] = [
  {
    id: "students",
    number: "01",
    title: "Students",
    headline: "Build skills, sharpen interviews, and apply prepared.",
    description:
      "Practice interviews, build a stronger ATS-friendly resume, strengthen spoken English, and discover matching opportunities from one dashboard.",
    benefits: [
      "AI Mock Interviews with guided prompts and structured feedback",
      "Free ATS Resume Score Check paired with the Resume Builder",
      "AI English Tutor, Career Roadmap, AI Tutor, and Summarizer",
      "Structured courses, certifications, and job portal access",
    ],
    ctaLabel: "Get Started",
    ctaHref: EXTERNAL_URLS.getStarted,
    imageSrc: "/images/audience-students.jpg",
    imageAlt: "Student practicing for interviews on a laptop by a window",
  },
  {
    id: "recruiters",
    number: "02",
    title: "Recruiters",
    headline: "Reach interview-ready candidates with less manual effort.",
    description:
      "Find pre-screened, interview-ready candidates faster than a traditional job board and manage hiring openings in a single workflow.",
    benefits: [
      "Post internships and full-time roles directly to student cohorts",
      "Review candidates using consistent, ATS-aligned resume formats",
      "Engage learners actively completing skill tracks and practice rounds",
      "Coordinate campus and early-career pipelines in one place",
    ],
    ctaLabel: "Start Hiring",
    ctaHref: EXTERNAL_URLS.recruiterSignUp,
    imageSrc: "/images/audience-recruiters.jpg",
    imageAlt: "Recruiter and candidate shaking hands during a modern office meeting",
  },
  {
    id: "colleges",
    number: "03",
    title: "Colleges",
    headline: "Equip your placement cell to prepare and place every batch.",
    description:
      "Give placement teams unified AI preparation, learning, and tracking tools so students step into campus drives with confidence.",
    benefits: [
      "Batch-wide access to AI interview, resume, and English prep tools",
      "Structured career roadmaps, courses, and certification tracks",
      "Clear alignment between student readiness and hiring opportunities",
      "Dedicated partnership workflow for institutional placement drives",
    ],
    ctaLabel: "Partner With Us",
    ctaHref: EXTERNAL_URLS.collegePartner,
    imageSrc: "/images/audience-colleges.jpg",
    imageAlt: "Graduating college students walking together down a brick campus walkway",
  },
];

export const DESIGN_FEATURES: DesignFeature[] = [
  {
    id: "ai-interviews",
    shortLabel: "AI Interviews",
    title: "AI Mock Interviews",
    audience: "Students & Placement Prep",
    description:
      "Practice behavioral and role-based interview prompts in a guided conversational flow and review instant AI feedback before real hiring rounds.",
    highlights: [
      "Realistic prompts spanning HR, behavioral, and technical topics",
      "Instant feedback to clarify structure and key talking points",
      "Repeat practice sessions anytime at your own pace",
    ],
    ctaLabel: "Try AI Interview",
    ctaHref: EXTERNAL_URLS.aiMockInterview,
    iconName: "MessageSquareCode",
  },
  {
    id: "ats-scoring",
    shortLabel: "ATS Scoring",
    title: "ATS Resume Scoring",
    audience: "Students — Free Check",
    description:
      "Evaluate how well your resume parses through Applicant Tracking Systems and highlight formatting or keyword gaps before submitting applications.",
    highlights: [
      "Clear compatibility score snapshot (illustrative UI below)",
      "Checks headings, layout clarity, and role alignment",
      "Pairs directly with the Codelemon Resume Builder",
    ],
    ctaLabel: "Check ATS Score",
    ctaHref: EXTERNAL_URLS.atsResumeScanner,
    iconName: "FileSearch",
  },
  {
    id: "resume-builder",
    shortLabel: "Resume Builder",
    title: "Resume Builder",
    audience: "Students & Job Seekers",
    description:
      "Create a structured, clean, ATS-optimized resume organized around projects, skills, education, and certifications.",
    highlights: [
      "Guided section-by-section resume editing flow",
      "Readable layout tailored for recruiters and ATS parsers",
      "Consistent formatting with quick readiness checks",
    ],
    ctaLabel: "Build Resume",
    ctaHref: EXTERNAL_URLS.resumeBuilder,
    iconName: "FileText",
  },
  {
    id: "english-tutor",
    shortLabel: "English Tutor",
    title: "AI English Tutor",
    audience: "Communication Practice",
    description:
      "Strengthen spoken English, self-introductions, and workplace communication through guided voice-ready practice prompts.",
    highlights: [
      "Practice common HR introductions and interview answers aloud",
      "Focused coaching for clarity, tone, and confidence",
      "Supportive environment for regular solo speaking reps",
    ],
    ctaLabel: "Try English Tutor",
    ctaHref: EXTERNAL_URLS.aiEnglishTutor,
    iconName: "Mic",
  },
  {
    id: "career-roadmap",
    shortLabel: "Career Roadmap",
    title: "AI Career Roadmap",
    audience: "Goal Planning",
    description:
      "Break your target role into structured stages—fundamentals, projects, resume prep, and mock interviews—so progress stays focused.",
    highlights: [
      "Step-by-step milestones matched to career direction",
      "Helps students prioritize what to learn next",
      "Connects learning effort directly with interview prep",
    ],
    ctaLabel: "Explore Roadmaps",
    ctaHref: EXTERNAL_URLS.aiCareerRoadmap,
    iconName: "Map",
  },
  {
    id: "ai-tutor",
    shortLabel: "AI Tutor",
    title: "AI Tutor",
    audience: "On-Demand Learning",
    description:
      "Ask questions about technical concepts, coursework, or interview topics and receive clear, structured explanations whenever needed.",
    highlights: [
      "Step-by-step answers tailored to learner questions",
      "Supports revision between lectures and labs",
      "Helps clarify tricky concepts before assessments",
    ],
    ctaLabel: "Open AI Tutor",
    ctaHref: EXTERNAL_URLS.aiTutor,
    iconName: "Bot",
  },
  {
    id: "summarizer",
    shortLabel: "Summarizer",
    title: "AI Summarizer",
    audience: "Faster Revision",
    description:
      "Condense lengthy study notes, articles, or reference material into crisp bullet points for quicker revision before exams and interviews.",
    highlights: [
      "Turns dense reading material into scannable takeaways",
      "Highlights key definitions and core ideas",
      "Ideal for fast pre-interview topic refreshers",
    ],
    ctaLabel: "Try Summarizer",
    ctaHref: EXTERNAL_URLS.aiSummarizer,
    iconName: "Sparkles",
  },
  {
    id: "courses",
    shortLabel: "Courses",
    title: "Structured Courses",
    audience: "Skill Building",
    description:
      "Follow mentor-led online tracks covering full-stack development, data analytics, and product skills designed around hiring expectations.",
    highlights: [
      "Practical project-oriented career learning tracks",
      "AI-assisted feedback integrated into skill progression",
      "Mapped to in-demand student and fresher roles",
    ],
    ctaLabel: "Browse Courses",
    ctaHref: EXTERNAL_URLS.programs,
    iconName: "BookOpen",
  },
  {
    id: "certifications",
    shortLabel: "Certifications",
    title: "Industry Certifications",
    audience: "Credential Prep",
    description:
      "Prepare for recruiter-recognized certification exams with structured study paths, hands-on practice, and mock test readiness.",
    highlights: [
      "Focused preparation tracks for AWS, Google Data Analytics, and PMP",
      "Practice exams and structured blueprint coverage",
      "Helps candidates showcase verified learning milestones",
    ],
    ctaLabel: "Explore Certifications",
    ctaHref: EXTERNAL_URLS.programs,
    iconName: "BadgeCheck",
  },
  {
    id: "job-portal",
    shortLabel: "Job Portal",
    title: "Job Portal",
    audience: "Students & Recruiters",
    description:
      "Connect prepared students with internships and full-time openings while giving recruiters a dedicated space to publish roles.",
    highlights: [
      "Unified board for internships and early-career full-time jobs",
      "Direct application flow on the existing Codelemon platform",
      "Recruiter posting tools to reach active talent pools",
    ],
    ctaLabel: "Open Job Portal",
    ctaHref: EXTERNAL_URLS.jobs,
    iconName: "Briefcase",
  },
];

export const HOW_IT_WORKS_BY_ROLE: Record<
  AudienceKey,
  { step: string; title: string; detail: string }[]
> = {
  students: [
    {
      step: "01",
      title: "Sign in or create an account",
      detail: "Head to the Codelemon platform to unlock the full AI career toolkit.",
    },
    {
      step: "02",
      title: "Score and refine your resume",
      detail: "Run an ATS check and structure your experience in the Resume Builder.",
    },
    {
      step: "03",
      title: "Practice & build skills",
      detail: "Rehearse mock interviews, spoken English, roadmaps, courses, and certifications.",
    },
    {
      step: "04",
      title: "Apply on the Job Portal",
      detail: "Browse verified live openings directly inside Codelemon when ready.",
    },
  ],
  recruiters: [
    {
      step: "01",
      title: "Register as a recruiter",
      detail: "Open your hiring workspace on the existing Codelemon platform.",
    },
    {
      step: "02",
      title: "Publish openings",
      detail: "Share internships and full-time roles with clear skill requirements.",
    },
    {
      step: "03",
      title: "Review prepared talent",
      detail: "Connect with candidates practicing interviews and maintaining ATS-ready resumes.",
    },
    {
      step: "04",
      title: "Move to hiring rounds",
      detail: "Shortlist promising applicants faster across cohorts.",
    },
  ],
  colleges: [
    {
      step: "01",
      title: "Connect your placement cell",
      detail: "Initiate a campus setup via the Codelemon platform.",
    },
    {
      step: "02",
      title: "Enable student batches",
      detail: "Provide unified access to AI interview, resume, and learning tools.",
    },
    {
      step: "03",
      title: "Support structured prep",
      detail: "Align cohorts around roadmaps, courses, and certification readiness.",
    },
    {
      step: "04",
      title: "Coordinate placements",
      detail: "Bridge prepared graduates with openings on the Job Portal.",
    },
  ],
};

/**
 * Programs & Certifications visible on the existing Codelemon homepage.
 * Confirm final links, syllabus, and timelines before launch.
 */
export const DESIGN_PROGRAMS: ProgramEntry[] = [
  {
    id: "fullstack",
    title: "Full-Stack Development Career Track",
    duration: "6 months",
    summary:
      "Build real projects, get AI-reviewed code feedback, and graduate interview-ready.",
    tag: "Beginner to Job-Ready",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "blue",
    type: "course",
  },
  {
    id: "aws",
    title: "AWS Certified Cloud Practitioner",
    duration: "6 weeks",
    summary:
      "Structured prep with practice exams to help you prepare with confidence.",
    tag: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "orange",
    type: "certification",
  },
  {
    id: "data-analytics",
    title: "Data Analytics Professional Program",
    duration: "4 months",
    summary:
      "Master SQL, Python & dashboards with hands-on capstone projects.",
    tag: "Beginner Friendly",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "purple",
    type: "course",
  },
  {
    id: "google-data",
    title: "Google Data Analytics Certificate",
    duration: "8 weeks",
    summary:
      "Hands-on labs and real datasets mapped to the certification blueprint.",
    tag: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "pink",
    type: "certification",
  },
  {
    id: "product-mgmt",
    title: "Product Management Accelerator",
    duration: "3 months",
    summary:
      "Learn roadmapping, stakeholder management & ship a real product case study.",
    tag: "Intermediate",
    ctaLabel: "Enroll Now",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "emerald",
    type: "course",
  },
  {
    id: "pmp",
    title: "PMP Exam Prep",
    duration: "10 weeks",
    summary:
      "Mock exams plus structured study guidance to close knowledge gaps.",
    tag: "Certification Prep",
    ctaLabel: "Start Prep",
    ctaHref: EXTERNAL_URLS.programs,
    tone: "indigo",
    type: "certification",
  },
];

/**
 * Honest placeholder slots (no fabricated company names, salaries, or job posts).
 * Replace with verified live listings or feed data from the existing platform.
 */
export const JOB_FEED_SLOTS: JobSlotPlaceholder[] = [
  {
    id: "slot-1",
    slotLabel: "Live Internship Slot",
    typeLabel: "Internship",
    note: "Connect live openings from the Codelemon Job Portal here",
    ctaHref: EXTERNAL_URLS.jobs,
  },
  {
    id: "slot-2",
    slotLabel: "Live Full-Time Role Slot",
    typeLabel: "Full-Time",
    note: "Connect verified recruiter listings with location & role details here",
    ctaHref: EXTERNAL_URLS.jobs,
  },
  {
    id: "slot-3",
    slotLabel: "Campus Placement Drive Slot",
    typeLabel: "Campus Drive",
    note: "Display upcoming partner drives once confirmed by your team",
    ctaHref: EXTERNAL_URLS.jobs,
  },
];

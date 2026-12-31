import { ArrowUpRight } from "lucide-react";
import { EXTERNAL_URLS } from "@/config/site";

export function RefHero() {
  return (
    <header className="cl-hero" id="top" data-ref="hero">
      <div className="cl-pin" data-ref="hero-pin">
        <span className="cl-hero-eyebrow">
          <span className="cl-nav-brand-dot" aria-hidden="true" />
          AI-powered career &amp; placement platform
        </span>

        <h1 className="cl-hero-h1" data-ref="head">
          <span className="cl-hero-line">
            <span>Get Hired.</span>
          </span>
          <span className="cl-hero-line">
            <span style={{ animationDelay: "0.13s" }}>Hire Smarter.</span>
          </span>
          <span className="cl-hero-line">
            <span style={{ animationDelay: "0.26s" }}>
              Place Every Batch
              <i className="cl-dot" data-ref="dot" aria-hidden="true" />
            </span>
          </span>
        </h1>

        <div className="cl-under" data-ref="under">
          <div className="cl-under-copy">
            <p>
              AI-powered tools for students to get interview-ready, recruiters
              to hire faster, and colleges to place every batch. All in one
              platform.
            </p>
            <div className="cl-hero-pills">
              <span>I&apos;m a:</span>
              <a href="#audience-students">Student</a>
              <a href="#audience-recruiters">Recruiter</a>
              <a href="#audience-colleges">College</a>
            </div>
          </div>

          <div className="cl-acts">
            <a
              className="cl-btn"
              href={EXTERNAL_URLS.startFree}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Free
            </a>
            <a
              className="cl-btn cl-btn-line"
              href={EXTERNAL_URLS.aiMockInterview}
              target="_blank"
              rel="noopener noreferrer"
            >
              Try AI Interview
            </a>
            <a
              className="cl-btn cl-btn-amber"
              href={EXTERNAL_URLS.atsResumeScanner}
              target="_blank"
              rel="noopener noreferrer"
            >
              Free ATS resume score check
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <span className="cl-scroll-cue" aria-hidden="true">
          Scroll to explore ↓
        </span>

        <div className="cl-flood" data-ref="flood" aria-hidden="true" />
      </div>
    </header>
  );
}

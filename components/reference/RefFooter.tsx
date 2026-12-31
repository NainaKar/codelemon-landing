import { ArrowUpRight } from "lucide-react";
import { EXTERNAL_URLS, SITE_META } from "@/config/site";
import { REF_FOOTER_COLUMNS } from "@/data/reference-content";

const WORDMARK_LETTERS = [..."CODELEMON"];

export function RefFooter() {
  return (
    <footer className="cl-footer" id="contact" data-ref="footer">
      <div className="cl-footer-cta-glow" data-gsap="footer-glow" aria-hidden="true" />

      <div className="cl-footer-cta">
        <h2 className="cl-h2">
          Stop Guessing. Start Getting{" "}
          <span style={{ color: "var(--cl-amber)" }}>Hired.</span>
        </h2>
        <p className="cl-footer-lead">
          Explore AI mock interviews, ATS resume scoring, structured career
          programs, and live job openings on the Codelemon platform.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <a
            className="cl-btn cl-btn-purple"
            href={EXTERNAL_URLS.startFree}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Free Now
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            className="cl-btn cl-btn-amber"
            href={EXTERNAL_URLS.atsResumeScanner}
            target="_blank"
            rel="noopener noreferrer"
          >
            Free ATS Check
          </a>
        </div>
      </div>

      <div className="cl-footer-grid">
        <div>
          <a href="#top" className="cl-nav-brand" style={{ color: "#ffffff" }}>
            <span className="cl-nav-brand-dot" aria-hidden="true" />
            CODELEMON
          </a>
          <p className="cl-footer-brand-desc">
            Empowering students, recruiters, and college placement cells with
            AI-driven interview practice and career guidance.
          </p>
        </div>

        {REF_FOOTER_COLUMNS.map((col) => (
          <div key={col.heading} className="cl-footer-col">
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((link) => {
                const isExternal = "external" in link && link.external;
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="cl-footer-legal">
        <span>
          © {SITE_META.copyrightYear} {SITE_META.name}. All rights reserved.
        </span>
        <a
          href={EXTERNAL_URLS.contact}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get in touch →
        </a>
      </div>

      <div className="cl-big" aria-label="CODELEMON">
        {WORDMARK_LETTERS.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            aria-hidden="true"
            style={{ transitionDelay: `${idx * 0.05}s` }}
          >
            {char}
          </span>
        ))}
      </div>
    </footer>
  );
}

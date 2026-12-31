import { ArrowUpRight } from "lucide-react";
import {
  REF_EXTRA_CAPABILITIES,
  REF_JOURNEY_STEPS,
} from "@/data/reference-content";

export function RefJourneySection() {
  return (
    <section
      className="cl-journey"
      id="how-it-works"
      data-gsap="journey"
      aria-labelledby="cl-journey-heading"
    >
      <div className="cl-wrap">
        <div className="cl-journey-head" data-gsap="reveal">
          <div>
            <p className="cl-section-kicker">How CodeLemon Works</p>
            <h2 id="cl-journey-heading" className="cl-h2">
              From First Check
              <br />
              to Final Offer.
            </h2>
          </div>
          <p className="cl-journey-sub">
            One guided workflow connecting resume readiness, live AI practice,
            structured learning, and direct applications across every batch.
          </p>
        </div>

        <div className="cl-steps-wrap">
          <div className="cl-steps-line-bg" aria-hidden="true">
            <div className="cl-steps-line-fill" data-gsap="line-fill" />
          </div>

          <div className="cl-steps-grid">
            {REF_JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="cl-step-card" data-gsap="step">
                <span className="cl-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="cl-caps-grid" data-gsap="caps">
          {REF_EXTRA_CAPABILITIES.map((cap) => (
            <a
              key={cap.id}
              href={cap.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cl-cap-card"
              data-gsap="cap-card"
            >
              <div>
                <span
                  className="cl-cap-tag"
                  style={{ borderLeft: `3px solid ${cap.accent}` }}
                >
                  {cap.tag}
                </span>
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
              </div>
              <span className="cl-cap-link">
                Open tool
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

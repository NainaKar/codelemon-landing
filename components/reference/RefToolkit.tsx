import { ArrowUpRight } from "lucide-react";
import { REF_TOOLKIT_CARDS } from "@/data/reference-content";

export function RefToolkit() {
  return (
    <section className="cl-tools" id="tools" data-ref="tools" aria-label="Career toolkit">
      <div className="cl-pin">
        <div className="cl-tools-top">
          <span>Your complete career toolkit</span>
          <span className="cl-tools-counter" data-ref="count" aria-live="polite">
            1 / {REF_TOOLKIT_CARDS.length}
          </span>
        </div>

        <div className="cl-ghost" aria-hidden="true">
          Practise.
          <br />
          Apply. Grow.
        </div>

        {REF_TOOLKIT_CARDS.map((card) => {
          const isDarkText = card.fg !== "#ffffff";
          return (
            <article
              key={card.id}
              className="cl-card"
              data-ref="card"
              style={{ background: card.bg, color: card.fg }}
            >
              <h3>{card.title}</h3>
              <div className="cl-card-footer">
                <p>{card.description}</p>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cl-card-link${isDarkText ? " is-dark" : ""}`}
                >
                  {card.ctaLabel}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}

        <div className="cl-light" data-ref="light" aria-hidden="true" />
      </div>
    </section>
  );
}

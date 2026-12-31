import Image from "next/image";
import type { CSSProperties } from "react";
import { REF_AUDIENCE_PANELS } from "@/data/reference-content";

export function RefAudiencePanels() {
  return (
    <section className="cl-aud" aria-label="Built for students, recruiters, and colleges">
      {REF_AUDIENCE_PANELS.map((panel, index) => (
        <article
          key={panel.id}
          id={`audience-${panel.id}`}
          className="cl-panel"
          data-ref="panel"
          style={
            {
              "--cl-c": panel.bg,
              "--cl-f": panel.fg,
            } as CSSProperties
          }
        >
          <div className="cl-panel-inner">
            <div>
              <p className="cl-panel-kicker">
                0{index + 1} / 03 — For {panel.label}
              </p>
              <h3>
                <span>{panel.label}</span>
              </h3>
              <p>{panel.description}</p>
              <ul>
                {panel.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a
                className="cl-btn"
                href={panel.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {panel.ctaLabel}
              </a>
            </div>

            <div className="cl-shot" data-ref="shot">
              <Image
                src={panel.imageSrc}
                alt={panel.imageAlt}
                width={900}
                height={700}
                sizes="(max-width: 820px) 92vw, 44vw"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

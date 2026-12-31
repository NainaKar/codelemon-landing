import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { REF_PROGRAMS } from "@/data/reference-content";

export function RefPrograms() {
  return (
    <>
      <section className="cl-band" id="programs" data-ref="band" aria-labelledby="cl-band-heading">
        <h2 id="cl-band-heading" className="cl-h2">
          Get Certified.
          <br />
          Get Hired.
        </h2>
        <p>
          Mentor-led career programs and industry certifications, mapped to the
          skills recruiters hire for.
        </p>
      </section>

      <div className="cl-wrap">
        <section className="cl-tiles" aria-label="Programs and certifications">
          {REF_PROGRAMS.map((program, i) => (
            <a
              key={program.id}
              href={program.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="cl-tile"
              data-ref="tile"
            >
              <div
                className="cl-tile-inner"
                style={
                  {
                    "--cl-c": program.bg,
                    "--cl-f": program.fg,
                    transitionDelay: `${(i % 3) * 0.12}s`,
                  } as CSSProperties
                }
              >
                <div className="cl-tile-meta">
                  <span>{program.duration}</span>
                  <span>{program.badge}</span>
                </div>

                <div>
                  <h3>{program.title}</h3>
                  <p>{program.summary}</p>
                </div>

                <span className="cl-tile-cta">
                  {program.ctaLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </section>
      </div>
    </>
  );
}

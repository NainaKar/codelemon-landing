import Image from "next/image";
import { REF_MARQUEE_ITEMS } from "@/data/reference-content";

type StatementToken =
  | { type: "word"; text: string }
  | { type: "cap"; src: string; alt: string };

const STATEMENT_TOKENS: StatementToken[] = [
  { type: "word", text: "One" },
  { type: "word", text: "platform" },
  { type: "word", text: "for" },
  { type: "word", text: "students" },
  { type: "cap", src: "/images/audience-students.jpg", alt: "" },
  { type: "word", text: "to" },
  { type: "word", text: "get" },
  { type: "word", text: "interview-ready," },
  { type: "word", text: "recruiters" },
  { type: "cap", src: "/images/audience-recruiters.jpg", alt: "" },
  { type: "word", text: "to" },
  { type: "word", text: "hire" },
  { type: "word", text: "faster," },
  { type: "word", text: "and" },
  { type: "word", text: "colleges" },
  { type: "cap", src: "/images/audience-colleges.jpg", alt: "" },
  { type: "word", text: "to" },
  { type: "word", text: "place" },
  { type: "word", text: "every" },
  { type: "word", text: "batch." },
];

export function RefAudienceStatement() {
  return (
    <section className="cl-say" aria-labelledby="cl-say-heading">
      <h2 id="cl-say-heading" className="cl-say-eyebrow">
        Who is CodeLemon for?
      </h2>

      <h3 className="cl-say-words" data-ref="words">
        {STATEMENT_TOKENS.map((token, idx) =>
          token.type === "word" ? (
            <span key={`w-${idx}`}>
              <span className="cl-w" data-ref="w">
                {token.text}
              </span>{" "}
            </span>
          ) : (
            <span key={`c-${idx}`}>
              <i className="cl-cap cl-w" data-ref="w" aria-hidden="true">
                <Image
                  src={token.src}
                  alt={token.alt}
                  width={180}
                  height={90}
                />
              </i>{" "}
            </span>
          )
        )}
      </h3>

      <div className="cl-strip" aria-hidden="true">
        <div className="cl-strip-track">
          {[...REF_MARQUEE_ITEMS, ...REF_MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

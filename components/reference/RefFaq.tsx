"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { REF_FAQS } from "@/data/reference-content";

export function RefFaq() {
  const [openId, setOpenId] = useState<string | null>(REF_FAQS[0].id);

  return (
    <div className="cl-wrap">
      <section className="cl-faq" id="faq" aria-labelledby="cl-faq-heading">
        <p className="cl-section-kicker">FAQ</p>
        <h2 id="cl-faq-heading" className="cl-h2" style={{ marginBottom: 40 }}>
          Quick Answers
        </h2>

        <div>
          {REF_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div
                key={item.id}
                className="cl-faq-item"
                data-open={isOpen}
              >
                <button
                  type="button"
                  className="cl-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <Plus size={22} className="cl-faq-icon" aria-hidden="true" />
                </button>
                {isOpen && (
                  <div id={panelId} className="cl-faq-body">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

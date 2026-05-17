"use client";

import { useState } from "react";
import type { FAQConfig, Locale } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { SectionIntro } from "@/components/ui/SectionIntro";

type FAQAccordionProps = {
  faq: FAQConfig;
  language: Locale;
};

export function FAQAccordion({ faq, language }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={faq.intro} />
        <div className="mt-8 space-y-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;

            return (
              <article key={item.title} className="soft-card overflow-hidden rounded-card transition motion-safe:hover:-translate-y-0.5">
                <button
                  type="button"
                  className="focus-ring flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setOpenIndex(isOpen ? -1 : index);
                    if (!isOpen) {
                      trackEvent("faq_open", { section: "faq", faq_id: `faq-${index + 1}`, faq_title: item.title, language });
                    }
                  }}
                >
                  <span className="min-w-0 text-base font-semibold leading-6 text-graphite">{item.title}</span>
                  <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white text-xl text-accent-deep">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <p id={panelId} className="border-t border-accent/10 p-4 pt-4 text-sm leading-7 text-muted sm:p-5 sm:pt-4">
                    {item.body}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

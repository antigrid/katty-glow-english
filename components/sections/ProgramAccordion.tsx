"use client";

import { useState } from "react";
import type { LandingContent, Locale } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { SectionIntro } from "@/components/ui/SectionIntro";

type ProgramAccordionProps = {
  program: LandingContent["program"];
  language: Locale;
};

export function ProgramAccordion({ program, language }: ProgramAccordionProps) {
  const [openId, setOpenId] = useState(program.items[0]?.id);

  return (
    <section id="program" className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={program.intro} />
        <div className="mt-8 space-y-3">
          {program.items.map((module) => {
            const isOpen = openId === module.id;
            const panelId = `program-panel-${module.id}`;

            return (
              <article key={module.id} className="soft-card overflow-hidden rounded-card transition motion-safe:hover:-translate-y-0.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="focus-ring flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  onClick={() => {
                    const nextId = isOpen ? "" : module.id;
                    setOpenId(nextId);
                    if (!isOpen) {
                      trackEvent("program_module_open", {
                        section: "program",
                        module_id: module.id,
                        module_title: module.title,
                        language
                      });
                    }
                  }}
                >
                  <span className="flex min-w-0 items-start gap-3 sm:gap-4">
                    <span className="touch-target inline-flex flex-none items-center rounded-full bg-accent-soft px-3 py-1 text-sm font-bold text-accent-deep">
                      {module.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-graphite">{module.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-muted">{module.shortResult}</span>
                    </span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white text-xl text-accent-deep">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <div id={panelId} className="grid gap-4 border-t border-accent/10 p-4 pt-4 text-sm leading-6 text-muted md:grid-cols-3 md:p-5">
                    <DetailList title={program.detailLabels.studies} items={module.studies} />
                    <DetailList title={program.detailLabels.practices} items={module.practices} />
                    <DetailList title={program.detailLabels.materials} items={module.materials} />
                    <p className="rounded-2xl bg-accent-soft p-4 font-semibold leading-6 text-accent-deep md:col-span-3">{module.result}</p>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-graphite">{title}</h4>
      <ul className="mt-2 space-y-1">
        {items.map((item) => (
          <li key={item} className="break-words">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

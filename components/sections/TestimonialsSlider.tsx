"use client";

import { useState } from "react";
import type { TestimonialsConfig } from "@/content";
import { SectionIntro } from "@/components/ui/SectionIntro";

type TestimonialsSliderProps = {
  testimonials: TestimonialsConfig;
};

export function TestimonialsSlider({ testimonials }: TestimonialsSliderProps) {
  const [index, setIndex] = useState(0);
  const item = testimonials.items[index];

  function move(direction: -1 | 1) {
    setIndex((current) => (current + direction + testimonials.items.length) % testimonials.items.length);
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={testimonials.intro} align="center" />
        <div className="soft-card mx-auto mt-8 max-w-3xl rounded-[2rem] p-5 sm:p-8">
          <div aria-live="polite" className="min-h-[15rem] sm:min-h-[13rem]">
            <p className="text-sm font-semibold leading-snug text-accent-deep">{item.context}</p>
            <blockquote className="mt-4 text-xl font-semibold leading-snug text-graphite sm:text-3xl">“{item.quote}”</blockquote>
            <p className="mt-5 text-sm font-semibold text-muted">{item.name}</p>
          </div>
          <div className="mt-8 flex items-center justify-between">
            <div className="text-sm font-semibold text-muted">
              {index + 1} / {testimonials.items.length}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={testimonials.controls.previous}
                onClick={() => move(-1)}
                className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white text-xl text-graphite shadow-card"
              >
                ←
              </button>
              <button
                type="button"
                aria-label={testimonials.controls.next}
                onClick={() => move(1)}
                className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-accent text-xl text-white shadow-glow"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

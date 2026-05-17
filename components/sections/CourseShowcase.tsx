"use client";

import Image from "next/image";
import type { CourseShowcaseConfig, Locale } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { SectionIntro } from "@/components/ui/SectionIntro";

type CourseShowcaseProps = {
  showcase: CourseShowcaseConfig;
  language: Locale;
};

export function CourseShowcase({ showcase, language }: CourseShowcaseProps) {
  return (
    <section className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={showcase.intro} align="center" />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <button
            type="button"
            onClick={() => trackEvent("video_play_click", { section: "course_showcase", language })}
            className="focus-ring soft-card group min-h-[20rem] overflow-hidden rounded-[2rem] p-3 text-left sm:p-4"
          >
            <div className="flex h-full min-h-[18rem] flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-accent-soft via-white to-blush p-5 sm:min-h-[20rem] sm:p-6">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-xl font-bold text-white transition group-hover:scale-105">
                ▶
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">{showcase.video.placeholderLabel}</p>
                <h3 className="mt-3 text-2xl font-semibold text-graphite sm:text-3xl">{showcase.video.title}</h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-muted">{showcase.video.body}</p>
                <p className="mt-5 text-sm font-semibold text-accent-deep">{showcase.video.ctaLabel}</p>
              </div>
            </div>
          </button>
          <div className="grid gap-4">
            {showcase.materials.map((item) => (
              <article key={item.title} className="soft-card grid grid-cols-[4.5rem_1fr] gap-4 rounded-card p-4 transition motion-safe:hover:-translate-y-0.5 sm:grid-cols-[5rem_1fr]">
                <Image
                  src={item.media.src}
                  alt={item.media.alt}
                  width={160}
                  height={160}
                  sizes="(min-width: 640px) 80px, 72px"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-graphite">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

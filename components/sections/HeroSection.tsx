"use client";

import Image from "next/image";
import type { HeroConfig, Locale } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { ButtonLink } from "@/components/ui/ButtonLink";

type HeroSectionProps = {
  hero: HeroConfig;
  language: Locale;
};

export function HeroSection({ hero, language }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_50%_20%,rgba(184,108,242,0.22),transparent_34rem)]" />
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-4 inline-flex max-w-full rounded-full border border-accent/15 bg-white/70 px-4 py-2 text-sm font-semibold leading-snug text-accent-deep shadow-card">
            {hero.eyebrow}
          </p>
          <h1 className="max-w-[calc(100vw-1.5rem)] break-words text-[2rem] font-semibold leading-[1.08] text-graphite [overflow-wrap:anywhere] sm:max-w-4xl sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-[calc(100vw-1.5rem)] break-words text-base leading-7 text-muted sm:max-w-2xl sm:text-lg sm:leading-8">
            {hero.subtitle}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={hero.primaryCta.href}
              className="w-full sm:w-auto"
              onClick={() => hero.primaryCta.eventName && trackEvent(hero.primaryCta.eventName, { section: "hero", language })}
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondaryCta.href}
              variant="secondary"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto"
              onClick={() => hero.secondaryCta.eventName && trackEvent(hero.secondaryCta.eventName, { section: "hero", language })}
            >
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
          <a
            href={hero.telegramCta.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => hero.telegramCta.eventName && trackEvent(hero.telegramCta.eventName, { section: "hero", language })}
            className="focus-ring mt-5 inline-flex rounded-full px-1 py-2 text-sm font-semibold text-accent-deep underline-offset-4 hover:underline"
          >
            {hero.telegramCta.label}
          </a>
          <div className="mt-8 flex flex-wrap gap-2">
            {hero.stats.map((item) => (
              <span key={item} className="rounded-full bg-white/75 px-4 py-2 text-sm font-medium leading-snug text-graphite shadow-card">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[28rem] lg:max-w-none">
          <div className="soft-card relative overflow-hidden rounded-[2rem] p-3">
            <Image
              src={hero.media.src}
              alt={hero.media.alt}
              width={760}
              height={860}
              priority
              sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, calc(100vw - 3rem)"
              className="aspect-[4/5] w-full rounded-[1.45rem] object-cover"
            />
          </div>
          <div className="soft-card absolute bottom-4 left-4 right-4 rounded-card p-4">
            {hero.brandPhrase.map((line) => (
              <p key={line} className="text-sm font-semibold leading-5 text-graphite">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

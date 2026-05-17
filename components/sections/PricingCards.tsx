"use client";

import type { Locale, PricingConfig, PricingPlan, TariffId } from "@/content";
import { cn } from "@/lib/classnames";
import { trackEvent } from "@/lib/analytics";
import { SectionIntro } from "@/components/ui/SectionIntro";

type PricingCardsProps = {
  pricing: PricingConfig;
  selectedTariff: TariffId;
  onSelect: (plan: PricingPlan) => void;
  language: Locale;
};

export function PricingCards({ pricing, selectedTariff, onSelect, language }: PricingCardsProps) {
  return (
    <section id="pricing" className="py-14 sm:py-20">
      <div className="section-shell">
        <SectionIntro intro={pricing.intro} align="center" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pricing.plans.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "soft-card flex rounded-card p-5 transition motion-safe:hover:-translate-y-1",
                plan.featured && "border-accent/35 bg-gradient-to-br from-white via-accent-soft/70 to-white shadow-glow"
              )}
            >
              <div className="flex w-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold leading-snug text-accent-deep">{plan.label}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-graphite">{plan.name}</h3>
                  </div>
                  {selectedTariff === plan.id ? <span className="mt-1 h-3 w-3 flex-none rounded-full bg-accent" aria-hidden="true" /> : null}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">{plan.positioning}</p>
                <div className="mt-5 border-y border-accent/10 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{pricing.earlyBirdLabel}</p>
                  <p className="mt-2 text-4xl font-semibold text-graphite">{plan.price}</p>
                  <p className="mt-2 text-xs leading-5 text-muted">{plan.note}</p>
                </div>
                <ul className="mt-5 space-y-2 text-sm leading-6 text-graphite">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {plan.excludes?.length ? (
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                    {plan.excludes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-2 w-2 flex-none rounded-full bg-muted/40" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    aria-pressed={selectedTariff === plan.id}
                    className={cn(
                      "focus-ring inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold leading-snug transition",
                      plan.featured ? "bg-accent text-white hover:bg-accent-deep" : "bg-white text-graphite ring-1 ring-accent/15 hover:bg-accent-soft"
                    )}
                    onClick={() => {
                      trackEvent(plan.formType === "elite" ? "elite_application_click" : "pricing_cta_click", {
                        section: "pricing",
                        tariff: plan.id,
                        form_type: plan.formType,
                        language
                      });
                      onSelect(plan);
                    }}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

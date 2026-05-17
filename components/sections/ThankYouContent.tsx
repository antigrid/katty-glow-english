"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { FormType, Locale, TariffId, ThankYouConfig } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { ButtonLink } from "@/components/ui/ButtonLink";

type ThankYouContentProps = {
  content: ThankYouConfig;
  locale?: Locale;
};

const tariffIds: TariffId[] = ["self-grow", "neuro-boost", "elite-grow"];
const formTypes: FormType[] = ["standard", "elite"];

function parseTariff(value: string | null): TariffId | undefined {
  return tariffIds.find((tariff) => tariff === value);
}

function parseFormType(value: string | null): FormType | undefined {
  return formTypes.find((formType) => formType === value);
}

export function ThankYouContent({ content, locale = "ua" }: ThankYouContentProps) {
  const searchParams = useSearchParams();
  const hasTrackedPageView = useRef(false);
  const tariff = parseTariff(searchParams.get("tariff"));
  const formType = parseFormType(searchParams.get("form")) || (tariff === "elite-grow" ? "elite" : "standard");
  const variant = formType === "elite" ? content.elite : content.generic;

  useEffect(() => {
    if (hasTrackedPageView.current) {
      return;
    }

    hasTrackedPageView.current = true;
    trackEvent("thank_you_page_view", {
      form_type: formType,
      tariff: tariff || "",
      language: locale
    });
  }, [formType, locale, tariff]);

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <section className="soft-card max-w-2xl rounded-[2rem] p-6 text-center sm:p-10">
        <p className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-2xl font-semibold text-accent-deep">✓</p>
        <h1 className="text-4xl font-semibold leading-tight text-graphite">{variant.headline}</h1>
        <p className="mt-5 text-base leading-7 text-muted">{variant.body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {content.ctas.map((cta, index) => (
            <ButtonLink
              key={cta.label}
              href={cta.href}
              variant={index === 0 ? "primary" : "secondary"}
              target={cta.kind === "external" ? "_blank" : undefined}
              rel={cta.kind === "external" ? "noreferrer" : undefined}
              onClick={() =>
                cta.eventName &&
                trackEvent(cta.eventName, {
                  section: "thank_you",
                  form_type: formType,
                  tariff: tariff || "",
                  language: locale
                })
              }
            >
              {cta.label}
            </ButtonLink>
          ))}
        </div>
      </section>
    </main>
  );
}

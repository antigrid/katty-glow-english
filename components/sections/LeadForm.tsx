"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { LeadFormConfig, Locale, PricingPlan, TariffId } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/classnames";
import { validateLeadClientInput } from "@/lib/lead-validation";
import { captureUtmsFromLocation, getStoredUtms } from "@/lib/utm";
import { SectionIntro } from "@/components/ui/SectionIntro";
import type { LeadApiResponse } from "@/types/leads";

type LeadFormProps = {
  config: LeadFormConfig;
  plans: PricingPlan[];
  selectedTariff: TariffId;
  onTariffChange: (plan: PricingPlan) => void;
  language: Locale;
};

type FormState = {
  name: string;
  contact: string;
  comment: string;
  currentLevel: string;
  whyElite: string;
  weeklyAvailability: string;
  website: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  comment: "",
  currentLevel: "",
  whyElite: "",
  weeklyAvailability: "",
  website: ""
};

export function LeadForm({ config, plans, selectedTariff, onTariffChange, language }: LeadFormProps) {
  const router = useRouter();
  const [state, setState] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const formStartedAt = useRef(new Date().toISOString());
  const didRedirect = useRef(false);

  const selectedPlan = useMemo(
    () => plans.find((plan) => plan.id === selectedTariff) || plans[0],
    [plans, selectedTariff]
  );
  const isElite = selectedPlan.formType === "elite";

  useEffect(() => {
    captureUtmsFromLocation();
  }, []);

  function updateField(name: keyof FormState, value: string) {
    setState((current) => ({ ...current, [name]: value }));
  }

  function validateClient() {
    const validationErrors = validateLeadClientInput({
      name: state.name,
      contact: state.contact,
      tariff: selectedPlan.id,
      form_type: selectedPlan.formType,
      current_level: state.currentLevel,
      weekly_availability: state.weeklyAvailability,
      why_elite: state.whyElite
    });

    if (validationErrors.includes("contact")) {
      return config.errors.contact;
    }

    if (validationErrors.length > 0) {
      return config.errors.required;
    }

    return "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting || isRedirecting || didRedirect.current) {
      return;
    }

    const clientError = validateClient();

    if (clientError) {
      setError(clientError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getStoredUtms(),
          name: state.name,
          contact: state.contact,
          comment: state.comment,
          current_level: state.currentLevel,
          weekly_availability: state.weeklyAvailability,
          why_elite: state.whyElite,
          website: state.website,
          form_started_at: formStartedAt.current,
          tariff: selectedPlan.id,
          form_type: selectedPlan.formType,
          landing_language: language,
          page_url: window.location.href
        })
      });

      const result = (await response.json().catch(() => ({ ok: false }))) as LeadApiResponse;

      if (!response.ok || !result.ok || !result.redirectTo) {
        throw new Error(result.errors?.[0] || result.message || "Lead submission failed");
      }

      trackEvent("lead_form_submit", {
        section: "lead_form",
        tariff: selectedPlan.id,
        form_type: selectedPlan.formType,
        language
      });
      didRedirect.current = true;
      setIsRedirecting(true);
      router.push(result.redirectTo);
    } catch {
      setError(config.errors.submit);
    } finally {
      if (!didRedirect.current) {
        setIsSubmitting(false);
      }
    }
  }

  return (
    <section id="lead-form" className="py-14 sm:py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionIntro intro={config.intro} />
          <div className="mt-6 rounded-card bg-accent-soft p-5 text-sm font-semibold leading-6 text-accent-deep">
            {isElite ? config.eliteTitle : config.standardTitle}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="soft-card rounded-[2rem] p-5 sm:p-7" noValidate>
          <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
            <label>
              Website
              <input
                type="text"
                name="website"
                value={state.website}
                onChange={(event) => updateField("website", event.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={config.fields.name}>
              <input
                value={state.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder={config.placeholders.name}
                autoComplete="name"
                className="field-input"
                required
              />
            </Field>
            <Field label={config.fields.contact}>
              <input
                value={state.contact}
                onChange={(event) => updateField("contact", event.target.value)}
                placeholder={config.placeholders.contact}
                autoComplete="tel"
                className="field-input"
                required
              />
            </Field>
          </div>
          <div className="mt-4">
            <Field label={config.fields.tariff}>
              <select
                value={selectedPlan.id}
                onChange={(event) => {
                  const nextPlan = plans.find((plan) => plan.id === event.target.value);
                  if (nextPlan) onTariffChange(nextPlan);
                }}
                className="field-input"
              >
                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          {isElite ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label={config.fields.currentLevel}>
                <select
                  value={state.currentLevel}
                  onChange={(event) => updateField("currentLevel", event.target.value)}
                  className="field-input"
                  required
                >
                  <option value="" />
                  {config.options.levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={config.fields.weeklyAvailability}>
                <select
                  value={state.weeklyAvailability}
                  onChange={(event) => updateField("weeklyAvailability", event.target.value)}
                  className="field-input"
                  required
                >
                  <option value="" />
                  {config.options.availability.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label={config.fields.whyElite}>
                  <textarea
                    value={state.whyElite}
                    onChange={(event) => updateField("whyElite", event.target.value)}
                    placeholder={config.placeholders.whyElite}
                    className="field-input min-h-28 resize-y"
                    required
                  />
                </Field>
              </div>
            </div>
          ) : null}
          <div className="mt-4">
            <Field label={config.fields.comment}>
              <textarea
                value={state.comment}
                onChange={(event) => updateField("comment", event.target.value)}
                placeholder={config.placeholders.comment}
                className="field-input min-h-28 resize-y"
              />
            </Field>
          </div>
          {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}
          {isRedirecting ? <p className="mt-4 text-sm font-semibold text-accent-deep">{config.successRedirectLabel}</p> : null}
          <p className="mt-5 text-xs leading-5 text-muted">{config.consentText}</p>
          <button
            type="submit"
            disabled={isSubmitting || isRedirecting}
            className={cn(
              "focus-ring mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-65"
            )}
          >
            {isSubmitting ? config.submittingLabel : config.submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-graphite">
      <span>{label}</span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

import type { FormType, Locale, TariffId } from "@/content";
import type { UtmFields } from "@/lib/utm";

export type LeadPayload = UtmFields & {
  name: string;
  contact: string;
  tariff: TariffId;
  form_type: FormType;
  current_level?: string;
  weekly_availability?: string;
  why_elite?: string;
  comment?: string;
  landing_language: Locale;
  page_url: string;
  website?: string;
  form_started_at?: string;
};

export type NormalizedLead = Omit<LeadPayload, "website" | "form_started_at"> & {
  created_at: string;
  status: "new";
  manager_comment: string;
};

export type LeadApiResponse = {
  ok: boolean;
  redirectTo?: string;
  errors?: string[];
  message?: string;
};

export type LeadValidationResult =
  | { ok: true; lead: NormalizedLead }
  | { ok: false; errors: string[] };

import type { LeadPayload, LeadValidationResult, NormalizedLead } from "@/types/leads";

const tariffIds = ["self-grow", "neuro-boost", "elite-grow"] as const;
const formTypes = ["standard", "elite"] as const;
const landingLanguages = ["ua", "en"] as const;
const standardTariffs = ["self-grow", "neuro-boost"] as const;
const utmFields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const MAX_URL_LENGTH = 2048;
const MAX_OPTION_LENGTH = 80;
const MIN_FORM_SECONDS = 2;
const MAX_FORM_DAYS = 2;

function clean(value: unknown) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, "").trim() : "";
}

function cleanLimited(value: unknown, maxLength: number) {
  return clean(value).replace(/\s+/g, " ").slice(0, maxLength);
}

function isAllowedValue<T extends readonly string[]>(value: string, allowed: T): value is T[number] {
  return allowed.includes(value as T[number]);
}

function isPlausibleContact(value: string) {
  const contact = value.trim();
  const telegramUsername = /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/;
  const telegramUrl = /^https?:\/\/(t\.me|telegram\.me)\/[A-Za-z][A-Za-z0-9_]{4,31}\/?$/i;
  const phoneLike = /^[+\d][\d\s().-]{8,24}$/;
  const digits = contact.replace(/\D/g, "");

  return telegramUsername.test(contact) || telegramUrl.test(contact) || (phoneLike.test(contact) && digits.length >= 9 && digits.length <= 15);
}

function hasValidPageUrl(value: string) {
  if (!value || value.length > MAX_URL_LENGTH) return false;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function hasTooManyLinks(...values: string[]) {
  const linkMatches = values.join(" ").match(/https?:\/\/|www\.|t\.me\//gi);
  return (linkMatches?.length || 0) > 2;
}

function hasSuspiciousRepetition(value: string) {
  return /(.)\1{12,}/i.test(value);
}

function getTimingError(startedAt: string, now: Date) {
  if (!startedAt) return "";

  const startedAtMs = Date.parse(startedAt);
  if (!Number.isFinite(startedAtMs)) return "form_started_at is invalid";

  const elapsedMs = now.getTime() - startedAtMs;
  if (elapsedMs < MIN_FORM_SECONDS * 1000) return "Spam check failed";
  if (elapsedMs > MAX_FORM_DAYS * 24 * 60 * 60 * 1000) return "form_started_at is too old";

  return "";
}

export function validateLeadClientInput(input: {
  name: string;
  contact: string;
  tariff: string;
  form_type: string;
  current_level?: string;
  weekly_availability?: string;
  why_elite?: string;
}) {
  const errors: string[] = [];
  const name = cleanLimited(input.name, 120);
  const contact = cleanLimited(input.contact, 120);
  const tariff = clean(input.tariff);
  const formType = clean(input.form_type);

  if (!name || name.length < 2) errors.push("name");
  if (!contact || !isPlausibleContact(contact)) errors.push("contact");
  if (!isAllowedValue(tariff, tariffIds)) errors.push("tariff");
  if (!isAllowedValue(formType, formTypes)) errors.push("form_type");
  if ((formType === "elite" || tariff === "elite-grow") && (!clean(input.current_level) || !clean(input.weekly_availability) || clean(input.why_elite).length < 10)) {
    errors.push("elite_fields");
  }

  return errors;
}

export function validateLeadPayload(payload: unknown): LeadValidationResult {
  if (!payload || typeof payload !== "object") {
    return { ok: false, errors: ["Invalid payload"] };
  }

  const input = payload as Partial<LeadPayload>;
  const errors: string[] = [];
  const now = new Date();
  const name = cleanLimited(input.name, 80);
  const contact = cleanLimited(input.contact, 80);
  const tariff = clean(input.tariff);
  const formType = clean(input.form_type);
  const landingLanguage = clean(input.landing_language);
  const pageUrl = cleanLimited(input.page_url, MAX_URL_LENGTH);
  const website = clean(input.website);
  const currentLevel = cleanLimited(input.current_level, MAX_OPTION_LENGTH);
  const weeklyAvailability = cleanLimited(input.weekly_availability, MAX_OPTION_LENGTH);
  const whyElite = cleanLimited(input.why_elite, 1000);
  const comment = cleanLimited(input.comment, 1000);
  const timingError = getTimingError(clean(input.form_started_at), now);

  if (website) {
    return { ok: false, errors: ["Spam check failed"] };
  }

  if (timingError) errors.push(timingError);
  if (!name || name.length < 2) errors.push("name is required");
  if (name.length > 80 || hasSuspiciousRepetition(name)) errors.push("name is invalid");
  if (!contact || !isPlausibleContact(contact)) errors.push("contact is invalid");
  if (!isAllowedValue(tariff, tariffIds)) errors.push("tariff is invalid");
  if (!isAllowedValue(formType, formTypes)) errors.push("form_type is invalid");
  if (!isAllowedValue(landingLanguage, landingLanguages)) errors.push("landing_language is invalid");
  if (!hasValidPageUrl(pageUrl)) errors.push("page_url is invalid");
  if (hasTooManyLinks(comment, whyElite)) errors.push("message contains too many links");
  if (hasSuspiciousRepetition(comment) || hasSuspiciousRepetition(whyElite)) errors.push("message looks invalid");

  if (isAllowedValue(tariff, standardTariffs) && formType === "elite") {
    errors.push("form_type does not match tariff");
  }

  if (tariff === "elite-grow" && formType !== "elite") {
    errors.push("elite-grow requires elite form_type");
  }

  if (formType === "elite" || tariff === "elite-grow") {
    if (!currentLevel) errors.push("current_level is required for elite form");
    if (!whyElite || whyElite.length < 10) errors.push("why_elite is required for elite form");
    if (!weeklyAvailability) errors.push("weekly_availability is required for elite form");
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const cleanUtms = Object.fromEntries(utmFields.map((field) => [field, cleanLimited(input[field], 200)])) as Pick<
    NormalizedLead,
    (typeof utmFields)[number]
  >;

  const lead: NormalizedLead = {
    name,
    contact,
    tariff: tariff as NormalizedLead["tariff"],
    form_type: formType as NormalizedLead["form_type"],
    current_level: formType === "elite" ? currentLevel : "",
    weekly_availability: formType === "elite" ? weeklyAvailability : "",
    why_elite: formType === "elite" ? whyElite : "",
    comment,
    landing_language: landingLanguage as NormalizedLead["landing_language"],
    page_url: pageUrl,
    ...cleanUtms,
    created_at: now.toISOString(),
    status: "new",
    manager_comment: ""
  };

  return { ok: true, lead };
}

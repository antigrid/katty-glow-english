export type UtmFields = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

const STORAGE_KEY = "katty_utm";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

function cleanUtmValue(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 200);
}

function normalizeUtms(value: unknown): UtmFields {
  if (!value || typeof value !== "object") return {};

  const parsed = value as Partial<Record<keyof UtmFields, unknown>>;
  const utms: UtmFields = {};

  for (const key of UTM_KEYS) {
    const cleanValue = cleanUtmValue(parsed[key]);
    if (cleanValue) {
      utms[key] = cleanValue;
    }
  }

  return utms;
}

export function captureUtmsFromLocation(): UtmFields {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  const utms: UtmFields = {};

  for (const key of UTM_KEYS) {
    const value = cleanUtmValue(params.get(key));
    if (value) {
      utms[key] = value;
    }
  }

  if (Object.keys(utms).length > 0) {
    const preservedFirstTouch = { ...utms, ...getStoredUtms() };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preservedFirstTouch));
    } catch {
      return preservedFirstTouch;
    }

    return preservedFirstTouch;
  }

  return getStoredUtms();
}

export function getStoredUtms(): UtmFields {
  if (typeof window === "undefined") {
    return {};
  }

  let raw: string | null;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {};
  }

  if (!raw) {
    return {};
  }

  try {
    return normalizeUtms(JSON.parse(raw));
  } catch {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      return {};
    }

    return {};
  }
}

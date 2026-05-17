import type { AnalyticsEventName } from "@/content";
import { captureUtmsFromLocation } from "@/lib/utm";

type EventParamValue = string | number | boolean;
type EventParams = Record<string, EventParamValue | null | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event" | "config" | "js", target: string, params?: EventParams) => void;
    fbq?: (command: "trackCustom" | "track" | "init", eventName: string, params?: EventParams) => void;
    ttq?: {
      track?: (eventName: string, params?: EventParams) => void;
      page?: () => void;
    };
  }
}

export function trackEvent(eventName: AnalyticsEventName, params: EventParams = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const eventParams = buildEventParams(params);

  try {
    window.gtag?.("event", eventName, eventParams);
  } catch {
    // Pixel blockers or partial script loads should never break the UX.
  }

  try {
    window.fbq?.("trackCustom", eventName, eventParams);
  } catch {
    // Pixel blockers or partial script loads should never break the UX.
  }

  try {
    window.ttq?.track?.(eventName, eventParams);
  } catch {
    // Pixel blockers or partial script loads should never break the UX.
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", eventName, eventParams);
  }
}

function buildEventParams(params: EventParams): Record<string, EventParamValue> {
  return sanitizeParams({
    ...captureUtmsFromLocation(),
    device_type: getDeviceType(),
    ...params
  });
}

function sanitizeParams(params: EventParams): Record<string, EventParamValue> {
  return Object.fromEntries(Object.entries(params).filter(isEventParamEntry));
}

function isEventParamEntry(entry: [string, EventParamValue | null | undefined]): entry is [string, EventParamValue] {
  const [, value] = entry;
  return value !== undefined && value !== null && value !== "";
}

function getDeviceType() {
  if (!window.matchMedia) {
    return "unknown";
  }

  if (window.matchMedia("(max-width: 767px)").matches) {
    return "mobile";
  }

  if (window.matchMedia("(max-width: 1023px)").matches) {
    return "tablet";
  }

  return "desktop";
}

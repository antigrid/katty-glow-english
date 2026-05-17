"use client";

import { useEffect, useState } from "react";
import type { Locale, StickyCtaConfig } from "@/content";
import { trackEvent } from "@/lib/analytics";

type StickyMobileCTAProps = {
  stickyCta: StickyCtaConfig;
  pricingHref: string;
  leadMagnetHref: string;
  language: Locale;
};

export function StickyMobileCTA({ stickyCta, pricingHref, leadMagnetHref, language }: StickyMobileCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > window.innerHeight * 0.72);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-accent/10 bg-ivory/92 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-16px_40px_rgba(37,34,38,0.08)] backdrop-blur-xl sm:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[minmax(0,1fr)_auto] gap-2">
        <a
          href={pricingHref}
          onClick={() => trackEvent("pricing_cta_click", { section: "sticky_mobile", language })}
          className="focus-ring inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold leading-snug text-white"
        >
          {stickyCta.label}
        </a>
        <a
          href={leadMagnetHref}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("lead_magnet_click", { section: "sticky_mobile", language })}
          className="focus-ring inline-flex min-h-12 items-center justify-center rounded-full bg-white px-4 py-3 text-center text-sm font-semibold leading-snug text-graphite ring-1 ring-accent/15"
        >
          {stickyCta.secondaryLabel}
        </a>
      </div>
    </div>
  );
}

"use client";

import type { Locale, NavigationConfig } from "@/content";
import { trackEvent } from "@/lib/analytics";
import { ButtonLink } from "@/components/ui/ButtonLink";

type HeaderProps = {
  navigation: NavigationConfig;
  language?: Locale;
};

export function Header({ navigation, language = navigation.languageSwitcher.currentLocale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-accent/10 bg-ivory/86 backdrop-blur-xl">
      <div className="section-shell flex min-h-16 items-center justify-between gap-4">
        <a href="#" className="focus-ring rounded-full text-sm font-semibold text-graphite sm:text-base">
          {navigation.brandName}
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-white hover:text-graphite"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="focus-ring hidden items-center gap-2 rounded-full border border-accent/15 bg-white px-3 py-2 text-xs font-semibold text-muted sm:inline-flex"
            aria-disabled="true"
            onClick={() =>
              trackEvent("language_switch_click", {
                language,
                target_language: navigation.languageSwitcher.disabledLocale,
                target_public: navigation.languageSwitcher.disabledIsPublic,
                state: "disabled"
              })
            }
            title={navigation.languageSwitcher.disabledReason}
          >
            <span>{navigation.languageSwitcher.currentLabel}</span>
            <span aria-hidden="true">/</span>
            <span>{navigation.languageSwitcher.disabledLabel}</span>
            <span className="hidden text-[0.68rem] font-medium text-muted/80 lg:inline">
              {navigation.languageSwitcher.disabledReason}
            </span>
          </button>
          <ButtonLink
            href={navigation.primaryCta.href}
            className="hidden sm:inline-flex"
            variant="primary"
            onClick={() =>
              navigation.primaryCta.eventName &&
              trackEvent(navigation.primaryCta.eventName, {
                section: "header",
                language
              })
            }
          >
            {navigation.primaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

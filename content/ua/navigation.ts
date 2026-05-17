import type { NavigationConfig } from "../types";

export const navigation: NavigationConfig = {
  brandName: "Katty’s Language Journey",
  links: [
    { label: "Метод", href: "#method" },
    { label: "Програма", href: "#program" },
    { label: "Тарифи", href: "#pricing" },
    { label: "FAQ", href: "#faq" }
  ],
  primaryCta: {
    label: "Обрати тариф",
    href: "#pricing",
    kind: "anchor",
    eventName: "pricing_cta_click"
  },
  languageSwitcher: {
    currentLocale: "ua",
    currentLabel: "UA",
    disabledLocale: "en",
    disabledLabel: "EN",
    disabledReason: "EN готується",
    disabledIsPublic: false,
    disabledHref: null
  }
};

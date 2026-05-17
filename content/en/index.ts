import type { LandingContent } from "../types";
import { uaContent } from "../ua";

export const enContentPlaceholder: LandingContent = {
  ...uaContent,
  locale: "en",
  isPublic: false,
  metadata: {
    title: "Katty’s Language Journey — English version in preparation",
    description: "Hidden placeholder structure for future adapted English copy.",
    canonicalPath: "/",
    openGraphLocale: "uk_UA",
    htmlLang: "uk",
    alternates: [
      {
        locale: "ua",
        href: "/",
        isPublic: true,
        label: "Українська"
      },
      {
        locale: "en",
        href: "",
        isPublic: false,
        label: "English in preparation"
      }
    ]
  },
  navigation: {
    ...uaContent.navigation,
    languageSwitcher: {
      currentLocale: "ua",
      currentLabel: "UA",
      disabledLocale: "en",
      disabledLabel: "EN",
      disabledReason: "EN готується",
      disabledIsPublic: false,
      disabledHref: null
    }
  }
};

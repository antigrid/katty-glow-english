import type { LandingContent } from "../types";
import { author } from "./author";
import { faq } from "./faq";
import { footer, stickyCta } from "./footer";
import { leadForm } from "./forms";
import { hero } from "./hero";
import { method } from "./method";
import { navigation } from "./navigation";
import { pains } from "./pain";
import { pricing, pricingComparison } from "./pricing";
import { program } from "./program";
import { results } from "./results";
import { showcase } from "./showcase";
import { testimonials } from "./testimonials";
import { thankYou } from "./thank-you";
import { trust } from "./trust";

export const uaContent: LandingContent = {
  locale: "ua",
  isPublic: true,
  metadata: {
    title: "Katty’s Language Journey — Англійська A1+ без хаосу",
    description:
      "Авторський курс англійської A1+ для тих, хто хоче зібрати систему, рутину й першу впевненість у говорінні.",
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
  navigation,
  hero,
  trust,
  pains,
  method,
  showcase,
  results,
  program,
  pricing,
  pricingComparison,
  author,
  testimonials,
  faq,
  leadForm,
  thankYou,
  footer,
  stickyCta
};

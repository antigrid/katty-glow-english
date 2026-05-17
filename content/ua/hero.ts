import type { HeroConfig } from "../types";

export const hero: HeroConfig = {
  eyebrow: "Авторський курс A1+",
  headline: "Англійська A1+ без хаосу — через систему, рутину й першу впевненість у говорінні",
  subtitle:
    "Авторський курс для тих, хто вже пробував вчити англійську, але досі не зібрав граматику, слова й практику в одну зрозумілу систему.",
  brandPhrase: [
    "Reveal the brightest version of yourself",
    "A new language | A new vibe | A new you"
  ],
  primaryCta: {
    label: "Обрати тариф",
    href: "#pricing",
    kind: "anchor",
    eventName: "pricing_cta_click"
  },
  secondaryCta: {
    label: "Забрати A1 Reading Kit",
    href: process.env.NEXT_PUBLIC_A1_READING_KIT_URL || "https://t.me/katty_placeholder_bot?start=a1_reading_kit",
    kind: "external",
    eventName: "lead_magnet_click"
  },
  telegramCta: {
    label: "Отримати консультацію в Telegram",
    href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/katty_placeholder",
    kind: "external",
    eventName: "cta_telegram_click"
  },
  stats: ["10+ років викладання", "Рівень C1", "AI + рутина + підтримка"],
  media: {
    src: "/placeholders/katty-hero.svg",
    alt: "Katty, авторка курсу англійської A1+"
  }
};

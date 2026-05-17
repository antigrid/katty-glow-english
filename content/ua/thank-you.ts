import type { ThankYouConfig } from "../types";

export const thankYou: ThankYouConfig = {
  generic: {
    headline: "Дякую! Твоя заявка вже в нас.",
    body:
      "Катя або менеджер зв’яжеться з тобою в Telegram найближчим часом. Перевір, чи правильно вказаний username, щоб ми точно могли тебе знайти."
  },
  elite: {
    headline: "Дякую! Твоя заявка на Elite Grow вже в нас.",
    body: "Ми переглянемо твою заявку й відповімо, чи є місце в Elite Grow для цього потоку."
  },
  ctas: [
    {
      label: "Перейти в Telegram",
      href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/katty_placeholder",
      kind: "external",
      eventName: "cta_telegram_click"
    },
    {
      label: "Забрати A1 Reading Kit",
      href: process.env.NEXT_PUBLIC_A1_READING_KIT_URL || "https://t.me/katty_placeholder_bot?start=a1_reading_kit",
      kind: "external",
      eventName: "lead_magnet_click"
    },
    {
      label: "Підписатися в Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/katty_placeholder",
      kind: "external"
    }
  ]
};

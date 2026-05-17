import type { FooterConfig, StickyCtaConfig } from "../types";

export const footer: FooterConfig = {
  copyright: "© 2026 Katty’s Language Journey",
  socialLinks: [
    {
      label: "Telegram",
      href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/katty_placeholder"
    },
    {
      label: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/katty_placeholder"
    }
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#legal-privacy-placeholder", placeholder: true },
    { label: "Terms", href: "#legal-terms-placeholder", placeholder: true }
  ],
  note: "Legal URLs, final prices, real photos, screenshots, testimonials and bot links are launch placeholders until approved."
};

export const stickyCta: StickyCtaConfig = {
  label: "Обрати тариф",
  secondaryLabel: "A1 Kit"
};

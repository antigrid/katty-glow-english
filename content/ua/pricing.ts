import type { PricingComparisonConfig, PricingConfig } from "../types";

export const pricing: PricingConfig = {
  intro: {
    eyebrow: "Тарифи",
    title: "Обери формат навчання під свій темп і рівень підтримки",
    body: "Ціни є approved placeholders до фінального підтвердження ранньої ціни для першого потоку."
  },
  earlyBirdLabel: "Спеціальна ціна для першого потоку",
  plans: [
    {
      id: "self-grow",
      name: "Self-Grow",
      label: "Самостійний тариф",
      positioning: "Для самостійного проходження у власному темпі.",
      price: "TBD",
      note: "Фінальна early-bird ціна очікує підтвердження",
      featured: false,
      ctaLabel: "Обрати Self-Grow",
      formType: "standard",
      includes: ["video lessons", "grammar summaries", "vocabulary sets", "worksheets", "tests", "access to materials"],
      excludes: ["support", "homework feedback", "speaking club"]
    },
    {
      id: "neuro-boost",
      name: "Neuro-Boost",
      label: "Рекомендований вибір",
      positioning:
        "Для тих, хто хоче не залишатися наодинці з матеріалами, а мати систему, підтримку й мовну рутину.",
      price: "TBD",
      note: "Фінальна early-bird ціна очікує підтвердження",
      featured: true,
      ctaLabel: "Хочу Neuro-Boost",
      formType: "standard",
      includes: [
        "everything in Self-Grow",
        "AI-Tutor prompts",
        "Grow & Glow practices",
        "Q&A podcasts",
        "guides",
        "checklists",
        "trackers",
        "group chat support",
        "author course certificate after key tasks"
      ]
    },
    {
      id: "elite-grow",
      name: "Elite Grow",
      label: "Максимум фідбеку",
      positioning: "Для тих, кому потрібні персональніший фідбек, speaking-практика й більше відповідальності.",
      price: "TBD",
      note: "Limited seats; заявка перед підтвердженням місця",
      featured: false,
      ctaLabel: "Подати заявку на Elite Grow",
      formType: "elite",
      includes: [
        "everything in Neuro-Boost",
        "feedback on key written tasks",
        "feedback on speaking tasks",
        "speaking club after units",
        "limited seats"
      ]
    }
  ]
};

export const pricingComparison: PricingComparisonConfig = {
  intro: {
    eyebrow: "Порівняння",
    title: "Швидко звір, який формат тобі підходить",
    body: "Порівняння зберігається в конфігу, щоб оновити тарифи без змін у компонентах."
  },
  columns: [
    { id: "self-grow", label: "Self-Grow" },
    { id: "neuro-boost", label: "Neuro-Boost" },
    { id: "elite-grow", label: "Elite Grow" }
  ],
  rows: [
    {
      feature: "Доступ до відео й матеріалів",
      values: { "self-grow": "Так", "neuro-boost": "Так", "elite-grow": "Так" }
    },
    {
      feature: "AI-Tutor prompts і трекери",
      values: { "self-grow": "Ні", "neuro-boost": "Так", "elite-grow": "Так" }
    },
    {
      feature: "Чат підтримки",
      values: { "self-grow": "Ні", "neuro-boost": "Так", "elite-grow": "Так" }
    },
    {
      feature: "Фідбек на ключові завдання",
      values: { "self-grow": "Ні", "neuro-boost": "Ні", "elite-grow": "Так" }
    },
    {
      feature: "Speaking club",
      values: { "self-grow": "Ні", "neuro-boost": "Ні", "elite-grow": "Так" }
    },
    {
      feature: "Формат заявки",
      values: {
        "self-grow": "Стандартна форма",
        "neuro-boost": "Стандартна форма",
        "elite-grow": "Elite application"
      }
    }
  ]
};

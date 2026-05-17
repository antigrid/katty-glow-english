import type { CourseShowcaseConfig } from "../types";

export const showcase: CourseShowcaseConfig = {
  intro: {
    eyebrow: "Матеріали",
    title: "Курс виглядає як зрозуміла система, до якої хочеться повертатися",
    body:
      "У MVP підготовлені місця для реальних відео, воркбуків, трекерів, AI-промптів і A1 Reading Kit. Фінальні активи додаються після передачі від Katty."
  },
  video: {
    title: "Video demo",
    body: "Плейсхолдер для демо або короткого відео з поясненням курсу.",
    ctaLabel: "Подивитися демо",
    placeholderLabel: "Video preview"
  },
  materials: [
    {
      title: "Worksheets",
      body: "Робочі сторінки для практики теми одразу після уроку.",
      media: {
        src: "/placeholders/materials-preview.svg",
        alt: "Плейсхолдер робочих матеріалів курсу"
      }
    },
    {
      title: "AI prompts",
      body: "Сценарії для практики vocabulary, grammar, speaking і writing.",
      media: {
        src: "/placeholders/ai-prompts-preview.svg",
        alt: "Плейсхолдер AI-промптів курсу"
      }
    },
    {
      title: "A1 Reading Kit",
      body: "Lead magnet для м’якого старту і знайомства з підходом.",
      media: {
        src: "/placeholders/reading-kit-preview.svg",
        alt: "Плейсхолдер A1 Reading Kit"
      }
    }
  ]
};

import type { LandingContent } from "../types";

export const program: LandingContent["program"] = {
  intro: {
    eyebrow: "Програма",
    title: "8 модулів, які поступово збирають A1+ базу",
    body: "Фінальна структура модулів очікує підтвердження від Katty. Нижче — approved placeholder на основі handoff-документів."
  },
  detailLabels: {
    studies: "Що вивчаємо",
    practices: "Що практикуємо",
    materials: "Матеріали"
  },
  items: [
    {
      id: "module-1",
      number: "01",
      title: "Старт твоєї English-системи",
      shortResult: "Розумієш базову логіку простого речення.",
      studies: ["simple sentence logic", "word order", "first pronunciation", "AI-Tutor introduction"],
      practices: ["короткі речення про себе", "перша pronunciation-рутина"],
      materials: ["grammar summary", "AI-Tutor prompt", "tracker"],
      result: "У тебе є перша зрозуміла English-система для старту."
    },
    {
      id: "module-2",
      number: "02",
      title: "Розкажи про себе",
      shortResult: "Можеш представитися і описати себе простими фразами.",
      studies: ["to be", "pronouns", "personal information", "basic adjectives"],
      practices: ["self-introduction", "short writing cards"],
      materials: ["worksheet", "vocabulary set", "speaking cards"],
      result: "Ти складаєш базову розповідь про себе без хаосу."
    },
    {
      id: "module-3",
      number: "03",
      title: "Моя рутина",
      shortResult: "Говориш про звички, графік і повторювані дії.",
      studies: ["Present Simple", "daily verbs", "frequency words", "time expressions"],
      practices: ["daily routine map", "AI mini-dialogues"],
      materials: ["routine tracker", "grammar summary", "AI prompts"],
      result: "Ти можеш описати свій день і прості регулярні дії."
    },
    {
      id: "module-4",
      number: "04",
      title: "Люди, речі й простір навколо",
      shortResult: "Описуєш предмети, людей і простір простими реченнями.",
      studies: ["have/has", "there is / there are", "adjectives", "prepositions of place"],
      practices: ["room description", "personal objects vocabulary"],
      materials: ["visual vocabulary", "worksheet", "practice checklist"],
      result: "Ти впевненіше описуєш те, що бачиш і маєш поруч."
    },
    {
      id: "module-5",
      number: "05",
      title: "Питання й реальна комунікація",
      shortResult: "Ставиш базові питання і відповідаєш коротко.",
      studies: ["question forms", "short answers", "simple dialogues"],
      practices: ["question drills", "dialogue cards", "Telegram-style replies"],
      materials: ["question bank", "dialogue worksheet", "audio prompts"],
      result: "Ти не губишся в простих питаннях і відповідях."
    },
    {
      id: "module-6",
      number: "06",
      title: "Потреби, вибір і плани",
      shortResult: "Говориш про бажання, можливості й прості плани.",
      studies: ["can", "want", "like", "would like", "simple intentions"],
      practices: ["choice dialogues", "plan cards", "mini speaking tasks"],
      materials: ["phrase bank", "AI role-play prompts", "worksheet"],
      result: "Ти формулюєш потреби й наміри в побутових ситуаціях."
    },
    {
      id: "module-7",
      number: "07",
      title: "Життєві ситуації",
      shortResult: "Практикуєш English для café, shopping і travel basics.",
      studies: ["café", "shopping", "travel basics", "simple requests"],
      practices: ["role-play", "scenario cards", "survival phrases"],
      materials: ["situation templates", "vocabulary set", "speaking checklist"],
      result: "У тебе є фрази для простих реальних ситуацій."
    },
    {
      id: "module-8",
      number: "08",
      title: "Review, confidence & next step",
      shortResult: "Повторюєш базу і бачиш наступний крок до A2.",
      studies: ["review", "speaking cards", "final task", "next step to A2"],
      practices: ["final speaking task", "self-check", "progress reflection"],
      materials: ["review map", "final checklist", "next-step guide"],
      result: "Ти завершуєш курс із системою, повторенням і маршрутом далі."
    }
  ]
};

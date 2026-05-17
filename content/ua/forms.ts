import type { LeadFormConfig } from "../types";

export const leadForm: LeadFormConfig = {
  intro: {
    eyebrow: "Заявка",
    title: "Залиш контакт, і ми підкажемо наступний крок",
    body: "Форма коротка. Для Elite Grow з’являться додаткові питання, щоб зрозуміти, чи є місце і чи підходить формат."
  },
  standardTitle: "Заявка на тариф",
  eliteTitle: "Заявка на Elite Grow",
  tariffLabel: "Обраний тариф",
  submitLabel: "Надіслати заявку",
  submittingLabel: "Надсилаємо...",
  successRedirectLabel: "Переходимо на сторінку подяки...",
  consentText: "Надсилаючи форму, ти погоджуєшся на обробку контакту для відповіді щодо курсу.",
  options: {
    levels: ["A0", "A1", "A1+", "Не впевнений/не впевнена"],
    availability: ["1–2 години", "3–5 годин", "5+ годин", "Поки не знаю"]
  },
  fields: {
    name: "Ім’я",
    contact: "Telegram username або телефон",
    tariff: "Тариф",
    comment: "Питання / коментар",
    currentLevel: "Поточний рівень",
    whyElite: "Чому хочеш Elite Grow",
    weeklyAvailability: "Скільки часу готовий/готова вчитися щотижня"
  },
  placeholders: {
    name: "Наприклад, Оля",
    contact: "@username або +380...",
    comment: "Можеш написати питання або залишити порожнім",
    whyElite: "Коротко про запит і очікування"
  },
  errors: {
    required: "Заповни обов’язкові поля.",
    contact: "Додай Telegram username або телефон, щоб ми могли відповісти.",
    submit: "Не вдалося надіслати заявку. Спробуй ще раз або напиши в Telegram."
  }
};

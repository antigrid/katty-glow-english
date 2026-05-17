export type Locale = "ua" | "en";

export type AnalyticsEventName =
  | "cta_telegram_click"
  | "lead_magnet_click"
  | "pricing_cta_click"
  | "lead_form_submit"
  | "elite_application_click"
  | "thank_you_page_view"
  | "video_play_click"
  | "program_module_open"
  | "faq_open"
  | "language_switch_click"
  | "scroll_50"
  | "scroll_90";

export type TariffId = "self-grow" | "neuro-boost" | "elite-grow";
export type FormType = "standard" | "elite";
export type CtaKind = "anchor" | "external" | "form";

export interface CtaConfig {
  label: string;
  href: string;
  kind: CtaKind;
  eventName?: AnalyticsEventName;
}

export interface MediaConfig {
  src: string;
  alt: string;
}

export interface NavigationConfig {
  brandName: string;
  links: Array<{ label: string; href: string }>;
  primaryCta: CtaConfig;
  languageSwitcher: {
    currentLocale: Locale;
    currentLabel: string;
    disabledLocale: Locale;
    disabledLabel: string;
    disabledReason: string;
    disabledIsPublic: boolean;
    disabledHref: null;
  };
}

export interface MetadataConfig {
  title: string;
  description: string;
  canonicalPath: string;
  openGraphLocale: string;
  htmlLang: string;
  alternates: Array<{
    locale: Locale;
    href: string;
    isPublic: boolean;
    label: string;
  }>;
}

export interface HeroConfig {
  eyebrow: string;
  headline: string;
  subtitle: string;
  brandPhrase: string[];
  primaryCta: CtaConfig;
  secondaryCta: CtaConfig;
  telegramCta: CtaConfig;
  stats: string[];
  media: MediaConfig;
}

export interface SectionIntro {
  eyebrow?: string;
  title: string;
  body?: string;
}

export interface SimpleCard {
  title: string;
  body: string;
}

export interface MethodConfig {
  intro: SectionIntro;
  formula: string;
  steps: Array<SimpleCard & { label: string }>;
}

export interface CourseShowcaseConfig {
  intro: SectionIntro;
  video: {
    title: string;
    body: string;
    ctaLabel: string;
    placeholderLabel: string;
  };
  materials: Array<SimpleCard & { media: MediaConfig }>;
}

export interface ProgramModule {
  id: string;
  number: string;
  title: string;
  shortResult: string;
  studies: string[];
  practices: string[];
  materials: string[];
  result: string;
}

export interface PricingPlan {
  id: TariffId;
  name: string;
  label: string;
  positioning: string;
  price: string;
  note: string;
  featured: boolean;
  ctaLabel: string;
  formType: FormType;
  includes: string[];
  excludes?: string[];
}

export interface PricingConfig {
  intro: SectionIntro;
  earlyBirdLabel: string;
  plans: PricingPlan[];
}

export interface PricingComparisonConfig {
  intro: SectionIntro;
  columns: Array<{ id: TariffId; label: string }>;
  rows: Array<{
    feature: string;
    values: Record<TariffId, string>;
  }>;
}

export interface AuthorConfig {
  intro: SectionIntro;
  body: string[];
  highlights: string[];
  media: MediaConfig;
}

export interface TestimonialsConfig {
  intro: SectionIntro;
  controls: {
    previous: string;
    next: string;
  };
  items: Array<{
    name: string;
    context: string;
    quote: string;
  }>;
}

export interface FAQConfig {
  intro: SectionIntro;
  items: Array<SimpleCard>;
}

export interface LeadFormConfig {
  intro: SectionIntro;
  standardTitle: string;
  eliteTitle: string;
  tariffLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successRedirectLabel: string;
  consentText: string;
  options: {
    levels: string[];
    availability: string[];
  };
  fields: {
    name: string;
    contact: string;
    tariff: string;
    comment: string;
    currentLevel: string;
    whyElite: string;
    weeklyAvailability: string;
  };
  placeholders: {
    name: string;
    contact: string;
    comment: string;
    whyElite: string;
  };
  errors: {
    required: string;
    contact: string;
    submit: string;
  };
}

export interface ThankYouConfig {
  generic: {
    headline: string;
    body: string;
  };
  elite: {
    headline: string;
    body: string;
  };
  ctas: CtaConfig[];
}

export interface FooterConfig {
  copyright: string;
  socialLinks: Array<{ label: string; href: string }>;
  legalLinks: Array<{ label: string; href: string; placeholder: boolean }>;
  note: string;
}

export interface StickyCtaConfig {
  label: string;
  secondaryLabel: string;
}

export interface LandingContent {
  locale: Locale;
  isPublic: boolean;
  metadata: MetadataConfig;
  navigation: NavigationConfig;
  hero: HeroConfig;
  trust: string[];
  pains: {
    intro: SectionIntro;
    items: SimpleCard[];
  };
  method: MethodConfig;
  showcase: CourseShowcaseConfig;
  results: {
    intro: SectionIntro;
    items: string[];
  };
  program: {
    intro: SectionIntro;
    detailLabels: {
      studies: string;
      practices: string;
      materials: string;
    };
    items: ProgramModule[];
  };
  pricing: PricingConfig;
  pricingComparison: PricingComparisonConfig;
  author: AuthorConfig;
  testimonials: TestimonialsConfig;
  faq: FAQConfig;
  leadForm: LeadFormConfig;
  thankYou: ThankYouConfig;
  footer: FooterConfig;
  stickyCta: StickyCtaConfig;
}

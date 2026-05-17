import type { AnalyticsEventName } from "../types";

export const analyticsEvents = {
  ctaTelegramClick: "cta_telegram_click",
  leadMagnetClick: "lead_magnet_click",
  pricingCtaClick: "pricing_cta_click",
  leadFormSubmit: "lead_form_submit",
  eliteApplicationClick: "elite_application_click",
  thankYouPageView: "thank_you_page_view",
  videoPlayClick: "video_play_click",
  programModuleOpen: "program_module_open",
  faqOpen: "faq_open",
  languageSwitchClick: "language_switch_click",
  scroll50: "scroll_50",
  scroll90: "scroll_90"
} satisfies Record<string, AnalyticsEventName>;

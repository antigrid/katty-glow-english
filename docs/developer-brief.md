# Developer Brief — Katty’s Language Journey

## Recommended stack

- Next.js / React
- Tailwind CSS or similar utility-first styling
- Component-based architecture
- Serverless/API route for form handling
- Google Sheets API for lead storage
- Telegram Bot API for lead notifications and lead magnet flow
- GA4
- Meta Pixel
- TikTok Pixel
- UTM tracking
- i18n-ready routing

## MVP architecture

### Frontend

Single landing page with reusable sections:

- Header
- HeroSection
- TrustStrip
- PainCards
- MethodSection
- NeuroBlock
- VideoShowcase
- ResultCards
- ProgramAccordion
- PricingCards
- PricingComparison
- AuthorSection
- TestimonialsSlider
- FAQAccordion
- LeadForm
- StickyMobileCTA
- Footer
- ThankYouPage

### Backend / serverless

Required responsibilities:

- validate form input
- prevent obvious spam
- write lead to Google Sheets
- send lead notification to Telegram
- preserve UTM parameters
- redirect to thank-you page
- send event data to analytics where appropriate

## Routes

Suggested routes:

- `/` — UA landing page
- `/thank-you` — form success page
- `/en` — prepared but hidden until EN content is approved
- `/en/thank-you` — prepared but hidden if needed

Alternative:

- `/ua`
- `/ua/thank-you`
- `/en`
- `/en/thank-you`

UA should be the active/default language.

## i18n requirement

Prepare content for localization from the start.

EN should be technically supported but not publicly visible until adapted.

Do not hardcode user-facing text directly inside UI components.

## Content/config structure

Use config/content files for:

- navigation
- hero copy
- trust items
- pain cards
- method steps
- course materials
- results
- modules
- pricing
- pricing comparison
- testimonials
- FAQ
- forms
- CTA copy
- footer links
- legal links
- analytics event labels

Example structure:

```ts
/content
  /ua
    hero.ts
    pricing.ts
    faq.ts
    modules.ts
    testimonials.ts
  /en
    hero.ts
    pricing.ts
    faq.ts
    modules.ts
    testimonials.ts
```

Pricing should not be hardcoded across components.

## Pricing config

Pricing is early-bird for the first cohort.

Use structured pricing config:

```ts
const pricing = [
  {
    id: "self-grow",
    name: "Self-Grow",
    label: "Самостійний тариф",
    price: "TBD",
    featured: false,
    ctaType: "standard-form"
  },
  {
    id: "neuro-boost",
    name: "Neuro-Boost",
    label: "Рекомендований вибір",
    price: "TBD",
    featured: true,
    ctaType: "standard-form"
  },
  {
    id: "elite-grow",
    name: "Elite Grow",
    label: "Максимум фідбеку",
    price: "TBD",
    featured: false,
    ctaType: "elite-application"
  }
]
```

## Lead form

### Standard form fields

For Self-Grow and Neuro-Boost:

- name
- Telegram username or phone
- selected tariff
- comment / question
- UTM fields
- language
- timestamp

### Elite form fields

For Elite Grow:

- name
- Telegram username or phone
- current English level
- why Elite Grow
- weekly study availability
- comment
- UTM fields
- language
- timestamp

## Google Sheets structure

Recommended columns:

- created_at
- name
- contact
- tariff
- form_type
- current_level
- weekly_availability
- comment
- utm_source
- utm_medium
- utm_campaign
- utm_content
- utm_term
- landing_language
- page_url
- status
- manager_comment

Suggested status values:

- new
- contacted
- thinking
- paid
- lost
- no_reply

## Telegram notification

Send a formatted message to Katty/manager after successful submission.

Include:

- name
- contact
- selected tariff
- form type
- comment
- UTM source/campaign
- timestamp
- link to Google Sheet row if possible

## Telegram bot for A1 Reading Kit

Bot responsibilities:

1. greet user
2. ask 1–2 questions maximum
3. deliver A1 Reading Kit
4. start soft nurture sequence
5. provide CTA to learn about A1+ course

Suggested questions:

- current English level
- biggest difficulty with English

## Analytics events

Track:

- `cta_telegram_click`
- `lead_magnet_click`
- `pricing_cta_click`
- `lead_form_submit`
- `elite_application_click`
- `thank_you_page_view`
- `video_play_click`
- `program_module_open`
- `faq_open`
- `language_switch_click`
- `scroll_50`
- `scroll_90`

Recommended event parameters:

- section
- tariff
- language
- form_type
- utm_source
- utm_medium
- utm_campaign
- device_type

## Tracking requirements

- Store UTM parameters on landing
- Preserve UTMs through form submission
- Include UTMs in Google Sheets
- Include UTMs in Telegram notification
- Fire thank-you page view event
- Ensure Meta/TikTok Pixel base events are installed

## Performance requirements

- Mobile-first
- Optimize images
- Lazy-load below-fold images and video
- Avoid heavy animation libraries unless needed
- Keep video embed lightweight
- Ensure sticky mobile CTA does not block core content

## Security and reliability

- Do not expose Telegram tokens in client code
- Do not expose Google API credentials in client code
- Server-side validation for forms
- Basic spam protection
- Graceful error state on form failure
- Clear success state / redirect to thank-you page

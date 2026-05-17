# Ticket: Routing and i18n-Ready Architecture

## Goal

Keep the MVP routes simple while preserving a clean path to future localization.

## Scope

- Verify `/` as the active UA landing page.
- Verify `/thank-you` as the active UA success page.
- Keep EN structure hidden until adapted and approved.
- Define language switcher behavior for hidden EN.
- Ensure metadata, canonical assumptions, and page language are coherent.

## Out of Scope

- No public `/en` version.
- No translated EN marketing copy.
- No locale middleware unless required.
- No A2/B1/B2 routes.

## Dependencies

- `01-content-config.md`
- Approved decision that UA remains the default and only public language for MVP.

## Implementation Notes

`/` route:

- Render the UA landing page from `uaContent`.
- Set page language to Ukrainian.
- Use UA metadata from content/config.
- Capture UTMs on landing.

`/thank-you` route:

- Render thank-you content from UA config.
- Support query params such as `form=standard|elite` and `tariff=self-grow|neuro-boost|elite-grow`.
- Fire `thank_you_page_view` with form type, tariff, and language.
- Provide next-step CTAs without adding payment or account flows.

i18n-ready architecture:

- Keep `Locale = "ua" | "en"` in shared types.
- Keep content organized by locale under `content/ua` and `content/en`.
- Keep components locale-agnostic by accepting content props.
- Avoid hardcoded `"ua"` in reusable components when a content locale is available.

Hidden EN handling:

- EN content object can exist with `isPublic: false`.
- Public navigation should not expose a working EN route.
- If `/en` is later added before EN approval, it should redirect, return not found, or be noindexed and not linked.
- The language switcher can show UA/EN but EN must behave as disabled until copy is adapted.

Language switcher behavior:

- Current behavior may track `language_switch_click` with disabled state.
- UI should communicate that EN is in preparation.
- Do not send users to broken or placeholder public EN pages.

## Files / Areas Likely Affected

- `app/page.tsx`
- `app/layout.tsx`
- `app/thank-you/page.tsx`
- `components/sections/Header.tsx`
- `components/sections/ThankYouContent.tsx`
- `content/index.ts`
- `content/en/index.ts`
- `content/ua/index.ts`

## Acceptance Criteria

- `/` renders UA content.
- `/thank-you` renders UA thank-you content and supports standard/Elite variants.
- EN remains hidden and is not publicly linked.
- Language switch click is tracked without exposing a public EN version.
- Page metadata uses approved UA content.
- Components remain content-driven and can accept future EN content.

## QA Notes

- Manually check `/` and `/thank-you`.
- Test thank-you query variants.
- Click language switcher and confirm it does not navigate to a public EN placeholder.
- Run `pnpm type-check` and `pnpm build`.

## Risks / Open Questions

- Future public EN may require route groups or middleware; defer until EN content is adapted.
- SEO decisions for canonical URLs and alternate links are `TBD` until launch domain is final.

# Ticket: Analytics and Tracking

## Goal

Verify GA4, Meta Pixel, TikTok Pixel, UTM capture, and conversion events for the MVP funnel.

## Scope

- Pixel loaders for GA4, Meta, and TikTok.
- UTM capture and submission with leads.
- Event tracking for CTA, lead magnet, pricing, forms, accordions, video, scroll, language switcher, and thank-you page.
- Event parameter consistency.
- Consent/cookie handling if legally required.

## Out of Scope

- No server-side GTM.
- No attribution dashboard.
- No CRM analytics integration.
- No A/B testing in MVP.

## Dependencies

- `04-forms-leads.md`
- `05-integrations.md`
- Analytics IDs from Katty/team: `TBD`
- Consent/legal decision: `TBD`

## Implementation Notes

GA4:

- Load only when `NEXT_PUBLIC_GA4_MEASUREMENT_ID` is configured.
- Fire custom events through the shared `trackEvent` helper.
- Verify events in GA4 DebugView before launch.

Meta Pixel:

- Load only when `NEXT_PUBLIC_META_PIXEL_ID` is configured.
- Fire base `PageView`.
- Use custom events for MVP funnel actions unless a standard event is intentionally mapped.

TikTok Pixel:

- Load only when `NEXT_PUBLIC_TIKTOK_PIXEL_ID` is configured.
- Fire base page view.
- Use shared event names for funnel actions.

UTM capture:

- Capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term`.
- Store UTMs locally and send with lead form submissions.
- Include UTM source/campaign in Telegram notification and all UTM fields in Google Sheets.

Event list:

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

Event parameters:

- `section`
- `tariff`
- `language`
- `form_type`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `device_type` if available without fragile detection
- module or FAQ identifiers for accordion events

Scroll tracking:

- Fire `scroll_50` once per page view.
- Fire `scroll_90` once per page view.
- Do not fire scroll events repeatedly.

Thank-you page tracking:

- Fire `thank_you_page_view` once when thank-you content mounts.
- Include `form_type`, `tariff`, and `language`.
- Confirm it fires for both standard and Elite redirects.

## Files / Areas Likely Affected

- `components/AnalyticsPixels.tsx`
- `lib/analytics.ts`
- `lib/utm.ts`
- `components/sections/*`
- `components/sections/ThankYouContent.tsx`
- `content/types.ts`
- `.env.example`

## Acceptance Criteria

- Pixels load only when configured.
- No fake or real pixel IDs are committed.
- Core events fire with consistent names and parameters.
- UTMs are captured, stored, and submitted with leads.
- Scroll events fire once at 50% and 90%.
- Thank-you page event fires with form and tariff context.
- Analytics does not break when IDs are missing.

## QA Notes

- Test with env IDs in a safe development or staging environment.
- Use browser dev tools or pixel helper tools to verify network calls.
- Use GA4 DebugView for GA4 events.
- Click all CTA paths and confirm event names.
- Run `pnpm lint`, `pnpm type-check`, and `pnpm build`.

## Risks / Open Questions

- Cookie consent may be required before firing pixels.
- Meta/TikTok event naming may need campaign manager approval.
- Client-only blockers or browser privacy settings can hide some events in QA.

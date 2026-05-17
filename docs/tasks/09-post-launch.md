# Ticket: Post-launch Monitoring and Optimization

## Goal

Define the first 7 days monitoring plan and the disciplined backlog for optimization after launch.

## Scope

- First 7 days monitoring.
- Optimization backlog.
- CRM as first post-launch priority.
- Data to collect before expanding.
- Deferred features.

## Out of Scope

- No feature additions during the first week unless something is broken.
- No immediate pricing overhaul without data.
- No LMS, account system, CMS, blog, public EN, or payment build in the first week.

## Dependencies

- MVP launched.
- Analytics and lead capture are working with real production/staging credentials, not only local stubs.
- Google Sheets receives real leads and statuses are actively maintained.
- Telegram notifications reach the real manager/Katty chat.
- The A1 Reading Kit Telegram bot starts, delivers the kit, and exposes the intended A1+ course CTA.
- Katty/manager sales process is defined enough to tag outcomes.
- Final launch content dependencies are resolved or explicitly accepted: UA copy, early-bird prices, modules, legal URLs/consent, real assets/testimonials/certificates/video, bot URL/flow, analytics IDs, Telegram credentials, and Google Sheet/service account credentials.

## Implementation Notes

First 7 days monitoring plan:

- Check page views, scroll depth, hero CTA clicks, A1 Reading Kit clicks, pricing section behavior, pricing CTA clicks, selected tariffs, form submissions, Telegram clicks, thank-you page views, bot starts, and Reading Kit delivery success.
- Review lead quality daily: selected tariff, source, questions, objections, pricing confusion, tariff confusion, and Elite Grow demand.
- Confirm operational flow daily: Sheets rows, Telegram notifications, manager response, lead statuses, no lost leads, bot delivery.
- Fix bugs and obvious friction only.

Launch-data prerequisites:

- Treat analytics, Sheets, Telegram notification, and bot-delivery metrics as unavailable until real IDs, credentials, Sheet access, and external bot setup are live.
- Do not interpret local stub logs as post-launch funnel data.
- If production launches before all final business content is approved, label those items in the launch notes and avoid optimizing around placeholder prices, placeholder module copy, or placeholder proof assets.
- If analytics consent blocks pixels until opt-in, track that explicitly when interpreting page views, clicks, and conversion rates.

Optimization backlog:

- Hero: adjust if users bounce quickly or ask what the offer is.
- Pricing: clarify if clicks do not become leads or tariff questions repeat.
- FAQ: add questions from Telegram conversations.
- Lead magnet: shorten or clarify if bot starts or delivery conversion is weak.
- Testimonials: add stronger proof if trust appears weak.

CRM as first post-launch priority:

- Treat CRM as the first serious post-launch system improvement after funnel validation.
- Move beyond Google Sheets when follow-ups are missed, statuses become hard to manage, multiple people handle leads, or attribution and notes need structure.
- CRM requirements: source tracking, pipeline stages, notes, reminders, follow-up tasks, status history, tariff interest, and campaign attribution.

What data to collect before expanding:

- Traffic by source.
- Landing conversion rate.
- Lead-to-sale conversion.
- Tariff distribution.
- Neuro-Boost share.
- Elite Grow demand.
- Lead magnet conversion.
- Telegram response rate.
- Common objections.
- Refund or dissatisfaction signals.
- Support workload.
- Most effective traffic source.

Deferred features:

- Online payment.
- Public EN version.
- CMS.
- Separate A2/B1/B2 pages.
- LMS or student cabinet.
- Blog.
- Complex CRM automation beyond the first lightweight CRM step.

## Files / Areas Likely Affected

- Analytics dashboards outside repo.
- Google Sheet or future CRM.
- Future content/config changes based on data.
- Future docs/tasks updates if new tickets are created.

## Acceptance Criteria

- First 7 days monitoring routine is documented.
- Daily operational checks are assigned outside the repo.
- Optimization decisions are based on observed data.
- CRM remains the first major post-launch system priority.
- Deferred features remain out of MVP scope until data proves the need.

## QA Notes

- Review analytics and lead sheet daily for the first week.
- Keep a simple notes log of repeated objections and confusion.
- Verify no lead is lost between form, sheet, Telegram notification, and manager follow-up.
- Confirm every daily metric comes from live tools, not stub logs or placeholder bot links.

## Risks / Open Questions

- Without disciplined status updates in Sheets, launch data may become unreliable.
- Early traffic volume may be too low for strong conclusions.
- Sales conversation quality can affect funnel interpretation as much as page design.
- If Sheets, Telegram notifications, analytics, or bot delivery remain stubbed/unverified at launch, the first-week monitoring plan cannot produce reliable funnel conclusions.
- If final prices, legal links/consent, real assets, testimonials, certificates, course modules, or video/demo content remain placeholders, conversion data may reflect placeholder friction rather than the final offer.

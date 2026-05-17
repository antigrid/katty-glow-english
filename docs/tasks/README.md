# Katty's Language Journey MVP Task Plan

## Overview

This folder breaks the MVP into small, reviewable tickets. The repo already contains a Next.js 15 App Router scaffold with UA content files, section components, a `/thank-you` route, lead form handling, UTM capture, analytics loaders, and stubbed Google Sheets / Telegram integrations. The plan below treats that scaffold as the baseline and focuses on bringing it to launch quality.

## Recommended Order of Work

1. `00-repo-audit.md` - confirm baseline, scripts, structure, and risks.
2. `01-content-config.md` - lock content architecture before UI polish.
3. `03-routing-i18n.md` - keep active UA routing and hidden EN behavior clear.
4. `02-ui-sections.md` - finish section behavior and mobile layout.
5. `04-forms-leads.md` - harden lead forms, validation, UTM, and redirects.
6. `05-integrations.md` - replace stubs with Google Sheets, Telegram notifications, and bot handoff.
7. `06-analytics-tracking.md` - verify pixels and event coverage.
8. `07-assets-content.md` - swap placeholders for final approved assets and copy.
9. `08-qa-launch.md` - run launch QA and release checks.
10. `09-post-launch.md` - monitor the first cohort funnel and prioritize CRM.

## Ticket Index

- `00-repo-audit.md` - scaffold audit, dependencies, structure, and risks.
- `01-content-config.md` - content/config architecture for UA and hidden EN.
- `02-ui-sections.md` - landing page section implementation and responsive behavior.
- `03-routing-i18n.md` - routes, i18n-ready structure, and language switcher.
- `04-forms-leads.md` - standard and Elite lead forms.
- `05-integrations.md` - Google Sheets, Telegram notifications, and Telegram bot handoff.
- `06-analytics-tracking.md` - GA4, Meta Pixel, TikTok Pixel, UTM, and events.
- `07-assets-content.md` - real images, testimonials, certificates, previews, legal, and final copy.
- `08-qa-launch.md` - full launch checklist and validation commands.
- `09-post-launch.md` - first 7 days monitoring and optimization backlog.

## Critical Dependencies

- Final UA copy: `TBD`.
- Final early-bird prices: `TBD`.
- Final course module structure: `TBD`.
- Legal URLs and form consent wording: `TBD`.
- Real Katty photos, course previews, testimonial assets, certificates, and video/demo assets: `TBD`.
- Telegram bot URL, Telegram Bot API token, notification chat ID: `TBD`.
- Google Sheets spreadsheet, service account credentials, and approved columns: `TBD`.
- GA4, Meta Pixel, TikTok Pixel IDs, and consent requirements: `TBD`.

## Non-goals Reminder

Do not add student accounts, LMS, login, online payment, CMS, blog, public EN version, A2/B1/B2 pages, automatic course access delivery, or complex CRM in the MVP.

## Validation Commands

Use the actual package scripts in `package.json`:

```bash
pnpm lint
pnpm type-check
pnpm build
```

For manual QA:

```bash
pnpm dev
```

There is no test script currently. If automated tests are added later, document and run the new script in this task plan.

## Definition of Done for MVP

- UA landing page is live and matches the handoff docs.
- EN is technically prepared but hidden from public navigation.
- All content, pricing, FAQ, modules, testimonials, CTA text, and legal links are config-driven.
- Mobile layout is checked across main sections.
- Lead forms are validated and do not duplicate submissions on back/refresh.
- Leads reach Google Sheets and Telegram notifications.
- A1 Reading Kit CTA opens the Telegram bot handoff.
- GA4, Meta Pixel, TikTok Pixel, UTM capture, scroll tracking, and core events are verified.
- Legal/footer links and form consent are present.
- No real secrets are committed.
- `pnpm lint`, `pnpm type-check`, and `pnpm build` pass.

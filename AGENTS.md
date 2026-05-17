# AGENTS.md — Katty’s Language Journey

## Project context

This repository implements the MVP landing page for Katty’s Language Journey.

Before making changes, read these handoff documents:

- `docs/README.md`
- `docs/design-brief.md`
- `docs/developer-brief.md`
- `docs/content-structure.md`
- `docs/acceptance-criteria.md`
- `docs/post-launch-roadmap.md`

## Product scope

Build a custom Next.js / React landing page for an A1+ English course.

MVP includes:

- Ukrainian landing page
- i18n-ready structure, with English hidden until content is adapted
- content/config-driven sections
- pricing cards
- program accordion
- FAQ accordion
- testimonials slider
- thank-you page
- lead form
- Telegram notification integration
- Google Sheets integration
- Telegram bot handoff for A1 Reading Kit
- GA4, Meta Pixel, TikTok Pixel, UTM tracking

Do not build in MVP:

- user accounts
- LMS
- online payment
- CMS
- blog
- public English version
- A2/B1/B2 pages
- complex CRM

## Implementation principles

- Mobile-first.
- Keep components reusable.
- Do not hardcode landing page content inside UI components.
- Put copy, pricing, FAQ, modules, testimonials, CTA text, and legal links into config/content files.
- Keep secrets in environment variables.
- Never commit real tokens, API keys, bot tokens, sheet credentials, or pixel IDs.
- Use placeholder environment variables and document them in `.env.example`.
- Follow the acceptance checklist before marking work complete.

## Design direction

Follow `docs/design-brief.md`.

Visual direction:

- soft premium educational glow
- light, airy, calm
- one main accent color
- rounded cards
- subtle animation
- not overly decorative
- mobile-first UX

## Done means

A task is complete only when:

- the implementation matches the relevant handoff docs
- mobile layout is checked
- CTA behavior is correct
- forms are validated
- no secrets are committed
- relevant analytics events are implemented or stubbed
- code passes lint/build checks
- after completing file changes, commit with a focused message

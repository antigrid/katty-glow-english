# Ticket: Repo Audit and Scaffold Baseline

## Goal

Document the current scaffold and confirm what is already present before implementation tickets start.

## Scope

- Audit `package.json`, app routes, content files, components, libs, environment placeholders, and scripts.
- Identify existing dependencies and likely missing dependencies.
- Recommend the target project structure for the MVP.
- Capture risks and inconsistencies that affect future tickets.

## Out of Scope

- No application code changes.
- No dependency installation.
- No visual implementation.
- No integration implementation.

## Dependencies

- `AGENTS.md`
- `docs/README.md`
- `docs/design-brief.md`
- `docs/developer-brief.md`
- `docs/content-structure.md`
- `docs/acceptance-criteria.md`
- `docs/post-launch-roadmap.md`

## Implementation Notes

Current scaffold findings:

- App Router is present under `app/`.
- `/` renders `LandingPage` with `uaContent`.
- `/thank-you` renders `ThankYouContent`.
- `/api/leads` validates incoming JSON and calls Google Sheets / Telegram integration functions.
- `content/ua/*` contains structured UA landing content.
- `content/en/index.ts` exists as a hidden placeholder that clones UA structure with `isPublic: false`.
- Section components exist for header, hero, trust, pain, method, showcase, results, program, pricing, comparison, author, testimonials, FAQ, lead form, footer, sticky CTA, and thank-you content.
- UTM helpers, analytics tracking helpers, lead validation, and integration stubs exist.
- `.env.example` has placeholder public URLs, analytics IDs, Telegram variables, and Google Sheets variables.

Existing dependencies:

- Runtime: `next@^15.3.0`, `react@^19.0.0`, `react-dom@^19.0.0`.
- Styling/build dev dependencies: Tailwind CSS, PostCSS, Autoprefixer, `@tailwindcss/typography`.
- Type/lint dev dependencies: TypeScript, ESLint 9, `eslint-config-next`, React/Node types.
- Package manager: `pnpm@10.11.0`.

Missing or not yet implemented:

- Real Google Sheets write implementation.
- Real Telegram Bot API notification implementation.
- Telegram bot flow is external and not verified from the app.
- No form rate limiting beyond honeypot validation.
- No consent/cookie handling documented in code yet.
- No automated test script.
- No public EN route, which is acceptable for MVP while EN remains hidden.
- Final real images, testimonials, certificates, legal URLs, prices, and module structure are `TBD`.

Recommended project structure:

```text
app/
  page.tsx
  thank-you/page.tsx
  api/leads/route.ts
components/
  sections/
  ui/
content/
  ua/
  en/
  types.ts
lib/
  analytics.ts
  utm.ts
  lead-validation.ts
  integrations/
types/
public/
  placeholders/
docs/tasks/
```

## Files / Areas Likely Affected

- `package.json`
- `app/`
- `components/`
- `content/`
- `lib/`
- `types/`
- `.env.example`
- `public/placeholders/`

## Acceptance Criteria

- Audit findings are documented.
- Validation scripts are identified as `pnpm lint`, `pnpm type-check`, and `pnpm build`.
- Existing and missing dependencies are listed.
- Risks are captured before implementation work starts.
- No source files are changed by this ticket.

## QA Notes

Run these after future implementation tickets:

```bash
pnpm lint
pnpm type-check
pnpm build
```

For this documentation ticket, verify only that the Markdown files are present and readable.

## Risks / Open Questions

- The scaffold is already partially implemented, so future tickets should verify and harden existing code instead of duplicating it.
- Live integrations are stubs and will not satisfy launch acceptance until replaced.
- Legal and consent requirements may change analytics implementation.
- Final assets and final copy are not yet available.

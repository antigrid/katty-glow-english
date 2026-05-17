# Ticket: QA and Launch Readiness

## Goal

Run final launch QA across content, UX, forms, integrations, analytics, accessibility, performance, legal, and no-secrets requirements.

## Scope

- Launch QA checklist.
- Mobile checks.
- Form checks.
- Integration checks.
- Analytics checks.
- Accessibility basics.
- Performance checks.
- Legal/footer checks.
- No-secrets check.
- Lint, typecheck, and build.

## Out of Scope

- No new feature development unless QA finds a launch-blocking bug.
- No post-launch optimization work.
- No CRM migration.

## Dependencies

- Tickets `01` through `07` complete or explicitly accepted with documented placeholders.
- Final environment variables configured in deployment platform.
- Test Google Sheet and Telegram chat available before production test.
- Final UA copy, early-bird prices, course modules, legal URLs/consent wording, real assets, testimonials, certificates, and video/demo assets approved by Katty/team.
- Real Telegram bot URL and A1 Reading Kit delivery flow configured outside the app.
- Real analytics IDs and consent/cookie policy decision available before live pixel verification.

## Current Implementation Status

Repo-level QA can verify the local implementation and placeholder behavior, but several launch-critical items remain external dependencies.

- Content/config structure, UA page sections, hidden EN structure, lead form UI, thank-you route, UTM capture, and analytics event hooks are implemented enough for technical QA.
- Pricing, final modules, legal URLs, consent wording, real assets, testimonials, certificate proof, video/demo content, and final business copy remain placeholders or `TBD` until approved externally.
- Google Sheets and Telegram lead-notification functions now have live server-side implementations, but local QA runs in safe stub mode when credentials are missing. Real delivery still requires configured and verified credentials.
- A1 Reading Kit CTAs use the configured `NEXT_PUBLIC_A1_READING_KIT_URL`, but delivery depends on a real external Telegram bot flow that still requires owner confirmation.
- GA4, Meta Pixel, and TikTok loaders/events are conditional on env IDs. Live analytics verification cannot be marked complete until real IDs are configured in a consent-compliant environment and events are observed in the vendor tools.
- Legal/cookie launch readiness cannot be marked complete until the privacy policy, terms, form consent text, and cookie/analytics consent policy are approved.

## Implementation Notes

Launch QA checklist:

- UA content reviewed.
- Final or approved placeholder modules reviewed.
- Early-bird prices approved or intentionally kept hidden/`TBD` for non-launch environments.
- Pricing inclusions reviewed.
- Neuro-Boost marked recommended.
- Elite Grow has application/limited-seat language.
- FAQ, author, testimonials, footer, legal links present.
- A1 Reading Kit bot link ready.

Mobile checks:

- iPhone Safari.
- Android Chrome.
- Desktop Chrome.
- Desktop Safari or Firefox.
- Tablet width if possible.
- No horizontal scrolling.
- Sticky CTA does not block controls or footer.

Form checks:

- Standard form valid submit.
- Elite form valid submit.
- Required validation.
- Honeypot rejection.
- Failed API state.
- Thank-you redirect.
- No duplicate submission on refresh/back.
- UTMs preserved.

Integration checks:

- Google Sheets receives standard and Elite rows after real Sheet/service-account credentials are configured and the service account has edit access.
- Telegram notification sends for both form types after real Bot API credentials/chat ID are configured. Local live Telegram testing requires `TELEGRAM_ENABLE_LIVE_SEND=true`.
- Notification includes expected fields.
- Bot link opens and delivers A1 Reading Kit in the externally configured Telegram bot.
- Missing env var behavior and stub behavior are understood before production; production launch should not silently rely on stub mode.

Analytics checks:

- GA4 installed and events visible.
- Meta Pixel installed.
- TikTok Pixel installed.
- CTA, pricing, lead magnet, form submit, thank-you, video, accordion, language switch, and scroll events verified.
- Event parameters include tariff, section, language, form type, and UTMs where relevant.

Accessibility basics:

- Keyboard focus visible.
- Buttons and links have accessible labels.
- Accordions expose `aria-expanded`.
- Form labels are present.
- Color contrast is acceptable.
- Reduced motion is respected if animation is added.

Performance checks:

- Images optimized.
- Below-fold images/video lazy-loaded.
- No heavy animation blocking interaction.
- Page usable on slow mobile connection.
- Build output does not show avoidable warnings.

Legal/footer checks:

- Privacy Policy link present.
- Terms link present.
- Cookie notice implemented if pixels require consent.
- Consent text near form approved.
- Payment/refund terms present if prices are public.
- Placeholder legal anchors are not acceptable for production launch unless explicitly approved as a non-public/internal QA build.

No-secrets check:

- `.env.example` contains placeholders only.
- `.env`, `.env.local`, and credentials are not committed.
- No real tokens, API keys, bot tokens, sheet credentials, chat IDs, or pixel IDs appear in git diff.

## Files / Areas Likely Affected

- All app files may be inspected.
- Only launch-blocking fixes should be changed in this ticket.
- Deployment environment configuration outside the repo.

## Acceptance Criteria

- `pnpm lint` passes.
- `pnpm type-check` passes.
- `pnpm build` passes.
- Manual QA checklist is complete or exceptions are documented.
- Lead flow works end to end.
- Analytics events are verified.
- No secrets are present in the repo.
- MVP non-goals remain out of scope.

For production launch, "lead flow works end to end" means a real submitted lead reaches Google Sheets, Telegram notification reaches the configured chat, the thank-you page opens, and the lead magnet bot can deliver the A1 Reading Kit. Stub logs are acceptable only for local or staging technical QA, not for final launch sign-off.

## QA Notes

Run:

```bash
pnpm lint
pnpm type-check
pnpm build
```

Recommended external-dependency QA before production:

- Submit standard and Elite leads with real staging/production env vars and confirm actual Google Sheets rows.
- Confirm Telegram notifications arrive in the real manager/Katty chat with expected fields and without leaking secrets.
- Open the A1 Reading Kit CTA on mobile and confirm the bot asks no more than 1-2 questions, delivers the kit, and links back to the course.
- Verify GA4 DebugView and Meta/TikTok helper tools with real IDs after the consent policy is implemented.
- Confirm legal/footer links resolve to approved documents and form consent wording is approved.

Local technical QA performed on 2026-05-17:

- `pnpm lint` passed.
- `pnpm type-check` passed.
- `pnpm build` passed.
- Desktop browser check at `http://localhost:3001` confirmed required sections and no horizontal overflow.
- Mobile browser check at 390px width confirmed the hero, CTA paths, thank-you page, and no horizontal overflow.
- Local API checks confirmed valid standard and Elite submissions return thank-you redirects in stub mode.
- Local API checks confirmed honeypot and invalid payloads are rejected.
- Secret scan found no token/key-like values outside `.env.example` placeholders.

Manual preview:

```bash
pnpm dev
```

There is no current `test` script. If tests are added later, add them to `package.json` and this checklist.

## Risks / Open Questions

- Real production analytics verification depends on final IDs and consent policy.
- Google Sheets live verification depends on real Sheet access and service account credentials.
- Telegram notification live verification depends on a real bot token/chat ID.
- Telegram bot QA depends on external bot setup.
- Final UA copy, early-bird prices, module structure, legal URLs/consent, real assets, testimonials, certificate proof, and video/demo assets remain launch dependencies.
- Browser/device QA depends on available physical devices or simulators.

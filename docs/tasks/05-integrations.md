# Ticket: External Integrations

## Goal

Replace integration stubs with secure, reliable Google Sheets lead storage, Telegram lead notifications, and Telegram bot handoff for the A1 Reading Kit.

## Scope

- Google Sheets append for standard and Elite leads.
- Telegram notification after successful lead submission.
- Telegram bot handoff URL for A1 Reading Kit CTA.
- Required environment variables and local fallback behavior.
- Security boundaries for server-only secrets.

## Out of Scope

- No full CRM.
- No payment provider.
- No LMS access delivery.
- No in-app Telegram bot implementation unless explicitly scoped later.

## Dependencies

- `04-forms-leads.md`
- Google Sheet and service account access: `TBD`
- Telegram bot token and notification chat ID: `TBD`
- Telegram bot deep link for A1 Reading Kit: `TBD`

## Implementation Notes

Google Sheets integration:

- Append one row per accepted normalized lead.
- Recommended columns: created_at, name, contact, tariff, form_type, current_level, weekly_availability, comment, why_elite if kept separately, UTM fields, landing_language, page_url, status, manager_comment.
- Keep column order aligned with the actual sheet range.
- Handle private key newline formatting safely from environment variables.
- Return a clear failure to the API route if Sheets write fails.

Telegram lead notification:

- Send only from server-side code.
- Include name, contact, selected tariff, form type, level/availability for Elite, comment or Elite motivation, UTM source/campaign, timestamp, and sheet row link if available.
- Escape or format message safely for Telegram parse mode.
- Decide whether Telegram failure should block form success. Recommended MVP behavior: log failure and still store the lead if Sheets succeeds, unless Katty requires notification as mandatory.

Telegram bot handoff for A1 Reading Kit:

- CTA uses `NEXT_PUBLIC_A1_READING_KIT_URL`.
- Bot should greet, ask no more than 1-2 questions, deliver kit, and include CTA back to A1+ course.
- App should track `lead_magnet_click` before opening the bot link.

Required environment variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_TELEGRAM_URL`
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_A1_READING_KIT_URL`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `GOOGLE_SHEETS_SPREADSHEET_ID`
- `GOOGLE_SHEETS_LEADS_RANGE`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`

Security boundaries:

- Only `NEXT_PUBLIC_*` variables may be read by client code.
- Telegram token and Google credentials must stay server-only.
- Never commit real tokens, sheet credentials, chat IDs, or pixel IDs.
- Keep `.env.example` placeholders only.

Local/dev fallback behavior:

- Missing integration env vars should use clear stub logging in development.
- Production should fail loudly or warn clearly when required live integration env vars are missing.
- Avoid sending real notifications from local dev unless explicitly configured.

## Files / Areas Likely Affected

- `lib/integrations/google-sheets.ts`
- `lib/integrations/telegram.ts`
- `app/api/leads/route.ts`
- `.env.example`
- `content/ua/hero.ts`
- `content/ua/thank-you.ts`
- `content/ua/footer.ts`

## Acceptance Criteria

- Valid standard and Elite leads append to Google Sheets.
- Telegram notification sends after accepted submissions.
- Integration errors are handled and logged without exposing secrets.
- A1 Reading Kit CTA opens the configured Telegram bot deep link.
- `.env.example` documents all required placeholders.
- Server-only secrets are not included in client bundles.
- No real secrets are committed.

## QA Notes

- Test local stub mode with no secrets.
- Test live mode against a test Google Sheet and test Telegram chat.
- Verify both standard and Elite rows have correct columns.
- Verify Telegram message content for both form types.
- Run `pnpm lint`, `pnpm type-check`, and `pnpm build`.

## Risks / Open Questions

- Need final decision on whether Telegram failure blocks a lead submission.
- Google Sheets API package choice is `TBD`; use either a minimal REST/JWT approach or add an approved client dependency.
- Bot flow lives outside this repo and needs separate owner confirmation.

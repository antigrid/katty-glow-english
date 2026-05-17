# Ticket: Lead Forms and Lead Capture Flow

## Goal

Make standard and Elite lead forms reliable, validated, spam-resistant at a basic level, and connected to the thank-you flow.

## Scope

- Standard lead form for Self-Grow and Neuro-Boost.
- Elite Grow application variant with additional qualification fields.
- Client and server validation.
- Basic spam prevention.
- UTM preservation.
- API submission and redirect behavior.
- Clear error, submitting, success, and redirecting states.

## Out of Scope

- No payment collection.
- No user account creation.
- No full CRM.
- No advanced bot protection service unless later required.
- No automatic course access delivery.

## Dependencies

- `01-content-config.md`
- `03-routing-i18n.md`
- `05-integrations.md` for live delivery after validation.

## Implementation Notes

Standard lead form:

- Fields: name, Telegram username or phone, selected tariff, optional comment/question.
- Applies to Self-Grow and Neuro-Boost.
- Must include UTM fields, language, timestamp server-side, page URL, status, and manager comment in normalized lead data.

Elite Grow application variant:

- Fields: name, Telegram username or phone, current English level, why Elite Grow, weekly study availability, optional comment.
- Applies only to Elite Grow.
- CTA copy should make it clear this is an application with limited seats, not automatic purchase.

Validation rules:

- Name required.
- Contact required and minimally plausible.
- Tariff must be one of `self-grow`, `neuro-boost`, `elite-grow`.
- Form type must be `standard` or `elite`.
- Landing language must be `ua` or `en`.
- Page URL required.
- Elite-specific fields required for Elite form type.
- Server validation is authoritative even if client validation passes.

Spam prevention basics:

- Honeypot field must reject filled submissions.
- Consider minimum time-to-submit if spam appears.
- Consider lightweight per-IP rate limiting if deployment platform supports it.
- Never expose integration secrets to client code.

UTM preservation:

- Capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term`.
- Store UTMs on first landing.
- Submit stored UTMs with the form.
- Include UTMs in Google Sheets and Telegram notifications.

Redirect behavior:

- Successful API response returns `/thank-you?form=...&tariff=...`.
- Client redirects once after success.
- Back/refresh should not duplicate the submission.
- Failure keeps user input and shows a clear error state.

## Files / Areas Likely Affected

- `components/sections/LeadForm.tsx`
- `app/api/leads/route.ts`
- `lib/lead-validation.ts`
- `lib/utm.ts`
- `types/leads.ts`
- `content/ua/forms.ts`
- `content/types.ts`

## Acceptance Criteria

- Standard form submits valid Self-Grow and Neuro-Boost leads.
- Elite form requires and submits Elite-specific fields.
- Invalid payloads are rejected server-side.
- Honeypot spam is rejected.
- UTMs are preserved and submitted.
- Successful submission redirects to thank-you page with form and tariff query params.
- Error and submitting states are visible and understandable.
- No secrets are used in client code.

## QA Notes

- Submit valid standard and Elite leads locally.
- Submit missing required fields and confirm validation.
- Fill the honeypot manually in dev tools and confirm rejection.
- Test with UTM query params, then reload without UTMs and confirm stored values submit.
- Run `pnpm lint`, `pnpm type-check`, and `pnpm build`.

## Risks / Open Questions

- Contact validation should stay permissive enough for Telegram usernames and phone numbers.
- Deployment platform capabilities may affect rate limiting choices.
- Final consent wording is `TBD`.

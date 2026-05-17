# Ticket: Content and Config Architecture

## Goal

Make the landing page content/config-driven, with UA active content and hidden EN-ready structure.

## Scope

- Verify and complete structured content files for every landing section.
- Keep UI components free of hardcoded user-facing copy except non-content technical labels.
- Preserve `TBD` values for final prices, legal text, final course modules, and final assets.
- Ensure shared TypeScript types cover all content needed by the sections and integrations.

## Out of Scope

- No final copywriting beyond approved handoff placeholder content.
- No public EN launch.
- No CMS.
- No pricing invention.
- No final legal text invention.

## Dependencies

- `00-repo-audit.md`
- Final UA copy: `TBD`
- Final course modules: `TBD`
- Final early-bird prices: `TBD`
- Legal URLs and consent wording: `TBD`

## Implementation Notes

UA active content structure:

- Keep UA as the default active locale with `locale: "ua"` and `isPublic: true`.
- Maintain content files for metadata, navigation, hero, trust, pains, method, showcase, results, program, pricing, pricing comparison, author, testimonials, FAQ, lead form, thank-you page, footer, sticky CTA, and analytics labels where needed.
- Prices must remain `TBD` until Katty approves early-bird pricing.
- Course modules must remain approved placeholders until Katty confirms the final structure.
- Legal links must be placeholders until real legal pages or documents are approved.

Hidden/prepared EN structure:

- Keep EN technically available as a content object with `locale: "en"` and `isPublic: false`.
- Do not link EN from public navigation as a working public version.
- Do not publish direct translated UA copy as the final EN version.
- Track disabled language switch clicks as analytics, but make the disabled state clear.

Required data types:

- Locale, CTA, media, section intro, simple card.
- Navigation, hero, method, showcase, program module.
- Pricing plan, pricing comparison, tariff ID, form type.
- Author, testimonials, FAQ, lead form, thank-you, footer, sticky CTA.
- Analytics event names and event parameter conventions.

Config files to create or verify:

- `content/types.ts`
- `content/index.ts`
- `content/ua/index.ts`
- `content/ua/navigation.ts`
- `content/ua/hero.ts`
- `content/ua/trust.ts`
- `content/ua/pain.ts`
- `content/ua/method.ts`
- `content/ua/showcase.ts`
- `content/ua/results.ts`
- `content/ua/program.ts`
- `content/ua/pricing.ts`
- `content/ua/author.ts`
- `content/ua/testimonials.ts`
- `content/ua/faq.ts`
- `content/ua/forms.ts`
- `content/ua/thank-you.ts`
- `content/ua/footer.ts`
- `content/ua/analytics.ts`
- `content/en/index.ts`

## Files / Areas Likely Affected

- `content/`
- `types/leads.ts`
- Components that currently require additional typed copy props.

## Acceptance Criteria

- All landing page user-facing copy is sourced from `content/` files.
- UA content is complete enough for an approved-placeholder build.
- EN content exists only as hidden structure and is not publicly promoted.
- Pricing values are still `TBD` until approved.
- Legal URLs and final legal text are still `TBD`.
- Final modules are not invented beyond approved placeholder structure.
- TypeScript catches missing content fields.

## QA Notes

- Search for hardcoded Ukrainian or CTA copy inside `components/`.
- Confirm `pnpm type-check` catches content shape regressions.
- Confirm `pnpm build` can statically compile content imports.

## Risks / Open Questions

- Final UA copy may require new fields or changed section layouts.
- Final legal requirements may add consent/cookie content fields.
- Final assets may require richer media metadata than current placeholders.

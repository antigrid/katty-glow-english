# Ticket: Landing Page UI Sections

## Goal

Finish and verify the landing page sections against the design brief, with mobile-first behavior and clear CTAs.

## Scope

- Implement or harden all required landing sections.
- Keep every section driven by typed content/config.
- Verify mobile-first layout, responsive behavior, and sticky CTA behavior.
- Ensure long content uses accordions, sliders, or compact responsive layouts.

## Out of Scope

- No CMS.
- No public EN page.
- No payment flow.
- No LMS or account UI.
- No final image production unless assets are provided in ticket `07-assets-content.md`.

## Dependencies

- `01-content-config.md`
- Final or approved placeholder copy for each section.
- Placeholder or final assets for visual slots.

## Implementation Notes

Landing page section tickets:

- Header: logo/project name, anchor navigation, primary CTA, disabled UA/EN switcher, social links only if not noisy.
- Hero: A1+ offer clarity within 5 seconds, Katty photo/placeholder, primary pricing CTA, secondary A1 Reading Kit CTA, Telegram CTA, brand phrase.
- Trust strip: 4-5 verified facts.
- Pain cards: supportive, not shame-based.
- Method / Neuro-English: framed as author-led approach, not a medical or scientific guarantee.
- Course showcase: video/demo placeholder, materials, worksheets, AI prompts, trackers, A1 Reading Kit preview.
- Results: realistic A1+ outcomes.
- Program accordion: module closed/open states with studies, practices, materials, result.
- Pricing cards: Self-Grow, Neuro-Boost, Elite Grow, with Neuro-Boost featured.
- Pricing comparison: scannable mobile layout.
- Author section: Katty story, credentials, real photo when available.
- Testimonials slider: short proof, mobile friendly controls.
- FAQ accordion: before final CTA.
- Lead form / final CTA: standard and Elite variants.
- Footer: socials, legal links, non-goal-safe footer content.
- Sticky mobile CTA: visible after first screen, not intrusive.

Component list:

- `Header`
- `HeroSection`
- `TrustStrip`
- `PainCards`
- `MethodSection`
- `CourseShowcase`
- `ResultCards`
- `ProgramAccordion`
- `PricingCards`
- `PricingComparison`
- `AuthorSection`
- `TestimonialsSlider`
- `FAQAccordion`
- `LeadForm`
- `StickyMobileCTA`
- `Footer`
- `ThankYouContent`
- Shared UI: `ButtonLink`, `SectionIntro`, small reusable card/list primitives if needed.

Mobile-first requirements:

- Hero CTA must appear early without heavy scrolling.
- Pricing cards must be easy to compare on small screens.
- Accordions must have large touch targets and clear expanded states.
- Sticky CTA must not hide form fields, footer links, or critical buttons.
- Text must not overflow cards or buttons.
- No horizontal scrolling on mobile.

Responsive behavior:

- Use single-column mobile layouts by default.
- Move to 2-column or 3-column grids only where content remains readable.
- Avoid nested cards and overly decorative section wrappers.
- Optimize images with stable dimensions and responsive sizing.

## Files / Areas Likely Affected

- `components/sections/`
- `components/ui/`
- `app/globals.css`
- `tailwind.config.ts`
- `public/placeholders/` or final asset paths.

## Acceptance Criteria

- All required sections from the design brief are present.
- Section copy comes from content/config.
- Hero explains the offer quickly and has primary/secondary CTA paths.
- Neuro-Boost is visually recommended.
- Program and FAQ accordions work.
- Testimonials slider works on mobile and desktop.
- Sticky mobile CTA appears after the first screen and does not block core content.
- Layout is checked at mobile, tablet, and desktop widths.
- Visual direction stays light, calm, premium, and not overly decorative.

## QA Notes

- Run `pnpm dev` and inspect the page manually.
- Check at 390px, 430px, 768px, 1024px, and desktop widths.
- Run `pnpm lint`, `pnpm type-check`, and `pnpm build`.
- Confirm all interactive controls are keyboard focusable.

## Risks / Open Questions

- Real photos and course screenshots may change layout needs.
- Video embedding can hurt performance if not lightweight.
- The final pricing copy may require more comparison rows or card details.

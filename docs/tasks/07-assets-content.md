# Ticket: Assets and Final Content Dependencies

## Goal

Replace approved placeholders with final launch assets and approved copy without inventing missing business details.

## Scope

- Required images and visual assets.
- Testimonials and proof assets.
- Certificate assets.
- Course material previews.
- Video or showcase placeholders.
- Legal text dependencies.
- Final copy dependencies.

## Out of Scope

- No invented prices.
- No invented legal copy.
- No invented final course modules.
- No CMS.
- No public EN copy launch.

## Dependencies

- Final UA copy: `TBD`
- Final early-bird prices: `TBD`
- Final course module structure: `TBD`
- Legal text/URLs: `TBD`
- Asset delivery from Katty/team: `TBD`

## Implementation Notes

Required images/assets:

- Hero photo of Katty.
- Author photo.
- 1-2 lifestyle or detail photos if provided.
- Course material screenshots.
- Worksheets and grammar summary previews.
- AI prompt preview.
- Tracker/checklist preview.
- A1 Reading Kit preview.
- Certificate image or styled certificate preview.

Testimonials:

- Collect approved quotes or screenshot assets.
- Prefer clarity gained, support, materials, confidence, and fear-of-speaking outcomes.
- Store testimonial text in content config.
- Store image/screenshot paths as media config if used.

Certificates:

- Confirm certificate availability and exact wording.
- Avoid implying official accreditation unless verified.
- Add certificate asset only after approval.

Course previews:

- Use real screenshots when available.
- Keep placeholders until final previews are approved.
- Optimize images for mobile and desktop.

Video/showcase placeholders:

- Use a lightweight placeholder until video/demo is final.
- If embedding video, lazy-load it below the fold.
- Track `video_play_click`.

Legal text dependencies:

- Privacy Policy URL: `TBD`.
- Terms URL: `TBD`.
- Cookie notice/consent wording: `TBD`.
- Form consent wording: `TBD`.
- Payment/refund terms only if prices/payment details are public.

Final copy dependencies:

- Final hero copy.
- Final trust facts.
- Final module names and descriptions.
- Final pricing inclusions/exclusions.
- Final FAQ.
- Final thank-you text.
- Final footer/social/legal links.

## Files / Areas Likely Affected

- `public/`
- `content/ua/`
- `content/types.ts`
- `components/sections/CourseShowcase.tsx`
- `components/sections/HeroSection.tsx`
- `components/sections/AuthorSection.tsx`
- `components/sections/TestimonialsSlider.tsx`
- `components/sections/Footer.tsx`

## Acceptance Criteria

- All placeholders are either replaced with final approved assets or explicitly accepted for launch.
- Prices remain `TBD` until approved.
- Legal links remain placeholders until approved URLs are provided.
- Course modules are not presented as final unless Katty approves them.
- Assets are optimized and do not cause layout shift.
- Alt text exists for meaningful images.
- No unapproved testimonial or certificate claims are published.

## QA Notes

- Check mobile and desktop rendering after asset replacement.
- Confirm images are not blurry, overly cropped, or too heavy.
- Verify all external URLs.
- Run `pnpm build` after final assets are added.

## Risks / Open Questions

- Final assets may arrive late and affect layout.
- Legal approval may require footer/form changes.
- Testimonials may need anonymization or explicit permission.

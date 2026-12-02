# Adom Ridge Academy: School Website Template (Template 1)

A fictional private school (Nursery to JHS 3, Ghana). It serves two purposes: a portfolio showcase, and the first of 3 to 4 reusable school templates that will later be adapted for real clients.

Read these before planning. They are the source of truth for design, structure and images:

@docs/DESIGN.md
@docs/SITEMAP.md
@docs/IMAGES.md

## Goal

Build a complete, realistic, multi-page school website that feels like a real Ghanaian private school's site: trust-led, information-clear, photo-led, mobile-first. A visitor (a parent) should find how to apply, what it costs, what the school teaches, and how to visit, within seconds. It must not look like a generic AI-generated template.

The site is a template. Swapping to a new school should mean editing content and theme files and re-running the image script, not touching components.

## Constraints

- Stack: Next.js (App Router), TypeScript, Tailwind. Statically renderable pages. No CMS and no database.
- All school-specific content lives in `content/` (typed). Components never hardcode school facts such as name, contact details, fees, subjects, news or term dates.
- All colors and fonts come from theme tokens (CSS variables and Tailwind theme). Changing the brand color must be a one-place edit.
- Images follow `docs/IMAGES.md`. In particular: the Pixabay API is called only at build/dev time by a script, never by visitors, and it must be used sparingly and cached.
- Never hardcode, log or commit the Pixabay key. Read it from the environment (`PIXABAY_API_KEY`, check `.env.local` then `.env`). If it is missing, say so and ask; do not guess.
- Mobile-first and light on bandwidth. Use `next/image` and `next/font`. Accessible: semantic HTML, labelled form fields, visible focus states, sufficient contrast, alt text on every image.
- Sample content is fictional but realistic and internally consistent. No lorem ipsum, no `[BRACKET]` placeholders in rendered pages. Do not invent claims about real organisations, accreditations or real exam bodies' endorsements. Sample figures (results, fees) are clearly flagged `sample: true` in content files so they are easy to replace.
- Enquiry form: validate, add basic spam protection (honeypot), post to an API route. Delivery (email or WhatsApp) is configured later; for now log server-side and show a clear success state. Document this in the README.
- Portal links (Parent Portal, Staff Login, Pay Fees) are config values with a sensible placeholder target.

## How to work

1. Start in plan mode. Read the three docs, then propose a plan (file structure, content schema, component list, theme setup, image pipeline) and wait for approval.
2. Build in phases and stop for review after each:
   - Phase 1: theme, content schema, shared layout (utility bar, nav, footer), image pipeline, and the Home page.
   - Phase 2: the six inner pages.
   - Phase 3: polish (responsive pass, accessibility, SEO metadata, performance, README).
3. Use your own judgment on component structure, spacing and detail within the design doc. If you deviate from DESIGN.md for a good reason, say so in your summary.

## Definition of done

- All seven pages exist, are linked from shared navigation, and look good at 360px, 768px and 1280px widths.
- Every image slot is filled with a fitting local image, with a manifest and credits, and the site builds with no network calls to Pixabay.
- Changing the theme tokens or the content files restyles or rewrites the whole site with no component edits.
- `next build` passes with no type or lint errors.
- A README explains: how to run, how to change content and theme, how to refill images, and how to adapt the template to a new school.

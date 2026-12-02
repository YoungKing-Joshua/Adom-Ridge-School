# Design direction

## Intent
A trust-led, photo-led school website. It should feel like a real, established Ghanaian private school: warm, credible and clear, with a distinct identity. Parents come to find information quickly (apply, fees, curriculum, contact), so clarity comes first and personality second. Avoid generic AI-template looks.

## Identity
- Name: Adom Ridge Academy. Motto: "Rooted. Rising." Private school, Nursery to JHS 3, Ghana.
- Logo: an arch-shaped crest with a rising sun over two ridges. Use the SVG below as a reusable component, colored through theme tokens.

```svg
<svg width="46" height="52" viewBox="0 0 48 54" role="img" aria-label="Adom Ridge Academy logo">
  <path d="M3 52V22A21 21 0 0 1 45 22V52Z" fill="BRAND"/>
  <circle cx="24" cy="30" r="9" fill="ACCENT"/>
  <path d="M24 8V13M11 14L14.5 17.5M37 14L33.5 17.5" stroke="ACCENT" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M3 52V41Q13 31 24 40T45 39V52Z" fill="IVORY"/>
  <path d="M3 52V47Q14 40 24 46T45 45V52Z" fill="TERRACOTTA"/>
</svg>
```

Wordmark: "Adom Ridge" in the display serif, bold; "ACADEMY" small, letter-spaced, uppercase beneath it.

## Theme tokens (single source of truth)
| Token | Value | Use |
|---|---|---|
| brand | #153B2E | primary: headings, buttons, dark sections |
| brand-deep | #0F2A20 | footer, dark cards |
| accent | #E0A526 | primary CTA, highlights (never as text on light backgrounds) |
| terracotta | #C65A32 | small labels, eyebrow text, details |
| ivory | #F7F2E8 | alternate section backgrounds, cards |
| border | #E1D6BC | dividers, outlines |
| text | #1B1B18 | body text |
| muted | #4A4A44 | secondary text |
| white | #FFFFFF | page background |

The palette is held for now but must be easily swappable. Keep contrast at WCAG AA or better.

## Typography
- Display: Fraunces (serif) for headings, weights 600 to 700, tight leading.
- Body and UI: DM Sans, 17px base, weights 400, 500, 700.
- Eyebrow labels: 14px, bold, letter-spaced, uppercase, terracotta.
- Load via `next/font`.

## Layout and components
- Content width about 1240px, 32px side padding, generous vertical rhythm (80 to 96px between sections), alternating white and ivory backgrounds, with brand-green sections for emphasis (stages or results, enquiry).
- Hero: photo-led and full-width, with a white content card (headline, short text, two buttons) over or beside the photo. Overlap the quick-links strip slightly onto the hero bottom.
- Quick-links strip: four tiles on an ivory panel with soft shadow.
- Cards: 16px radius, 1px border or white-on-ivory, photo on top for stage cards.
- Buttons: 8px radius, solid accent (primary on light) or solid brand, outline variants; minimum 44px touch targets.
- Admissions steps: five numbered columns with a gold top border; the last step uses brand green.
- Results block: brand-green section with large serif numerals in accent.
- Term dates and fees: clean two-column rows with hairline dividers.
- Icons: simple inline stroke SVGs (book, people, shield, chat), 1.8px stroke, brand color. No emoji.
- Utility bar: brand green, small text, portal links on the right.

## Making it distinctive (anti-generic rules)
- No purple or blue gradient washes, no glassmorphism, no identical three-card rows repeated everywhere, no centered-text-over-blurred-photo hero.
- Vary section layouts: do not stack the same card grid. Mix split layouts, tables, numbered steps, full-bleed bands and photo mosaics.
- Use real, specific, Ghana-aware copy (GES, BECE, term dates, mobile money, Ghana Post GPS). No lorem ipsum, no hollow marketing phrases.
- Restraint: one strong typographic pairing, a disciplined palette, consistent spacing. Detail and craft over decoration.
- A subtle ridge/sun motif from the logo may appear as a divider or accent, used sparingly.

## Responsiveness
Mobile-first. Nav collapses to an accessible menu. Quick-links, stages and step columns wrap and stack. Tables remain readable on phones (stacked rows). Touch targets at least 44px. Keep page weight low.

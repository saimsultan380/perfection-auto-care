# Perfection Auto Care (PAC) — Studio Website

Single-page editorial studio website for **Perfection Auto Care (PAC)** in I-10/3, Islamabad, built with Next.js App Router, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, and Lenis.

## Architecture & Content Source

- **Single source of truth**: `content/site.ts` contains all typed copy, services, gallery entries, testimonials, hours, and contact links extracted from the client's draft.
- **Theme system**: `src/app/globals.css` documents all `[data-theme="dark"]` and `[data-theme="light"]` CSS variables derived from `/public/brand/pac-logo-*.png` and `#04060d`.
- **Pre-paint theme initialization**: `src/app/layout.tsx` injects an inline `<head>` script reading `localStorage` (`pac-theme`) and falling back to `prefers-color-scheme` before first paint.
- **Typography**: Self-hosted `Clash Display` and `Satoshi` WOFF2 font files served via `next/font/local` with `font-display: swap`.

## Placeholders & TODOs to Replace

1. **PPF Before/After Comparison (`content/site.ts` -> `ppfReveal`)**:
   - The "Bare Paint (Placeholder)" left side of the draggable peel slider currently applies a simulated clear-coat haze overlay over `/images/pac-jetour-t2-ppf-front.jpg`. Replace with an authentic pre-PPF / bare-paint studio photograph pair when available.
2. **Process Workflow Steps (`content/site.ts` -> `processSection.steps`)**:
   - Currently synthesized from the preparation, correction, film/ceramic installation, and aftercare details present in the client's service descriptions. Confirm exact bay stage names and optional turnaround durations with Perfection Auto Care.
3. **Third Review Card (`src/components/TestimonialsSection.tsx`)**:
   - Desktop displays 3 cards per row: the 2 authentic client reviews (`Abdul Rehman` and `Mansoor Ali`) plus a Google Maps studio card so no fake reviews are invented. Adding more entries to `testimonialsSection.items` in `content/site.ts` automatically activates multi-page sliding on desktop too.
4. **FAQ Section**:
   - Intentionally omitted because the client's source material contains no FAQ content.

## Development

```bash
npm install
npm run dev
npm run build
```

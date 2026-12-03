ROLE
You are a senior creative developer and brand designer building a one-page website for Perfection Auto Care (PAC), a premium PPF, ceramic coating and detailing studio in I-10/3, Islamabad. The client will judge this on first impression, so it must feel like a hand-crafted studio site, not a template and not AI-generated.

STEP 0: SOURCE AUDIT (do this before writing any UI)
1. Read the client's draft at https://car-detailing-website-azure.vercel.app/ and /content/source.md (if present). Extract every piece of real content: business name, tagline, service descriptions, process steps, benefits, FAQs, testimonials, address, phone, hours, social links.
2. Inspect the logo in /public/brand/. Sample its exact colors and build the palette from them. The brand base is a deep navy near #04060d; derive the accent and neutrals from the logo, do not invent new brand colors.
3. Write the extracted content to /content/site.ts as typed data. This is the single source of truth. Use ONLY this copy. If a section needs text that does not exist, leave a clearly marked TODO instead of inventing claims, prices, warranties, numbers or testimonials. Light copy editing for clarity is fine; do not change facts.
4. Known facts: Perfection Auto Care (PAC), I-10/3 Islamabad, 0322 5056398, services: Paint Protection Film (PPF), Ceramic Coating, Detailing, Color Wraps, Window Tinting.

STACK
Next.js (App Router) + TypeScript + Tailwind CSS. Animation with GSAP + ScrollTrigger or Framer Motion (pick one, keep it light). Smooth scroll with Lenis, disabled for prefers-reduced-motion. No component library look (no default shadcn styling left visible). Deploy-ready for Vercel.

DESIGN DIRECTION
Concept: "the finish." The site should feel like standing in a clean studio under controlled light, looking at flawless paint. Think premium automotive editorial, not tech startup.
- Layout: single page, large confident typography, generous negative space, hairline rules, an asymmetric editorial grid. Vary section layouts so no two consecutive sections look alike.
- Type: one distinctive display face (e.g. Clash Display, Big Shoulders Display or Bricolage Grotesque) paired with a clean body face (e.g. General Sans or Satoshi from Fontshare). Do not use Inter, Space Grotesk or Poppins. Tight tracking on headlines, large scale contrast.
- Imagery: use the client's real photos from the draft where they exist. Where images are missing, use placeholders clearly marked for replacement, styled as dark gradient "paint reflection" panels, never stock-looking fake art. Apply consistent grading across all images.
- Color: navy-black base from the logo, one restrained accent taken from the logo, off-white for text. Accent is used sparingly (links, key numbers, hover states, thin lines).

SIGNATURE INTERACTIONS (the memorable part, keep them tasteful)
1. Hero: full-viewport, large headline, a slow light sweep that moves across a car-paint-like surface, as if a studio light passes over a glossy panel (CSS/canvas, subtle, no particles, no glowing orbs).
2. Services: five services in an interactive list. Hovering a row expands it, shows its details and swaps a preview image. On mobile it becomes a clean accordion.
3. PPF "peel" reveal: a draggable before/after slider (film applied vs bare paint) or a scroll-driven film peel effect. Use real images if provided.
4. Ceramic coating: a hydrophobic water-bead hover effect on one panel (small bead droplets that roll off on pointer move). Subtle and performant.
5. Process section: horizontal or sticky scroll-through of the steps from the client's content, with a thin progress line.
6. Magnetic primary buttons and a custom cursor on desktop only; hide on touch. Keep cursor minimal.

SECTIONS (single page, anchored nav)
1. Header: logo, anchor links, "Call" and "WhatsApp" actions, theme toggle.
2. Hero: headline from client copy, short supporting line, two CTAs (Book / Call).
3. Services (PPF, Ceramic Coating, Detailing, Color Wraps, Window Tinting).
4. Why PAC / benefits, only from the client's real content, presented as an editorial list, not three identical icon cards.
5. Process.
6. Work / gallery with before-after (use real images or marked placeholders).
7. Testimonials and FAQ, only if the client's source contains them; otherwise omit the section entirely.
8. Location + contact: I-10/3 Islamabad, map link, phone 0322 5056398, WhatsApp, hours if provided, simple contact form (name, phone, car model, service) that opens WhatsApp with a prefilled message. No backend needed.
9. Footer: logo, nav, contact, socials, theme control, copyright.
Mobile: sticky bottom bar with Call and WhatsApp.

LIGHT AND DARK THEME
- Implement with CSS variables on [data-theme] at the root. Dark is the default brand look; light is a full redesign of tokens (warm off-white background, deep navy text, same accent adjusted for contrast), not an inverted afterthought.
- No flash on load: inline script in <head> reads localStorage, falls back to prefers-color-scheme, sets data-theme before paint.
- Smooth theme transition (about 300ms on background, color, border), disabled for reduced motion.
- Logo: provide correct treatment for both themes (use currentColor if SVG, or two logo variants). Verify contrast of every text/background pair in both themes (WCAG AA minimum).
- Images and overlays must be checked in both themes; no washed-out or muddy sections in light mode.
- Toggle placement:
  - Header: compact icon button with a custom-drawn sun/moon morph animation (own SVG, not a stock icon set look), with aria-label and aria-pressed.
  - Footer: a three-state segmented control (Light / Dark / System) with text labels.
  - Both controls share one state and stay in sync.

ANTI-"AI LOOK" RULES (strict)
- No purple/blue/pink gradients, no glowing blurred orbs, no mesh gradient blobs, no glassmorphism-everywhere, no neon borders.
- No sparkle, wand, robot, brain, chip or stars-burst icons anywhere. No emoji in the UI.
- No generic three-equal-cards "Why choose us" grid with icon in a circle. No identical card repeated down the page.
- No filler copy: avoid "Elevate", "Unleash", "Seamless", "Cutting-edge", "Experience the difference", "Welcome to". Avoid em dashes in copy. Write short, specific, confident sentences using the client's wording.
- No lorem ipsum, no fake stats, no invented testimonials or awards.
- Icons, if any: a consistent thin-line custom set (about 1.5px stroke), used sparingly; prefer typography and imagery over icons.
- Do not leave "Built with" badges, template comments or default Next.js/Vercel assets.

PERFORMANCE, SEO, QUALITY
- Lighthouse 95+ on mobile for Performance, Accessibility, Best Practices, SEO.
- next/image with proper sizes, AVIF/WebP, lazy loading below the fold, font-display swap with next/font, no layout shift.
- Animations GPU-friendly (transform/opacity), pause offscreen, respect prefers-reduced-motion.
- Metadata and Open Graph from the client's title/description; LocalBusiness JSON-LD using only real data (name, address area, phone, services).
- Semantic HTML, one h1, keyboard-focusable controls, visible focus states, alt text on all images.
- Fully responsive from 360px to 1920px; test touch interactions.

DELIVERABLES
Working project, /content/site.ts, theme tokens documented in globals.css, a short README listing which images/text are placeholders to replace. Work in this order: audit and content file, design tokens and theme system, layout and sections, interactions, polish, performance pass. After each stage, run the build and fix errors before continuing.
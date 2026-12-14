# Anti-slop checklist

Run before shipping. Every ✗ must be fixed or consciously justified.

## Visual
- [ ] No default purple→pink/blue gradient (`from-purple-500 to-pink-500`, `#667eea → #764ba2`). Gradients, if any, come from the flavor tokens.
- [ ] Not everything centered. At least one asymmetric, left-aligned or bento section.
- [ ] One accent color, used sparingly. No rainbow of badge colors.
- [ ] No emoji as icons (🚀 ✨ 💡). Use a consistent icon set (Lucide/Phosphor) at one stroke width, or custom SVG.
- [ ] No identical three-card "Feature / Feature / Feature" row with icon-in-circle + title + 2 lines. Replace with bento cells containing live previews.
- [ ] Display font is not the same as body font at the same weight. Headlines have negative tracking and tight leading.
- [ ] No pure `#000`/`#fff` pairing; no `box-shadow: 0 4px 6px rgba(0,0,0,.1)` on everything. Depth comes from borders, surface steps, light.
- [ ] Generous whitespace: section padding ≥ 96px desktop.
- [ ] Images: real/product imagery or generated 3D; no generic stock handshake photos; consistent aspect ratios and radii.

## Copy
- [ ] No "Unlock the power of", "Revolutionize", "Seamlessly", "Elevate your", "In today's fast-paced world", "Welcome to".
- [ ] Headline ≤ 8 words, specific; subline says who it's for and what changes.
- [ ] Numbers are specific (2,189, 60–75%) not round placeholders (1000+, 99%).
- [ ] No lorem ipsum, no "John Doe", no "Company Name".

## Motion
- [ ] Hero has an intro sequence (≤ 1.5s total).
- [ ] Sections reveal on scroll with stagger — not everything fading at once, not every element.
- [ ] At least one pinned or scrubbed sequence (desktop).
- [ ] At least one pointer micro-interaction.
- [ ] Smooth scroll (Lenis) synced with ScrollTrigger.
- [ ] Only `transform`/`opacity`/`clip-path`/`filter` animated.
- [ ] `prefers-reduced-motion` honored (content visible, no pinning, no autoplay).

## Component-library soup (new slop)
- [ ] No more than one animated background per viewport, two text-effect styles per page, and one border-light effect per page (see the effect budget in `design-tokens.md`).
- [ ] No registry component shipped with its demo colours (purple→cyan beams, `#ffaa40 → #9c40ff` border beams, rainbow buttons). Every colour prop comes from tokens.
- [ ] Not the "Aceternity default": black + violet beams + sparkles + meteors + spotlight, all at once.
- [ ] No `transition: all` / `transition-all`. List the properties.
- [ ] Every imported effect has a reduced-motion path (`motion-reduce:animate-none`, `useReducedMotion`, `paused`).
- [ ] One motion runtime drives each element (GSAP or Motion, never both).

## 3D
- [ ] One signature WebGL/3D moment, art-directed to the flavor colors.
- [ ] DPR capped, paused offscreen, lerped pointer, fallback present, `aria-hidden`.
- [ ] Hero text readable over the canvas (contrast, vignette or scrim).

## Technical
- [ ] Semantic HTML (`header/nav/main/section/footer`, one `h1`, ordered headings).
- [ ] Focus states visible; all interactive elements reachable by keyboard.
- [ ] Mobile 390px: no horizontal overflow, tap targets ≥ 44px, type scale clamps down.
- [ ] Console clean; LCP element is text or a poster, not the WebGL canvas.

## Slop → Goated upgrade map

| Slop | Goated |
|---|---|
| Purple gradient hero with centered "Welcome to X" | Flavor tokens, 2-line mega headline with split-char intro over a shader blob |
| 3 icon cards in a row | Bento grid (7/5, 4/4/4) with live mini-animations and spotlight hover |
| Static logo row | Masked infinite marquee, slows on hover |
| "How it works" numbered list | Pinned scroll sequence with progress line |
| Testimonial carousel with dots | Scrubbed word-highlight quote or masonry wall |
| Stats "1000+ users" | Count-up of a specific number in display type with mono label |
| Footer with 4 link columns only | Mega wordmark clipped at the edge + CTA + columns |
| Box shadows everywhere | 1px `--line` borders + surface steps + inner preview insets |
| Inter for everything | Display face with character + text face + mono labels |
| Fade-in on every element at once | Choreographed stagger, varied per section |
| Static integrations logo grid | Animated-beam diagram with your product at the centre |
| Screenshot of the dashboard dropped in the hero | Container-scroll: the device tilts up to flat as you scroll |
| Purple beams + sparkles + meteors | One retuned Paper/React Bits shader in flavor colours |
| Centred SaaS billboard hero | Ledger hero (left stack + stage) or dashboard portfolio shell |
| Borders + shadows + gradients on every card | Pick one elevation language: hairlines (Acid Noir) or soft shadows (Ledger Mono) |

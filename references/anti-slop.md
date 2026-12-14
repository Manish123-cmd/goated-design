# Anti-slop checklist

Run before shipping. Every ✗ must be fixed or consciously justified.

## Brand and frame
- [ ] The user was asked what the site is about (purpose, audience, main action, pages, logo, login, content) before design started.
- [ ] A logo exists (mark + wordmark, SVG), with `logo-mark.svg`, `logo-mono.svg` and a favicon.
- [ ] The palette comes from the logo via `scripts/palette.mjs`, and its contrast report passes.
- [ ] Navbar: floating rounded bar, logo left, links with the sliding active dot, "Log in" text link and a solid brand button, burger menu on mobile.
- [ ] Footer is present, uses the logo's complementary colour (`--footer-bg`), the one-colour logo, a closing CTA, link columns and a legal row.
- [ ] Fonts: Outfit (or a similar geometric sans) for UI and body; the logo face only in the logo and footer wordmark.
- [ ] Hero and section images are real, licensed and verified (no invented URLs), and credited in `assets/CREDITS.md`.

## Code and folders
- [ ] HTML, CSS and JS are in separate files. No `<style>` blocks, `style=""` attributes, inline scripts or `onclick` handlers.
- [ ] Code is formatted and readable (one declaration per line, no minified source), with only short section labels as comments.
- [ ] Images, logos, icons and fonts are all under `assets/` (`assets/img/`, `assets/logo/`, …), linked with relative paths.
- [ ] Files and classes have clear names (kebab-case files, `.block__element--modifier` classes).

## Information
- [ ] No walls of text: paragraphs at most 3–4 lines, long content split into cards, steps, tabs or accordions.
- [ ] Cards show at most three key facts as icon + short label, plus one action.
- [ ] Loading states use skeletons; empty states offer a next action.

## Security (any login, signup or backend)
- [ ] Passwords hashed with Argon2id or bcrypt (cost 12+).
- [ ] JWTs in `HttpOnly`, `Secure`, `SameSite` cookies, never `localStorage`; short access tokens and rotating refresh tokens; algorithm pinned; secret from the environment.
- [ ] Login rate limited (5 failures per 15 minutes per IP, plus per-account backoff and lockout); the UI shows the `Retry-After` countdown.
- [ ] Generic login and reset messages; security headers, CSRF protection and a CORS allowlist; server-side validation.
- [ ] No fake JavaScript-only login on a static site.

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
| Footer with 4 link columns only | Footer in the logo's complementary colour: CTA + columns + one-colour logo + mega wordmark clipped at the edge |
| Plain bar navbar with underlined links | Floating rounded navbar with a sliding active dot, "Log in" text link and a solid brand button |
| Random accent colour picked from a theme | Logo first, palette generated from it with `palette.mjs` |
| Grey placeholder hero box | A verified, licensed Unsplash/Pexels photo with a scrim and a slow parallax |
| JWT in `localStorage`, unlimited login attempts | HttpOnly cookies, rotating refresh tokens, rate-limited login with countdown |
| Box shadows everywhere | 1px `--line` borders + surface steps + inner preview insets |
| Inter for everything | Display face with character + text face + mono labels |
| Fade-in on every element at once | Choreographed stagger, varied per section |
| Static integrations logo grid | Animated-beam diagram with your product at the centre |
| Screenshot of the dashboard dropped in the hero | Container-scroll: the device tilts up to flat as you scroll |
| Purple beams + sparkles + meteors | One retuned Paper/React Bits shader in flavor colours |
| Centred SaaS billboard hero | Ledger hero (left stack + stage) or dashboard portfolio shell |
| Borders + shadows + gradients on every card | Pick one elevation language: hairlines (Acid Noir) or soft shadows (Ledger Mono) |

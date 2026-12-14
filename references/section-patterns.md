# Section patterns

A page is a story. Each section has **one job**, one layout and one motion idea. Recipe names in *italics* refer to `gsap-motion.md`.

Default landing order (adapt, don't copy blindly):
`Nav → Hero (signature 3D) → Proof marquee → Bento features → Pinned "how it works" → Stats → Showcase/horizontal gallery → Testimonials → Pricing → FAQ → Mega CTA footer`

---

## Nav — floating pill
- Centered pill (`max-width: 760px`, 1px `--line`, backdrop-filter blur 16px, `--surface` at 70% alpha). Logo left, 3–5 links center, solid dark/accent CTA right (Bloop/Skiper/Kantix pattern).
- Motion: *nav-compact* — on scroll down > 80px, shrink padding and hide; reveal on scroll up.
- Mobile: hamburger → full-screen overlay with staggered large links.

## Hero — pick one archetype
1. **Mega type + shader** (Skiper/ThreeUI): eyebrow chip → 2-line display headline at `--step-5` → one-sentence subline → 2 CTAs; full-bleed WebGL canvas behind. Motion: *split-chars-intro*, canvas fades in from scale 1.1.
2. **Split hero + object** (Bloop): copy left (cols 1–6), 3D object/mascot right with 2–3 floating UI chips (glass cards with real-looking data). Motion: chips float (`y: ±8`, yoyo, 3–5s, offset), object follows cursor (*pointer-parallax*).
3. **Centered + product video** (Kantix/MotionSites): centered headline, then a rounded 16:9 video/product frame that scales from 0.85 → 1 on scroll (*scrub-scale-media*).
4. **Globe / data** (ThreeUI globe): headline left, point-cloud globe with arcs right; arcs draw in sequence.
5. **Ledger hero** (Cult UI): left-aligned stack (`max-width: 42rem`): trust chip → title with ONE pixel-type phrase → two-tone description (first clause in ink, the rest muted) → one ink pill CTA → below it a wide squircle "stage" card holding the product UI over static dithered artwork. No centred billboard.
6. **Container scroll** (Aceternity): headline, then a big device/dashboard frame tilted back (`rotateX 20–24°`) that flattens as you scroll (*container-scroll*). Good when the product UI is the hero.
7. **Dashboard portfolio** (Horizon X): fixed left sidebar (avatar badge, name/role, nav with active dash, socials) + content pane. Hero: status pill "● Available for new projects", 2-line role headline, short bio, primary + "Copy email" ghost, and a portrait inside a Figma-style selection frame on a dotted-grid card with a floating name-tag cursor.
8. **Lamp / spotlight** (Aceternity): a cone of light from the top centre onto the headline. Only in the Prism Night flavor or when retuned to brand colours.
9. **Designer scene** (Unicorn Studio / Spline): full-bleed authored scene, copy overlaid bottom-left, poster fallback, lazy-loaded.
Rules: headline ≤ 8 words, no "Welcome to", CTA verbs are concrete ("Start building", "Book a demo").

## Proof marquee
- Logos or names in a single row, infinite, masked at both edges with `mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)`.
- Motion: *marquee* (duplicate content, xPercent -50, linear, pause on hover). Optional: speed follows scroll velocity.

## Integrations / how-it-connects (Magic Animated Beam)
- Your product node in the centre, 4–8 tool nodes around it (circular icon chips), SVG beams flowing between them (*animated-beam*). Caption under it with a mono label count ("12 integrations"). Replaces the static logo grid.

## Bento features
- 12-col grid, 4–7 cells of uneven span (e.g. 7/5, 4/4/4, 5/7). Each card: `--surface`, `--radius-lg`, 1px line, inner preview area inset 12px with its own border (Skiper pattern), label + one-line description bottom-left.
- Each preview is *alive*: a tiny looping animation, a chart drawing, a cursor trail — never a flat icon.
- Motion: *batch-reveal* (y 40 → 0, opacity, stagger 0.08) + *spotlight-card* hover.

## Sticky scroll reveal (Aceternity / Cult Feature Sticky Section)
- Two columns: a list of 3–5 feature blocks scrolls on the left, a sticky media panel on the right swaps (crossfade + scale 0.98→1) as each block hits the centre. ScrollTrigger `onToggle` per block sets the active media.

## Stacked cards (React Bits Scroll Stack)
- 3–5 large cards, each `position: sticky` with an increasing `top`, scaling down as the next covers it (*scroll-stack*). Good for case studies or pricing tiers on mobile.

## How it works — pinned steps
- 3–5 steps. Left: sticky title + progress line. Right: step panels that swap. Or Bloop's horizontal timeline with dots.
- Motion: *pin-steps* (pin section, scrub timeline, each step fades/slides in, progress line scales X).

## Horizontal gallery / showcase
- Row of large cards (60–70vw each) scrolled horizontally while pinned.
- Motion: *horizontal-scroll*; inner images get counter-parallax (xPercent ±10) via `containerAnimation`.

## Stats
- 3–4 huge numbers in `--font-display` with `tabular-nums`, label in mono uppercase.
- Motion: *count-up* on enter. Use real, specific numbers (2,189 not "1000+").

## Testimonials
- Masonry of quotes with avatar, name and role; or a single huge quote with a scrubbed word-highlight (*scrub-text-highlight*).
- **Vertical marquee columns** (Magic Marquee vertical / Aceternity Infinite Moving Cards): 3 columns of quote cards scrolling at different speeds (one reversed), masked top and bottom with *progressive-blur* or a gradient mask. Pause on hover.

## Pricing
- 2–3 cards; the recommended one inverted (ink background, accent CTA). Monthly/yearly toggle animates the numbers (*count-up* with short duration).

## FAQ
- Two-column: title left (sticky), accordion right. Use `<details>`/`<summary>` for no-JS accessibility; animate height with GSAP on toggle.

## Mega CTA footer
- Huge wordmark at `--step-5` that is clipped at the bottom edge, CTA above it, link columns, small mono legal line.
- Motion: wordmark letters rise with *split-chars-intro* triggered at `top 80%`; optional cursor-reactive shader behind.

## Micro-interactions library (sprinkle 2–4 per page)
- *magnetic-button* · *spotlight-card* · *tilt-card* · *border-beam* on the primary card · *shiny-text* on the eyebrow · *word-rotate* in the headline · *scramble-text* on mono labels · *dock* magnification · *cursor-follower* (only on `pointer: fine`) · image cursor trail · tooltip rails on logos · underline that draws on hover (`background-size` 0 → 100%) · button text roll (two stacked labels, y -100% on hover) · `active:scale(.98)` press on every button.

## Full section vocabulary (from 21st.dev's categories)
Heroes, Animated heroes, Announcements, Features, Bento grids, Comparisons, Stats & KPIs, Timelines, Steppers, Galleries, Carousels, Marquees, Clients/Logo clouds, Testimonials, Team, Pricing, FAQs, CTAs, Footers, Sign-in/up, AI chats, Dashboards, Maps, Globes, Docks, Navigation menus, Empty states, Notifications. When a brief needs a section type not covered above, search that category on 21st.dev or in the libraries in `component-sources.md`, then retune it to the tokens.

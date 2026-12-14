# Research notes — the "UI/UX Design" bookmark folder

Observed December 2026. Sites were opened in Chrome and their computed styles read with a DOM script (top colours, backgrounds, font families, radii, heading metrics). Where a page would not render in automation, its own pages and docs were used instead. The open-source libraries (React Bits, Magic UI, Motion Primitives, Cult UI, Paper Shaders, ThreeUI, unicornstudio-react) were also studied from their source code. Use these as the reference bar, not as things to copy: take the *techniques*, never the brand, assets or text.

## Patterns that repeat across the folder

1. **Near-black canvas + one acid accent.** Dark sites sit on `#050505–#141414` (Vengeance `#050505`, 21st `#09090b`, Skiper `~#0b0b0b`, ThreeUI `#131416`, Bklit `#141414`). The accent is small and loud — lime/acid green shows up again and again (Bloop `#D7FF5E`, Kantix `oklch(0.93 0.17 122)`).
2. **Light sites are warm off-white, not pure white.** Bloop uses `#F4F6F2` panels on white; Kantix uses `oklch(0.962 0.003 286)`. Ink is a tinted near-black (`#0B0F0C`, `oklch(0.2 0.012 300)`), never `#000`.
3. **Tight, heavy display type.** Kantix h1: DM Sans 80px / 800 / −3.6px (−0.045em). Bloop h1: Wix Madefor Display 72px / 500 / −3.96px (−0.055em), line-height 1.1. Skiper hero: condensed uppercase display, letters split into spans.
4. **A mono face for labels/metadata.** Bloop pairs Fragment Mono; ThreeUI's whole chrome is JetBrains Mono.
5. **Pill everything.** Floating pill nav (Skiper, Bloop, Kantix), pill chips/filters, `999px` buttons. Cards 16–28px radius; Kantix uses 22/28/40px.
6. **Bento grids of live previews** (Skiper, 21st.dev, Vengeance "staggered-grid", Watermelon "Bento Grid 01"): uneven cells, inner 1px border inset ~12px from the card edge, label bottom-left.
7. **Infinite marquees** for names/logos (Skiper's "inspired & legends", Vengeance `logo-slider` tooltip + marquee, Bklit's logo row with a glitch filter).
8. **Per-character text animation** (Skiper splits the hero into letter spans; Vengeance flip-text / morph-text / kinetic-text-loader).
9. **Sticky glass filter / nav bars** that shrink when scrolling (Kantix category pill bar, Bloop centered nav pill + dark CTA on the right).
10. **3D as the hero, procedurally.** ThreeUI ships full-screen fragment shaders (raymarched liquid metal, terrain, globes with great-circle arcs, point-cloud animals) instead of heavy GLB models. Spline Community is the no-code route (spline-viewer embed).
11. **Interactive proof instead of static claims.** Bloop: click-through 4-step setup, replayable decision log, mascot that follows the cursor. Bklit: animated charts. Kantix: autoplaying video cards.
12. **Prompt libraries are now a design input.** MotionSites, PromptMotion and 21st.dev sell copy-paste "spec prompts" for heroes/sections. Their prompts specify: exact fonts, hex colors, a background video or shader, section order, and motion per element. This skill bakes that level of specificity in.
13. **Blur is the new fade.** Motion Primitives' `TextEffect` presets and Magic UI's `BlurFade` enter with `opacity 0 + filter: blur(12px) (+ y 20px)` → sharp. Default stagger: 0.03s per char, 0.05s per word, 0.1s per line.
14. **Light travelling along borders.** Magic UI `BorderBeam`/`ShineBorder`, Aceternity `Moving Border`/`Glowing Effect`, Cult `Border Beam Card/Input`. The beam is a small gradient square moved along `offset-path: rect(0 auto auto 0 round R)` and masked to the border ring with `mask-composite: intersect`.
15. **Progressive blur edges.** Magic UI/Motion Primitives `ProgressiveBlur` stack 6–8 layers with blur 0.5→64px, each masked to a band, at the top or bottom of scrolling content and carousels.
16. **3D perspective scroll set-pieces.** Aceternity `Container Scroll Animation` (a dashboard tilts from `rotateX(20deg)` flat as you scroll), `Macbook Scroll`, `Hero Parallax`, `3D Marquee`, plus `Tracing Beam` (an SVG line drawn as you scroll).
17. **Shader backgrounds as components.** Paper Shaders (mesh gradient, grain gradient, dithering, halftone, liquid metal, god rays, fluted glass…), React Bits Backgrounds (Silk, Liquid Chrome, Aurora, Galaxy, Hyperspeed, Dither… mostly raw WebGL2 or OGL), Cult UI "Hero Dithering / Hero Liquid Metal", Unicorn Studio no-code scenes. Stop hand-writing a gradient blob when a tuned shader exists.
18. **Dither / halftone / pixel type is a whole style family.** It appears in Cult UI (pixel heading + dithered artwork), Magic UI (`Dither`, `Glyph Matrix`), Paper (`dithering`, `halftone-cmyk`, `image-dithering`), React Bits (`Dither`, `Gradient ASCII`, `Pixel Blast`) and Unicorn (ASCII/glyph dither). Cult UI's design rule: dither, halftone and pixel type are used together or not at all, and only one pixel moment per section.
19. **Restraint is now the premium signal.** Cult UI's own design doc bans `transition-all`, bans centred SaaS heroes, allows one accent pill per band and one display accent per section, and lifts cards with soft shadows instead of borders. Its whole chrome is near-monochrome and colour lives only in artwork. The effect libraries can produce slop too if you stack them.
20. **Agent-native libraries.** 21st.dev, Aceternity, Unicorn Studio and Magic UI all advertise MCP/CLI installs for Claude Code/Cursor. Components land as source (`npx shadcn add …`) so they can be retuned to tokens — always do that retune.

## Site by site

### Relief — Godly (godly.website → now redirects to recent.design)
Curated inspiration gallery. Inter, white canvas, `oklch(0.97 0 0)` chips, single hot-pink accent `oklch(0.64 0.28 350)`. 16 autoplay videos in a masonry grid; left sidebar with categories (Web, Interface, Branding, Motion…). Lesson: the curation bar is "motion-first websites"; previews are videos, not screenshots.

### Stitch — Design with AI (stitch.withgoogle.com → stitch.google.com)
Google's AI UI generator app (Google Sans, dark `#1b1c20` shell). It's a tool, not a reference design — useful for fast wireframes that this skill then upgrades.

### Spline Community
Library of remixable 3D scenes. Pattern: embed with `<spline-viewer url="…scene.splinecode">` or `@splinetool/react-spline`; always lazy-load and provide a poster image.

### PromptMotion — "the exact prompt, written for you"
Prompt-writing service for motion. Lesson: describe motion with exact triggers, durations and easing — the same discipline as `gsap-motion.md`.

### Skiper UI — "Un-common components for shadcn/ui"
Dark `#0b0b0b`. Floating pill nav (`max-width ~740px`, centered, 1px border, `#161616` fill). Hero "UN-COMMON COMPONENTS" in heavy grotesk uppercase, **each letter its own span** and animated in. Bento grid of component previews (Image reveal, Hover members, Things drag and scroll, Dynamic island, Vercel tooltip, Aave token swap, Image cursor trail). Then a credits **marquee**, a stack list (Next.js, Motion.dev), template teasers, two-tier pricing ($129 / $549). Built on Motion (framer-motion), inspired by Rauno's "Devouring Details".

### Vengeance UI (vengenceui.com)
Dark `#050505`. Hero "Next-Gen UI Interactions". Families: Button Kit (hover/glow/press), Input Effects (pixelated image trail, cursor card), Motion Type (flip-text, morph-text), Tooltip Rails (logo slider = tooltip + marquee), Bento Layouts (staggered grid), Scene Fields (animated rays, grids, lines), glass dock, spotlight navbar, folder preview, kinetic text loader, plus a music player. Radix + Tailwind, installed via CLI.

### Watermelon UI
300+ production components, dashboards and blocks. Hero + Bento Grid 01 are its flagship blocks. Lesson: dashboards need the same token discipline as marketing pages.

### Kantix — Showcase
AI motion-graphics studio. Light: white + `oklch(0.962 0.003 286)` surfaces, ink `oklch(0.2 0.012 300)`, lime `oklch(0.93 0.17 122)` and orange `oklch(0.77 0.17 52)` accents. DM Sans everywhere, h1 80/800/−0.045em, centered. Eyebrow chip → giant 2-line headline → muted subline → search pill → **sticky glass filter bar**. Feature card 2/3 + stacked 1/3 cards; every card is a looping video with title, meta (16:9 · 28s · sound) and "Make one like this →".

### Globe WebGL Background — ThreeUI (threeui.com, by Meng To)
Catalog of Three.js/WebGL heroes, backgrounds and buttons; Community edition is MIT on npm (`@designcodeio/threeui`). Studied the source. Engineering patterns worth stealing:
- Full-screen **fragment shader on a single quad** (4-vertex triangle strip) instead of a scene graph for backgrounds.
- **Raymarched SDF blobs** with 3-octave simplex noise displacement, environment "studio" lighting (key/rim/fill + soft panel), Fresnel, Reinhard tone map `col/(col+0.5)` and gamma 2.2.
- `devicePixelRatio` capped at **1.5**; `ResizeObserver` for size; **`IntersectionObserver` + `document.hidden` pause** the rAF loop; pointer lerped by **0.05** per frame.
- Named presets with exposed controls (speed, morph, noise scale, metal, camera).
Component names show the vocabulary: Emerald Horizon, Liquid Form, Constellation Field, Portal Field, Typography Vortex, Dot Matrix, CRT, Liquid Metal Button, Spark Badge, Globe, Woven Cloth, Condensation.

### Bklit UI (ui.bklit.com → bklit.com)
"Design engineered React charts" — 20 animated chart types on d3/visx + Motion, shadcn registry, near-black `#141414` with light mode. Logo row with a chromatic glitch filter. Lesson: data viz gets the same polish — animated line draw, crosshair, token-driven colors (`--chart-line-primary`).

### React Components, Templates & Themes — 21st.dev
"The inspiration layer for AI agents". 12K components, 545 templates. Its category list is a great section vocabulary: Heroes, Shaders, Backgrounds, Features, Pricing, Testimonials, AI chats, Bento, Globes, Marquees, Docks, Cursors, Text, CTAs, Footers, Stats & KPIs, Timelines… Theme color `#09090b`.

### MotionSites AI — premium AI website prompts
Library of "spec-prompts" for animated, video-driven heroes and landing pages, meant for Lovable/Bolt/v0/Cursor/Claude Code. The page is so video-heavy it froze the automation tab — a reminder to lazy-load and cap autoplay videos.

### Bloop Templates (Framer — bloop-ai.framer.website)
Playful AI-agents SaaS. White + `#F4F6F2` sections, ink `#0B0F0C`, lime `#D7FF5E` with soft `#E9FFB0` / mint `#C8F5EC` / peach `#FFE1D4` pastel cards. Wix Madefor Display + Fragment Mono. h1 72/500/−0.055em. Radii 999 / 28 / 24 / 16. Sections: split hero (copy left, fuzzy 3D mascot right with floating chat chips) → "Three agents, three flavors" pastel cards with big stats → "Live in four days" clickable 4-step timeline → replayable decision log → "A month, in motion" → pricing → case studies → Q&A. Mascot follows cursor, reacts on hover, jumps on click.

---

## Second batch (studied December 2026)

### Horizon X (Framer portfolio template, horizonx.framer.website)
A personal portfolio laid out like a dashboard, by Sid (@mrsid). Measured in Chrome:
- **Layout:** a fixed left sidebar with an avatar badge, name and role, a vertical nav with an orange dash on the active item ("— Home") and social icons at the bottom. Content scrolls on the right. This is an "app shell" used as a portfolio.
- **Color:** canvas `#0C0C0C` (sidebar `#050505`/`#030303`), glass panels `rgba(23,22,22,.7)`, hairline fills `rgba(255,255,255,.07)`, accent orange `#FE6A3B` / `#FF5F2E` and a `rgba(255,95,46,.3)` glow. A blurred orange radial glow sits in the corners, and a starfield canvas runs behind the sidebar.
- **Type:** Manrope for display, Inter for body. h1 is 48px / 600 with normal tracking, and two stacked h1 lines name the roles ("Product Designer / No-code developer"). Body text is a muted warm grey `#5D5A59`.
- **Signature details:**
  - a green "● Available for new projects" status pill
  - a Figma-style **selection frame** with corner handles around the portrait, on a dotted grid card
  - a **multiplayer-cursor label** ("MrSid") beside the portrait
  - an orange primary CTA plus a ghost "Copy Email" button
  - project cards (16:10 image, title, tag chip, date) in a 2-column grid, then a logo strip, a blog list and a contact section
- **Radii:** 4/8/10/12/18/20px, with pills at 100/500px.
- **Lesson:** design-tool metaphors (selection boxes, cursors, layers) work well for portfolios.

### React Bits (reactbits.dev)
A free, open-source library of animated React components, offered in 4 variants (JS/TS × CSS/Tailwind) and installed as source. Theme `#120F17` (violet-black). Dependencies: `motion`, `gsap`, `three`, `@react-three/fiber`/`drei`, `ogl`, `matter-js`. Most backgrounds are hand-written WebGL2 with typed props such as `speed`, `scale`, `color`, `noiseIntensity`, `rotation`, `mouseInteraction`, `dpr`, `paused` and `intro`. The library has 4 big families:
- **Text animations:** Split Text, Blur Text, Shiny Text, Decrypted Text, Scroll Reveal, Scroll Float, Scroll Velocity, Text Pressure, Variable Proximity, Rotating Text, Count Up, Glitch, ASCII Text, Falling Text, Curved Loop and more.
- **Animations:** Magnet, Click Spark, Pixel Transition, Image Trail, Splash Cursor, Target Cursor, Blob Cursor, Star Border, Electric Border, Logo Loop, Metallic Paint, Gradual Blur and more.
- **Components:** Magic Bento, Spotlight Card, Tilted Card, Dock, Pill Nav, Card Nav, Gooey Nav, Staggered Menu, Circular Gallery, Dome Gallery, Infinite Menu, Masonry, Scroll Stack, Card Swap, Fluid Glass, Glass Surface, Lanyard (physics badge), Model Viewer and more.
- **Backgrounds:** Silk, Aurora, Liquid Chrome, Liquid Ether, Galaxy, Hyperspeed, Iridescence, Threads, Beams, Light Rays, Prism, Plasma, Dither, Dot Grid, Grid Distortion, Ballpit, Orb, Letter Glitch, Faulty Terminal, Balatro and more.

### 21st.dev (revisited)
A marketplace and registry of 12K components, 545 templates and 1.1K themes. Its category list is the most complete section vocabulary on the web (see `section-patterns.md`). It hosts whole libraries as profiles (ThreeUI, Bklit, Watermelon…), and every item has a "copy prompt for your agent" button. Use it to *find* a component, then retune it to the flavor tokens.

### Magic UI (magicui.design)
"UI library for Design Engineers": 150+ free animated components, shadcn companion, React + Tailwind + Motion, by dillion. Dark theme. Hero → CTA pair → logo showcase with companies (YC tags) → tweet wall → YouTube features. Key components:
- Marquee (pure CSS `animate-marquee`, `--duration:40s`, `--gap:1rem`, `motion-reduce:animate-none`)
- Bento Grid, Animated Beam (SVG beams between nodes), Border Beam, Shine Border, Magic Card (spotlight), Number Ticker, Blur Fade, Text Animate, Animated Shiny Text, Aurora Text, Hyper Text (scramble), Word Rotate, Scroll Based Velocity
- Dock, Globe (COBE), Orbiting Circles, Icon Cloud, Progressive Blur, Smooth Cursor, Safari/iPhone mockups
- backgrounds: Flickering Grid, Retro Grid, Dot/Grid patterns, Light Rays, Dither, Warp

### Aceternity UI (ui.aceternity.com)
"The React component library for beautiful landing pages": 200+ components, blocks and templates (Tailwind + Motion), shadcn-compatible, with an MCP server. Homepage runs hero → social proof avatars → logo wall → "build with your AI agent" → free components → templates → blocks (hero, shaders, logo clouds, features, backgrounds, bento) → interactions → testimonials → FAQ → closing CTA. Signature pieces:
- **Backgrounds:** Background Beams (with Collision), Aurora Background, Lamp Effect, Spotlight, Sparkles, Vortex, Wavy Background, Background Ripple, Dotted Glow, Liquid Glass, Cloud Shader, Dither Shader.
- **Scroll set-pieces:** Container Scroll Animation, Macbook Scroll, Hero Parallax, Sticky Scroll Reveal, Tracing Beam, Parallax Scroll.
- **Cards:** 3D Card Effect, Comet Card, Glare Card, Wobble Card, Evervault Card (encrypted reveal), Card Spotlight, Focus Cards, Direction Aware Hover, Infinite Moving Cards, Apple Cards Carousel.
- **Text:** Text Generate Effect, Typewriter, Flip Words, Encrypted Text, Text Flipping Board (split-flap), Hero Highlight.
- **Navigation:** Floating Navbar, Floating Dock, Resizable Navbar, Notch, Sticky Banner.
- **3D:** GitHub Globe, World Map arcs, 3D Pin, 3D Marquee.
- **Warning:** its default look (black + purple/blue beams + sparkles) is now so common it reads as template. Retune colours to the flavor tokens.

### Cult UI (cult-ui.com)
An open-source shadcn registry (`npx shadcn@latest add @cult-ui/halo-button`) that uses `motion` + `@base-ui/react` and follows your shadcn tokens. Families:
- **Halo controls:** Halo Input, Halo Select, Halo Switch, Halo Tabs, Halo Toast.
- **AI inputs:** Prompt Composer, Halo Dropzone, AI Blob Warp.
- **Generative UI:** polls, vote tally, agent suggestion stack.
- **Device mockups:** iPhone 17 Pro Max, Mac Screen, Pro Display XDR, Apple Watch.
- **Landing heroes:** Hero Dithering, Hero Liquid Metal, Hero Heatmap, Hero Color Panels, Feature Sticky Section.
- **Illustrations:** Vercel-style gateway/route diagrams, COBE globe, circuit board.
- **Textures:** Fluted Glass, Distorted Glass, Texture Overlay, Dither Image.
- **Pixel typography:** Pixel Heading, Rolling Number.

Its `DESIGN.md` ("Clean Modern Ledger") is a model design spec:
- **Type:** Geist Sans 450 for titles, with Geist Pixel Square as the *only* display accent (max one pixel moment per section). Geist Mono only for tiny uppercase eyebrows.
- **Layout:** left-aligned "ledger" heroes (trust chip → title → two-tone description → one ink pill → stage).
- **Neutrals:** strictly achromatic — `#FAFAFA` bands, `#FFFFFF` app canvas, `#171717` ink, `#666` secondary, `#F5F5F5` muted (dark: `#0A0A0A`, `#1F1F1F`, `#EDEDED`, `#A1A1A1`).
- **Elevation:** soft-shadow squircle cards (`rounded-[1.5rem]`–`[2rem]`) instead of borders, with an `active:scale-[0.99]` press.
- **Bans:** `transition-all`, centred SaaS heroes, a second display face, and more than one accent pill per band. Marquees switch off under reduced motion.

### Motion Primitives (motion-primitives.com, by ibelick)
Open-source, copy-paste Motion + Tailwind primitives, built for accessibility. Components:
- **Text:** `TextEffect` (per char/word/line; presets blur, fade-in-blur, scale, fade, slide), Text Morph, Text Scramble, Text Shimmer, Text Shimmer Wave, Text Roll, Text Loop, Spinning Text, Animated Number, Sliding Number.
- **Layout and surfaces:** Morphing Dialog, Morphing Popover, Transition Panel, Animated Background (a shared highlight that slides between items), Disclosure, Accordion.
- **Effects:** In View, Infinite Slider, Progressive Blur, Border Trail, Glow Effect, Spotlight, Tilt, Magnetic, Cursor, Dock, Toolbar Dynamic/Expandable, Image Comparison, Scroll Progress.
- **Taste markers:** Magnetic uses a deliberately loose spring (`stiffness 26.7, damping 4.1, mass 0.2`). Text presets blur by 12px and offset 20px.

### Unicorn Studio (unicorn.studio)
A no-code WebGL design tool (layers, 90+ effects: fluted glass, ASCII/glyph dither, 3D SDF shapes, oil paint, cloth physics, particles, bloom, distortion, custom GLSL ES 3.00 multi-pass), with an AI agent and an MCP server. The runtime is about 57 KB gzipped.
- **Embedding:** `<div data-us-project="ID">` plus the `unicornStudio.umd.js` script from jsDelivr (`hiunicornstudio/unicornstudio.js`), then `UnicornStudio.init()`. In React, use the community `unicornstudio-react` package (`<UnicornScene projectId scale dpi fps lazyLoad production />`). Defaults are scale 1, dpi 1.5 and fps 60. Lower `scale` to 0.5–0.8 and `dpi` to 1 on weak devices.
- **Lesson:** this is the fastest route to a bespoke, art-directed hero when you have a designer. Always lazy-load it and give it a poster fallback.

### Paper Shaders (shaders.paper.design)
"Ultra fast zero-dependency shaders", by Paper. Available as React components (`@paper-design/shaders-react`) or as vanilla GLSL through `ShaderMount` (`@paper-design/shaders`).
- **Shaders:** mesh gradient, static mesh/radial gradient, grain gradient, dithering, image dithering, halftone dots, halftone CMYK, paper texture, fluted glass, water, lens distortion, heatmap, liquid metal (logo/shape mask with RGB dispersion), gem smoke, dot orbit, dot grid, warp, spiral, swirl, waves, neuro noise, perlin, simplex, voronoi, pulsing border, metaballs, color panels, smoke ring, god rays.
- **Engineering:**
  - `ShaderMount` stops rAF entirely when `speed = 0` (static art costs nothing) and pauses automatically when the tab is hidden or the element is off-screen.
  - Its default pixel cap is `maxPixelCount` = 1920×1080×4.
  - Every shader shares sizing params (`fit` none/contain/cover, `scale`, `rotation`, `offsetX/Y`, `originX/Y`, `worldWidth/Height`).
  - Example: `MeshGradient` takes `colors[≤10]`, `distortion`, `swirl`, `grainMixer`, `grainOverlay` and `speed`.
- **Lesson:** this is the default choice for gradient and texture backgrounds in React. Static mode (`speed={0}`) gives premium texture at zero runtime cost.

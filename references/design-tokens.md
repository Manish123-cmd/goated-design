# Design tokens & flavors

Always write tokens before components. Every flavor uses the same token names so components are portable.

```css
:root {
  /* color */
  --bg: ;          /* page canvas */
  --surface: ;     /* cards, panels */
  --surface-2: ;   /* raised / hover */
  --line: ;        /* 1px borders */
  --ink: ;         /* primary text */
  --ink-2: ;       /* secondary text */
  --ink-3: ;       /* tertiary / meta */
  --accent: ;      /* ONE loud color, used sparingly (CTA, highlights, cursor) */
  --accent-ink: ;  /* text on accent */
  --support: ;     /* optional second hue for charts/illustration only */

  /* type */
  --font-display: ;
  --font-text: ;
  --font-mono: ;
  --step--1: clamp(0.83rem, 0.8rem + 0.15vw, 0.9rem);
  --step-0:  clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1:  clamp(1.25rem, 1.1rem + 0.6vw, 1.6rem);
  --step-2:  clamp(1.6rem, 1.3rem + 1.4vw, 2.4rem);
  --step-3:  clamp(2.2rem, 1.6rem + 3vw, 4rem);
  --step-4:  clamp(3rem, 1.8rem + 6vw, 7rem);
  --step-5:  clamp(4rem, 2rem + 10vw, 12rem);   /* footer wordmark / mega hero */
  --tracking-tight: -0.045em;

  /* shape & space */
  --radius-sm: 10px; --radius: 20px; --radius-lg: 32px; --radius-pill: 999px;
  --section-y: clamp(96px, 14vw, 200px);
  --gutter: clamp(20px, 4vw, 48px);
  --maxw: 1320px;

  /* motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);      /* expo.out */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-fast: 180ms; --dur: 400ms; --dur-slow: 900ms;
}
```

## Flavors

Pick one per project. Name it in a comment at the top of the CSS.

**The logo decides the colours.** A flavor sets the type scale, radii, layout, elevation and motion character. Its colour values are only a fallback for when there is no logo yet. Once the logo exists, replace the flavor's colour tokens with the output of `node scripts/palette.mjs "<logo hex>"` (see `brand-identity.md`), and add the footer tokens from the same output.

### 1. Acid Noir — dev tools, AI infra, component libraries
Inspired by: Skiper UI, Vengeance UI, 21st.dev, ThreeUI.
```
--bg #0A0A0B  --surface #121214  --surface-2 #1A1A1D  --line rgba(255,255,255,.08)
--ink #F4F4F2 --ink-2 #A1A1A6 --ink-3 #6B6B70
--accent #D7FF5E  --accent-ink #0A0A0B  --support #7C9CFF
Display: "Bricolage Grotesque" 700 | Text: "Inter Tight" 400/500 | Mono: "JetBrains Mono"
Radii 12/20/28/999 · 3D: liquid-metal shader or point-cloud globe
```

### 2. Soft Lab — friendly SaaS, AI agents, consumer apps
Inspired by: Bloop, Kantix.
```
--bg #FFFFFF  --surface #F4F6F2  --surface-2 #EAEEE6  --line #E2E6DD
--ink #0B0F0C --ink-2 #3E4A40 --ink-3 #7A857C
--accent #D7FF5E  --accent-ink #0B0F0C
pastel cards: #E9FFB0 (lime) #C8F5EC (mint) #FFE1D4 (peach)
Display: "Wix Madefor Display" 500, tracking -0.055em | Mono: "Fragment Mono"
Radii 16/24/28/999 · 3D: soft blob / mascot, floating UI chips
```

### 3. Editorial Paper — studios, portfolios, agencies, luxury
```
--bg #F2EFE8  --surface #E9E5DC  --line #D6D0C3
--ink #151412 --ink-2 #55514A --ink-3 #8C867B
--accent #FF4D1C (vermilion)  --accent-ink #F2EFE8
Display: "Instrument Serif" 400 (+ italic for emphasis words) | Text: "Inter Tight" | Mono: "IBM Plex Mono"
Radii 0/4/999 (sharp) · 3D: image planes with shader distortion on hover/scroll
```

### 4. Chrome Night — fintech, crypto, hardware, automotive
```
--bg #06070A  --surface #0E1117  --line rgba(160,190,255,.12)
--ink #E8EEF8 --ink-2 #8B96A8
--accent #5B8CFF  --support #B8FFF0
Display: "Geist" 600, uppercase eyebrow in "Geist Mono"
Radii 14/22/999 · 3D: chrome raymarched object, Fresnel rim, star field
```

### 5. Signal Bright — consumer, events, music, Gen-Z brands
```
--bg #FFF7EB  --surface #FFFFFF  --line #1A1A1A (2px, deliberate)
--ink #111111 --accent #FF5CA8 --support #3D5AFE --extra #FFD23F
Display: "Unbounded" 800 | Text: "DM Sans"
Radii 24/40/999 · hard drop shadows `6px 6px 0 var(--ink)` · 3D: bouncy toon objects
```

### 6. Data Calm — dashboards, analytics, B2B apps
Inspired by: Bklit UI, Watermelon UI.
```
light: --bg #FAFAF9 --surface #FFFFFF --line #E7E5E4 --ink #1C1917 --ink-2 #57534E
dark:  --bg #141414 --surface #1C1C1C --line #2A2A2A --ink #EDEDED --ink-2 #A3A3A3
--chart-1 #4F7CFF --chart-2 #22C3A6 --chart-3 #F5A524 --chart-4 #E5484D
Text: "Geist" / "Inter Tight", numbers `font-variant-numeric: tabular-nums`
Motion: line-draw on enter, count-up KPIs, crosshair tooltips; no 3D in the app shell (keep it for the marketing page)
```

### 7. Ember Console — portfolios, freelancers, studios (dashboard-style)
Inspired by: Horizon X.
```
--bg #0C0C0C  --surface rgba(23,22,22,.7)  --surface-2 rgba(255,255,255,.07)  --line rgba(255,255,255,.08)
sidebar #050505
--ink #FFFFFF --ink-2 #5D5A59 (warm grey) --ink-3 #706D6C
--accent #FE6A3B  --accent-glow rgba(255,95,46,.3)  --status #3DDC84 (available dot)
Display: "Manrope" 600 (h1 48px, normal tracking) | Text: "Inter"
Radii 4/8/12/20 + 100px pills · Layout: fixed left sidebar + scrolling content
3D: starfield canvas behind the sidebar, orange corner glow; Figma-style selection frame on the portrait
```

### 8. Ledger Mono — dev tools, AI SDKs, docs-heavy products
Inspired by: Cult UI's "Clean Modern Ledger" spec.
```
light: --bg #FAFAFA (bands) / #FFFFFF (app)  --surface #FFFFFF  --muted #F5F5F5  --ink #171717 --ink-2 #666666 --line #EBEBEB
dark:  --bg #0A0A0A  --surface #1F1F1F  --ink #EDEDED --ink-2 #A1A1A1 --line rgba(255,255,255,.1)
--accent = ink (CTAs are ink pills). Colour lives only in artwork.
Display: "Geist" 450 (never bold) + ONE pixel accent per section ("Geist Pixel" / a pixel font) | Mono: "Geist Mono" 10px uppercase eyebrows
Radii 24–32px squircles, no borders; elevation = soft shadows (0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.08))
Texture: static Paper `Dithering` (speed 0) at 14–25% opacity. Dither + halftone + pixel type together or not at all.
Motion: soft shadow lift on hover, `active:scale(.99)`; never `transition: all`
```

### 9. Prism Night — AI launches, dev-tool heroes (use with care)
Inspired by: Aceternity UI, Magic UI, React Bits defaults.
```
--bg #000000 / #050507  --surface #0B0B0F  --line rgba(255,255,255,.1)
--ink #FAFAFA --ink-2 #A3A3A3
--accent #7C5CFF (beam start)  --support #22D3EE (beam end)  — gradients only on beams/borders, never on body surfaces
Display: "Inter Display" / "Geist" 600 | Mono: "Geist Mono"
Signature: Background Beams / Lamp / Spotlight + border beams + shiny text
```
Warning: this is the most copied look on the web right now. Only use it when the brand already owns violet or cyan. Otherwise take the *techniques* (beams, spotlight, border light) and recolour them into another flavor.

## Effect budget (applies to every flavor)
- **One** animated background per viewport. Never stack a shader + particles + beams.
- **At most two** entrance text styles per page (for example: char-rise for h1 and line-reveal for h2; blur-fade for paragraphs counts as a quiet third) plus **one** looping text effect (word rotate *or* shimmer *or* scramble).
- **One** border-light effect (beam/shine/glow) per page, on the element you most want clicked.
- **One** cursor-driven effect per section.
- Static textures (grain, dither at `speed: 0`, dot grids) don't count against the budget.

## Rules
- Accent coverage ≤ 5% of the viewport. If everything is lime, nothing is.
- Never pure `#000` text on pure `#fff`: tint the ink toward the accent hue.
- Use `oklch()` when generating tints: keep L/C, rotate H for support colors.
- Load fonts with `display=swap` and preconnect; include a metric-compatible fallback stack.
- Dark mode is a flavor swap (`[data-theme="dark"]` re-declares the color tokens only).

# Brand identity: logo first, then colours, then fonts

Every site starts from its logo. Build or collect the logo **before** writing tokens or components. The whole palette comes from it, and the footer uses its opposite colour.

## 1. Get or make the logo

**The user already has a logo:** use it. Ask for the file (SVG is best). Read its main colours from the SVG source or the image, and go to step 2.

**There is no logo:** make one as an inline SVG. It must be done before anything else.

A good logo has:

- **A mark (icon)** that says what the business does in one simple shape: a chef's hat for recipes, a coffee bean for a café, a tooth for a dentist, a leaf for an organic shop. Use 1–3 simple geometric paths. No gradients, no tiny details, no clip-art.
- **A wordmark**, the name set in a font with personality that fits the business (see section 4). It can have a small secondary word under or beside it in the UI sans. For example, "Recipe" in a rounded script with "Finder" in a small sans underneath.
- **At most two colours**: one main brand colour and one lighter or darker partner of the same hue. Nothing else.
- **Readability at 24px.** Test the mark alone at favicon size. If it turns into a blob, simplify it.

Ship these files:

```
assets/logo/logo.svg        full logo (mark + wordmark), used in the navbar
assets/logo/logo-mark.svg   mark only, used for favicon, mobile nav, loaders
assets/logo/logo-mono.svg   one-colour version (currentColor), used in the footer and on photos
favicon.svg                 <link rel="icon" href="favicon.svg" type="image/svg+xml">
```

Logo SVG rules:

- Set a `viewBox`, with no fixed `width`/`height` inside the file, and use `role="img"` plus a `<title>` that holds the brand name.
- Outline the wordmark text into paths, or load its font on the page. A live `<text>` with an unloaded font breaks.
- Colours use `fill="var(--brand)"` when inline, or hard-coded hex in the standalone file, matching the tokens exactly.
- In the navbar, the logo is a link to `/` with `aria-label="<Brand> home"`.

When you can, show the user the logo (render it or open it in a browser) and get a quick OK before building the rest. Every colour on the site depends on it.

Example mark for a recipe site (chef's hat):

```svg
<svg viewBox="0 0 48 48" role="img" xmlns="http://www.w3.org/2000/svg">
  <title>Recipe Finder</title>
  <path fill="#F3E3A0" d="M14 30c-5 0-8-4-8-8s3.5-8 8-8c1-5 5-8 10-8s9 3 10 8c4.5 0 8 3.5 8 8s-3 8-8 8z"/>
  <rect x="14" y="30" width="20" height="9" rx="2" fill="#2E7D32"/>
</svg>
```

## 2. Build the palette from the logo

Run the helper with the logo's main colour (and an optional second colour):

```bash
node scripts/palette.mjs "#2E7D32"            # main brand colour
node scripts/palette.mjs "#2E7D32" "#8BC34A"  # main + logo partner colour
```

It prints ready-to-paste `:root` tokens and a contrast report. The mapping is:

| Token | Comes from | Used for |
|---|---|---|
| `--brand` | the logo's main colour | links, active nav dot, icons, highlights |
| `--brand-strong` | brand, darkened until white text passes 4.5:1 | primary buttons ("Sign up"), hover states |
| `--brand-soft` | brand at very high lightness | chips, selected rows, subtle backgrounds |
| `--brand-2` | the logo's second colour (if any) | illustrations, badges, small accents only |
| `--bg` | brand hue, almost no saturation, 97–98% lightness | the page canvas (a warm off-white tinted by the brand, never pure `#fff`) |
| `--surface` | `--bg` a step lighter | cards, the navbar pill |
| `--ink`, `--ink-2`, `--ink-3` | brand hue, very dark, low saturation | text (never pure black) |
| `--footer-bg`, `--footer-ink`, `--footer-accent` | the **opposite** colour of the brand (section 3) | the footer only |

Rules:

- The logo colour **is** the accent. Do not add an unrelated accent from a flavor. The flavor from `design-tokens.md` still decides type scale, radii, layout and motion, but its colours are replaced by the logo palette.
- The brand colour covers at most about 5–10% of any screen: the CTA, the active indicator, a few highlights. Large areas use `--bg`, `--surface` and `--brand-soft`.
- Every text/background pair must pass 4.5:1 (body text) or 3:1 (large text, icons). `palette.mjs` checks the main pairs; check any new pair you invent.
- For a dark theme, keep the same hues and re-declare only the colour tokens under `[data-theme="dark"]`.

## 3. Footer: the logo's opposite colour

The footer is the one place that uses the **complementary colour** of the logo: the brand hue rotated 180° on the colour wheel. Green becomes plum or magenta, blue becomes orange, red becomes teal. This gives the page a strong, deliberate ending that still belongs to the brand.

How to apply it:

1. Take the brand hue and add 180° (`palette.mjs` does this and prints the exact complement hex).
2. Keep the hue. Adjust lightness (usually darker) until the footer text passes 4.5:1. The script does this automatically: `--footer-bg` is the contrast-safe version, and the raw complement is printed for reference.
3. Footer text uses `--footer-ink` (a near-white tinted with the same hue). Links and the footer CTA can use `--footer-accent`, a light version of the **brand** colour, so the logo colour still appears on top of its opposite.
4. Use the one-colour logo (`logo-mono.svg` with `currentColor`) in the footer, never the full-colour logo on the complementary background.

The complement appears **only** in the footer (and at most a 1–2px top edge or a curved divider leading into it). Never use it for buttons or text elsewhere on the page.

## 4. Fonts

Use three roles:

| Role | Use | Good choices |
|---|---|---|
| **UI and body** (`--font-text`) | navbar, buttons, body copy, forms | **Outfit** (default), Plus Jakarta Sans, DM Sans, Manrope. These are clean, geometric and friendly sans faces with open shapes, 400/500/600 weights |
| **Headings** (`--font-display`) | h1–h3 | the same family at 600–700 with tight tracking, or a display face that fits the flavor (Bricolage Grotesque, Instrument Serif, Unbounded) |
| **Logo wordmark** (`--font-logo`) | the brand name in the logo only | chosen for the business: a rounded script for food, cafés, bakeries and lifestyle (Pacifico, Leckerli One, Grand Hotel); a geometric sans for tech (Outfit 700, Space Grotesk); a serif for law, finance and luxury (Fraunces, DM Serif Display) |

Navbar typography (matches the reference navbar):

- Links: `--font-text` at 500 weight, 15–16px, no uppercase, normal tracking. Inactive links use `--ink-2`; the active link uses `--ink`.
- Buttons: `--font-text` at 600 weight, 15–16px.
- The script logo font is used **only** in the wordmark. Never use it for headings or body text.

Load fonts with `preconnect` and `display=swap`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Pacifico&display=swap" rel="stylesheet">
```

```css
:root {
  --font-text: "Outfit", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", ui-sans-serif, system-ui, sans-serif;
  --font-logo: "Pacifico", "Outfit", cursive;
}
```

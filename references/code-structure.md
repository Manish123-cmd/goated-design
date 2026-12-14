# Code and folder structure

A studio-grade site is also clean to open in an editor. Design quality and code quality are judged together.

## Folder layout (plain HTML/CSS/JS sites)

```
my-site/
├── index.html
├── recipes.html              one HTML file per page
├── login.html
├── favicon.svg
├── css/
│   ├── tokens.css            :root tokens from scripts/palette.mjs + type, radius, motion tokens
│   ├── base.css              reset, typography, links, focus styles, utilities
│   ├── components.css        navbar, buttons, cards, forms, footer
│   └── pages.css             page- and section-specific styles
├── js/
│   ├── main.js               entry point: imports or starts the features below
│   ├── nav.js                navbar dot, hide on scroll, mobile sheet
│   ├── motion.js             GSAP, ScrollTrigger and Lenis setup and reveals
│   ├── hero-3d.js            WebGL / Three.js scene (if any)
│   └── api.js                fetch helpers, auth calls (if any)
└── assets/
    ├── logo/                 logo.svg, logo-mark.svg, logo-mono.svg
    ├── img/                  photos (hero-pasta-table.jpg, hero-pasta-table.avif)
    ├── icons/                SVG icons not loaded from an icon library
    ├── fonts/                self-hosted .woff2 files (if not using Google Fonts)
    └── CREDITS.md            image sources, authors, licences
```

A one-page site may use a single `css/style.css` (tokens at the top) and a single `js/main.js`. Split them into the files above once either passes about 400 lines or the site has more than one page.

For React, Next.js, Angular, Vue or Svelte, follow the framework's conventions: one component per file, styles next to their component (CSS Modules, a `.css` or `.scss` file per component, or Tailwind classes), shared tokens in one global stylesheet, and images in `public/assets/img/` (React, Next, Vite) or `src/assets/img/` (Angular).

## Rules

- **Separate HTML, CSS and JS.** No `<style>` blocks, no `style="…"` attributes, no inline `<script>` code and no `onclick="…"` handlers in HTML. The only allowed inline items are a JSON-LD block, an import map, or a one-line theme or `no-js` switch, and even those are better as files.
- **Link files properly.** Stylesheets go in `<head>`. Scripts go at the end of `<body>` or in `<head>` with `defer`; ES modules use `<script type="module" src="js/main.js">`. Use relative paths (`css/base.css`, `assets/img/hero.jpg`), not paths starting with `/`, so the site also works from a subfolder (for example, GitHub Pages).
- **Every image, logo, icon and font file lives under `assets/`.** Nothing loose in the project root except `index.html`, other page files and `favicon.svg`. Remote images used during prototyping must be downloaded into `assets/img/` before the site is finished.
- **Readable, formatted code.** One CSS declaration per line, 2-space indentation, a blank line between rules and between functions. Never ship minified or crammed one-line CSS or JS as source code; minification is a build step. If Prettier is available, run it (`npx prettier --write .`).
- **Few comments.** Code should explain itself through names. Use at most a short section label (`/* Navbar */`, `// Hero intro`) and a comment only where the *why* isn't obvious. No commented-out code, no tutorial-style explanations, no banner comments.
- **Clear names.** Files in kebab-case (`hero-3d.js`, `recipe-card.css`). Classes follow a simple block-element-modifier pattern (`.nav`, `.nav__links`, `.btn--brand`). JS uses descriptive camelCase (`moveActiveDot`, not `fn2`).
- **Small JS functions with one job each.** Query DOM elements once, guard for missing elements (`if (!nav) return;`), and keep animation setup in its own module.
- **No secrets in frontend files.** API keys and secrets belong on the server in environment variables (see `security.md`). Keep a `.gitignore` that excludes `node_modules/`, `.env`, `dist/` and OS files.
- **Previewing:** pages that use ES modules (`type="module"`) must be served, not opened as files. Use `npx serve .` or `python -m http.server 8000` and open `http://localhost:8000`.

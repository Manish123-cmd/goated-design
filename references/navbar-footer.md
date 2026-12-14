# Navbar and footer

Every site gets this navbar and this footer. Both use the logo palette from `brand-identity.md`.

## Navbar: the floating pill

The reference look is a light, rounded bar floating near the top of the page:

```
 ╭──────────────────────────────────────────────────────────────╮
 │  [logo]        Home     Recipes            Log in  [Sign up]  │
 │                  •                                             │
 ╰──────────────────────────────────────────────────────────────╯
```

Anatomy:

| Part | Spec |
|---|---|
| Container | `position: fixed`, 12–16px from the top, centred, `width: min(100% - 32px, 1120px)`. Background `--surface` at 85–92% opacity with `backdrop-filter: blur(14px)`, a 1px `--line` border, `border-radius: 18px` (rounded rectangle, not a full pill) and one soft shadow `0 6px 24px -12px rgb(0 0 0 / .18)`. Padding 10px 12px 10px 20px, height 60–68px |
| Logo | Left side, 36–44px tall, a link to `/` with `aria-label="<Brand> home"` |
| Links | 2–5 page links in the middle, `--font-text` 500 at 15–16px. Inactive: `--ink-2`. Active: `--ink`, with `aria-current="page"` |
| Active dot | A 6px circle in `--brand-on-bg`, centred 6–8px below the active link. It **slides** to whichever link is hovered or focused and slides back on leave |
| Log in | A plain text link in `--ink` 500 weight, with an underline that grows on hover. Shown only when the site has accounts |
| Primary button | "Sign up" (or the site's main action: "Book a table", "Get a quote"). Solid `--brand-strong`, white 600-weight text, `border-radius: 10px`, height 42–44px, padding 0 20px. Hover: a slightly darker shade and a 1px lift. Active: `scale(.97)` |
| Mobile (< 860px) | Links and "Log in" move into a menu sheet opened by a 44×44 burger button. The primary button stays visible |
| Scroll behaviour | Hides on scroll down (after 120px), shows again on scroll up, and becomes more compact (8px less height) after leaving the top |

### HTML

```html
<header class="nav" data-nav>
  <a class="nav__logo" href="/" aria-label="Recipe Finder home">
    <img src="assets/logo/logo.svg" alt="" width="132" height="40">
  </a>
  <nav class="nav__links" aria-label="Main">
    <a href="/" aria-current="page">Home</a>
    <a href="/recipes">Recipes</a>
    <span class="nav__dot" aria-hidden="true"></span>
  </nav>
  <div class="nav__actions">
    <a class="nav__login" href="/login">Log in</a>
    <a class="btn btn--brand" href="/signup">Sign up</a>
    <button class="nav__burger" aria-expanded="false" aria-controls="nav-sheet" aria-label="Open menu"><span></span><span></span></button>
  </div>
</header>
<div class="nav-sheet" id="nav-sheet" hidden>
  <a href="/" aria-current="page">Home</a>
  <a href="/recipes">Recipes</a>
  <a href="/login">Log in</a>
</div>
```

### CSS

```css
.nav {
  position: fixed; z-index: 50; top: 14px; left: 50%; translate: -50% 0;
  width: min(100% - 32px, 1120px); height: 64px;
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
  padding: 10px 12px 10px 20px;
  background: color-mix(in srgb, var(--surface) 88%, transparent);
  backdrop-filter: blur(14px) saturate(140%);
  border: 1px solid var(--line); border-radius: 18px;
  box-shadow: 0 6px 24px -12px rgb(0 0 0 / .18);
  font-family: var(--font-text);
  transition: transform .5s var(--ease-out), height .35s var(--ease-out), box-shadow .35s;
}
.nav.is-compact { height: 56px; box-shadow: 0 10px 30px -14px rgb(0 0 0 / .25); }
.nav.is-hidden { transform: translateY(calc(-100% - 20px)); }
.nav__logo img { display: block; height: 40px; width: auto; }

.nav__links { position: relative; display: flex; gap: clamp(20px, 3vw, 44px); }
.nav__links a {
  position: relative; padding: 8px 2px; font-weight: 500; font-size: 16px;
  color: var(--ink-2); text-decoration: none; transition: color .2s;
}
.nav__links a:hover, .nav__links a[aria-current="page"] { color: var(--ink); }
.nav__dot {
  position: absolute; left: 0; bottom: -6px; width: 6px; height: 6px; border-radius: 50%;
  background: var(--brand-on-bg); pointer-events: none;
  transform: translateX(var(--dot-x, 0)); opacity: var(--dot-o, 0);
  transition: transform .45s var(--ease-out), opacity .2s;
}

.nav__actions { display: flex; align-items: center; gap: 22px; }
.nav__login { position: relative; font-weight: 500; color: var(--ink); text-decoration: none; }
.nav__login::after { content: ""; position: absolute; inset: auto 0 -3px; height: 1.5px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .35s var(--ease-out); }
.nav__login:hover::after { transform: scaleX(1); transform-origin: left; }

.btn--brand {
  display: inline-flex; align-items: center; height: 44px; padding: 0 20px;
  border-radius: 10px; background: var(--brand-strong); color: #fff;
  font: 600 16px/1 var(--font-text); text-decoration: none;
  transition: background-color .2s, transform .2s var(--ease-out), box-shadow .2s;
}
.btn--brand:hover { background: color-mix(in srgb, var(--brand-strong) 85%, black); transform: translateY(-1px); box-shadow: 0 8px 18px -10px var(--brand-strong); }
.btn--brand:active { transform: scale(.97); }

.nav__burger { display: none; width: 44px; height: 44px; border: 0; background: none; border-radius: 10px; }
@media (max-width: 860px) {
  .nav__links, .nav__login { display: none; }
  .nav__burger { display: grid; place-content: center; gap: 5px; }
  .nav__burger span { width: 20px; height: 2px; background: var(--ink); border-radius: 2px; transition: transform .3s var(--ease-out); }
  .nav__burger[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
  .nav__burger[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
}
.nav-sheet {
  position: fixed; z-index: 49; top: 86px; left: 16px; right: 16px; padding: 12px;
  display: grid; gap: 4px; background: var(--surface); border: 1px solid var(--line); border-radius: 18px;
  box-shadow: 0 20px 40px -20px rgb(0 0 0 / .3);
}
.nav-sheet[hidden] { display: none; }
.nav-sheet a { padding: 14px 12px; border-radius: 10px; font: 500 17px var(--font-text); color: var(--ink); text-decoration: none; }
.nav-sheet a[aria-current="page"] { background: var(--brand-soft); }
@media (prefers-reduced-motion: reduce) { .nav, .nav__dot, .btn--brand { transition: none; } }
```

Put the CSS in `css/components.css` and the JS in `js/nav.js` (see `code-structure.md`). Never inline them in the HTML.

### JS (sliding dot, hide on scroll, mobile sheet)

```js
const nav = document.querySelector("[data-nav]");
const links = [...nav.querySelectorAll(".nav__links a")];
const dot = nav.querySelector(".nav__dot");
const active = links.find((a) => a.getAttribute("aria-current") === "page");
const burger = nav.querySelector(".nav__burger");
const sheet = document.getElementById("nav-sheet");

function moveDot(el) {
  if (!el) return dot.style.setProperty("--dot-o", 0);
  const x = el.offsetLeft + el.offsetWidth / 2 - dot.offsetWidth / 2;
  dot.style.setProperty("--dot-x", `${x}px`);
  dot.style.setProperty("--dot-o", 1);
}
links.forEach((a) => {
  a.addEventListener("pointerenter", () => moveDot(a));
  a.addEventListener("focus", () => moveDot(a));
});
nav.querySelector(".nav__links").addEventListener("pointerleave", () => moveDot(active));
addEventListener("resize", () => moveDot(active));
document.fonts.ready.then(() => moveDot(active));

let lastY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("is-compact", y > 24);
  nav.classList.toggle("is-hidden", y > 120 && y > lastY && sheet.hidden); // never hide while the menu is open
  lastY = y;
}, { passive: true });

burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  burger.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  sheet.hidden = open;
  if (!open) sheet.querySelector("a").focus();
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { burger.click(); burger.focus(); } });
```

In React or Angular, use the same markup and CSS. Set `aria-current` from the router's active route (`NavLink` in React Router, `routerLinkActive` with `ariaCurrentWhenActive="page"` in Angular), and run the dot logic in an effect after the route changes.

If the site has **no accounts**, drop "Log in" and make the button the main action ("Book now", "Order", "Contact us").

When the user is **logged in**, replace "Log in" and "Sign up" with an avatar button (36px circle, initials on `--brand-soft`) that opens a small menu with the account page and "Log out".

## Footer: the logo's opposite colour

The footer is always present. Its background is the **complementary colour of the logo** (`--footer-bg` from `scripts/palette.mjs`), so the page ends on a strong, deliberate colour block.

Structure, top to bottom:

1. **Closing CTA row:** one short line ("Find your next dinner in 30 seconds.") and one button in `--footer-accent` with `--footer-bg` text.
2. **Columns:** the one-colour logo plus a one-line description; then 2–4 link columns (Explore, Company, Help, Legal); then a newsletter or contact block if the site needs one.
3. **Mega wordmark:** the brand name in `--font-logo` or `--font-display` at `--step-5`, clipped at the bottom edge, in `--footer-ink` at 8–12% opacity. It rises into place on scroll.
4. **Legal row:** © year and brand, privacy and terms links, social icons (Lucide or Simple Icons, 20px, `aria-label` on each link), and a "Back to top" button.

```html
<footer class="footer">
  <div class="footer__cta">
    <p>Find your next dinner in 30 seconds.</p>
    <a class="btn btn--footer" href="/recipes">Browse recipes</a>
  </div>
  <div class="footer__grid">
    <div><img src="assets/logo/logo-mono.svg" alt="Recipe Finder" height="40"><p>Recipes you can actually cook tonight.</p></div>
    <nav aria-label="Explore"><h2>Explore</h2><a href="/recipes">All recipes</a><a href="/recipes?tag=quick">Under 30 min</a></nav>
    <nav aria-label="Help"><h2>Help</h2><a href="/faq">FAQ</a><a href="/contact">Contact</a></nav>
  </div>
  <p class="footer__wordmark" aria-hidden="true">Recipe Finder</p>
  <div class="footer__legal"><span>© 2026 Recipe Finder</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="#top">Back to top ↑</a></div>
</footer>
```

```css
.footer { background: var(--footer-bg); color: var(--footer-ink); padding: clamp(64px, 9vw, 120px) var(--gutter) 28px; overflow: hidden; border-radius: 28px 28px 0 0; margin-top: var(--section-y); }
.footer a { color: var(--footer-ink-2); text-decoration: none; transition: color .2s; }
.footer a:hover { color: var(--footer-accent); }
.footer h2 { font: 600 14px/1 var(--font-text); color: var(--footer-ink); margin: 0 0 16px; }
.footer__cta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; padding-bottom: 48px; border-bottom: 1px solid color-mix(in srgb, var(--footer-ink) 15%, transparent); font: 600 var(--step-2)/1.1 var(--font-display); }
.btn--footer { display: inline-flex; align-items: center; height: 48px; padding: 0 24px; border-radius: 12px; background: var(--footer-accent); color: var(--footer-bg) !important; font: 600 16px var(--font-text); }
.footer__grid { display: grid; grid-template-columns: 2fr repeat(auto-fit, minmax(140px, 1fr)); gap: 40px; padding-block: 48px; }
.footer__grid nav { display: grid; gap: 10px; align-content: start; }
.footer__wordmark { margin: 0; font: 400 var(--step-5)/.8 var(--font-logo); color: color-mix(in srgb, var(--footer-ink) 10%, transparent); white-space: nowrap; translate: 0 18%; }
.footer__legal { display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; padding-top: 20px; font-size: 14px; color: var(--footer-ink-2); }
@media (max-width: 700px) { .footer__grid { grid-template-columns: 1fr 1fr; } .footer__grid > div:first-child { grid-column: 1 / -1; } }
```

Footer motion (GSAP): the wordmark rises from `yPercent: 40` to `0`, scrubbed over the last 300px of scroll. Columns fade up with a 0.08s stagger when the footer enters. Skip both under `prefers-reduced-motion`.

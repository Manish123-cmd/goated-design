# GSAP motion recipes

GSAP 3.13+ is free for commercial use, including every former "Club" plugin (SplitText, ScrollSmoother, Flip, DrawSVG, MorphSVG, CustomEase…). Current: 3.15.x.

## Setup

### Plain HTML (CDN)
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3/dist/lenis.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lenis@1.3/dist/lenis.css">
```

### npm / React
```bash
npm i gsap @gsap/react lenis
```
```ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
```

### Lenis ↔ ScrollTrigger sync (always)
```js
gsap.registerPlugin(ScrollTrigger, SplitText);
const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```

### Reduced motion + breakpoints (wrap everything)
```js
const mm = gsap.matchMedia();
mm.add({
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 900px)",
}, (ctx) => {
  const { motion, desktop } = ctx.conditions;
  if (!motion) { gsap.set("[data-reveal]", { opacity: 1, y: 0 }); return; }
  // ...all recipes here; pinned/horizontal ones only if desktop
});
```
Also: skip Lenis when reduced motion is on.

### No-flash rule
Hide only what JS will reveal, and only when JS runs:
```html
<html class="no-js"> <script>document.documentElement.classList.replace('no-js','js')</script>
```
```css
.js [data-reveal] { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .js [data-reveal] { opacity: 1; } }
```

## Recipes

### split-chars-intro (hero headline)
```js
SplitText.create(".hero-title", {
  type: "chars,words,lines", mask: "lines", autoSplit: true,
  onSplit(self) {
    return gsap.from(self.chars, {
      yPercent: 110, rotate: 6, opacity: 0,
      duration: 1.1, ease: "expo.out", stagger: 0.025, delay: 0.15,
    });
  },
});
```
`autoSplit` re-splits on font load/resize; returning the tween lets SplitText revert/re-run it. SplitText adds `aria-label` to the parent automatically (`aria: "auto"`).

### split-lines-reveal (section headings on scroll)
```js
gsap.utils.toArray("[data-split]").forEach((el) => {
  SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true,
    onSplit: (s) => gsap.from(s.lines, { yPercent: 100, duration: 0.9, ease: "power4.out", stagger: 0.08,
      scrollTrigger: { trigger: el, start: "top 85%" } }) });
});
```

### batch-reveal (cards, list items)
```js
gsap.set("[data-reveal]", { y: 40, opacity: 0 });
ScrollTrigger.batch("[data-reveal]", {
  start: "top 88%",
  onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
});
```

### pin-steps (how it works)
```js
const steps = gsap.utils.toArray(".step");
const tl = gsap.timeline({
  scrollTrigger: { trigger: ".steps", start: "top top", end: () => "+=" + steps.length * 100 + "%", scrub: 0.6, pin: true, anticipatePin: 1 },
});
steps.forEach((s, i) => {
  if (i) tl.from(s, { yPercent: 30, opacity: 0, duration: 1 }, i);
  if (i < steps.length - 1) tl.to(s, { opacity: 0.15, scale: 0.96, duration: 1 }, i + 1);
});
tl.fromTo(".steps-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: steps.length }, 0);
```

### horizontal-scroll
```js
const track = document.querySelector(".h-track");
const hTween = gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth), ease: "none",
  scrollTrigger: { trigger: ".h-section", start: "top top", end: () => "+=" + (track.scrollWidth - window.innerWidth),
    pin: true, scrub: 1, invalidateOnRefresh: true },
});
gsap.utils.toArray(".h-card img").forEach((img) =>
  gsap.fromTo(img, { xPercent: -10 }, { xPercent: 10, ease: "none",
    scrollTrigger: { trigger: img.parentElement, containerAnimation: hTween, start: "left right", end: "right left", scrub: true } }));
```

### scrub-scale-media (hero video/product frame)
```js
gsap.fromTo(".media-frame", { scale: 0.85, borderRadius: 48 }, { scale: 1, borderRadius: 16, ease: "none",
  scrollTrigger: { trigger: ".media-frame", start: "top 90%", end: "top 20%", scrub: true } });
```

### parallax (data attribute driven)
```js
gsap.utils.toArray("[data-speed]").forEach((el) => {
  gsap.to(el, { yPercent: () => -100 * (parseFloat(el.dataset.speed) - 1), ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
});
```

### scrub-text-highlight (big quote / manifesto)
```js
SplitText.create(".manifesto", { type: "words", onSplit: (s) =>
  gsap.fromTo(s.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".manifesto", start: "top 75%", end: "bottom 45%", scrub: true } }) });
```

### count-up
```js
gsap.utils.toArray("[data-count]").forEach((el) => {
  const end = parseFloat(el.dataset.count), obj = { v: 0 };
  const fmt = new Intl.NumberFormat("en", { maximumFractionDigits: el.dataset.decimals | 0 });
  gsap.to(obj, { v: end, duration: 1.8, ease: "power2.out",
    onUpdate: () => (el.textContent = fmt.format(obj.v)),
    scrollTrigger: { trigger: el, start: "top 85%", once: true } });
});
```

### marquee
```js
gsap.utils.toArray(".marquee__track").forEach((track) => {
  track.append(...[...track.children].map((n) => { const c = n.cloneNode(true); c.setAttribute("aria-hidden", "true"); return c; }));
  const t = gsap.to(track, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
  track.addEventListener("mouseenter", () => gsap.to(t, { timeScale: 0.2, duration: 0.6 }));
  track.addEventListener("mouseleave", () => gsap.to(t, { timeScale: 1, duration: 0.6 }));
});
```

### velocity-skew (subtle, for galleries)
```js
const skewTo = gsap.quickTo(".skew", "skewY", { duration: 0.4, ease: "power3" });
ScrollTrigger.create({ onUpdate: (self) => skewTo(gsap.utils.clamp(-6, 6, self.getVelocity() / -400)) });
```

### magnetic-button
```js
document.querySelectorAll("[data-magnetic]").forEach((el) => {
  const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
  el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect();
    x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3); });
  el.addEventListener("pointerleave", () => { x(0); y(0); });
});
```

### spotlight-card (CSS + 3 lines of JS)
```css
.card { position: relative; isolation: isolate; }
.card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -1; opacity: 0; transition: opacity .3s;
  background: radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklch, var(--accent) 22%, transparent), transparent 60%); }
.card:hover::before { opacity: 1; }
```
```js
document.querySelectorAll(".card").forEach((c) => c.addEventListener("pointermove", (e) => {
  const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }));
```

### nav-compact
```js
ScrollTrigger.create({ start: 80, end: "max", onUpdate: (self) => {
  document.querySelector(".nav").classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 400);
  document.querySelector(".nav").classList.toggle("is-compact", self.scroll() > 80); } });
```

### pointer-parallax (hero objects / floating chips)
```js
const layers = gsap.utils.toArray("[data-depth]");
window.addEventListener("pointermove", (e) => {
  const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
  layers.forEach((l) => gsap.to(l, { x: nx * l.dataset.depth * 40, y: ny * l.dataset.depth * 40, duration: 1, ease: "power3.out", overwrite: "auto" }));
});
```

### flip-layout (filter grids, expanding cards)
```js
const state = Flip.getState(".grid .item");
applyFilter(); // change DOM/classes
Flip.from(state, { duration: 0.6, ease: "power3.inOut", stagger: 0.03, absolute: true,
  onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }),
  onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9 }) });
```

### page-loader (keep under 1.5s)
Counter 0 → 100 in mono + a clip-path wipe `inset(0 0 0 0)` → `inset(0 0 100% 0)`, then start the hero intro in the same timeline. Skip it on repeat visits (`sessionStorage`).

## Recipes learned from the component libraries
These are GSAP/CSS versions of the signature effects in Magic UI, Aceternity, Motion Primitives, React Bits and Cult UI, so you can get them without adding a second runtime.

### blur-fade (Motion Primitives `TextEffect` "fade-in-blur", Magic `Blur Fade`)
```js
SplitText.create(".blur-in", { type: "words", onSplit: (s) =>
  gsap.from(s.words, { opacity: 0, y: 20, filter: "blur(12px)", duration: 0.8, ease: "power3.out", stagger: 0.05,
    scrollTrigger: { trigger: s.elements[0], start: "top 85%" } }) });
```
Use 0.03s stagger per char, 0.05 per word and 0.1 per line. Keep the blur at 8–12px.

### scramble-text (MP Text Scramble, RB Decrypted Text, Aceternity Encrypted Text)
```js
function scramble(el, { duration = 1, chars = "!<>-_\\/[]{}—=+*^?#01" } = {}) {
  const final = el.textContent, o = { p: 0 };
  return gsap.to(o, { p: 1, duration, ease: "none", onUpdate: () => {
    const n = Math.floor(o.p * final.length);
    el.textContent = final.slice(0, n) + [...final.slice(n)].map((c) => c === " " ? " " : chars[(Math.random() * chars.length) | 0]).join("");
  }, onComplete: () => (el.textContent = final) });
}
```
Keep `aria-label` on the element set to the final text.

### word-rotate (MP Text Loop, Magic Word Rotate, Aceternity Flip Words)
```js
const words = gsap.utils.toArray(".rotate-word"); // stacked absolutely in one inline-grid cell
const tl = gsap.timeline({ repeat: -1 });
words.forEach((w, i) => {
  const next = words[(i + 1) % words.length];
  tl.to(w, { yPercent: -100, opacity: 0, filter: "blur(6px)", duration: 0.5, ease: "power3.in" }, "+=2")
    .fromTo(next, { yPercent: 100, opacity: 0, filter: "blur(6px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }, "<0.1");
});
```

### shiny-text (CSS, Magic Animated Shiny Text, MP Text Shimmer)
```css
.shiny { background: linear-gradient(110deg, var(--ink-2) 35%, var(--ink) 50%, var(--ink-2) 65%) 0 0 / 250% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 3.2s linear infinite; }
@keyframes shine { to { background-position: -250% 0; } }
@media (prefers-reduced-motion: reduce) { .shiny { animation: none; color: var(--ink); } }
```

### border-beam (CSS, Magic Border Beam, MP Border Trail)
```css
.beam { position: relative; }
.beam::after { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: conic-gradient(from var(--a), transparent 0 75%, var(--accent) 88%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
  animation: beam 4s linear infinite; }
@property --a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@keyframes beam { to { --a: 360deg; } }
```
Magic UI's own version moves a gradient square along `offset-path: rect(0 auto auto 0 round R)` and masks it to the ring with `mask-composite: intersect`. Use that when you need the beam to keep a constant speed around a long rectangle.

### progressive-blur (Magic / MP Progressive Blur)
```html
<div class="pblur" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
```
```css
.pblur { position: absolute; inset: auto 0 0 0; height: 30%; pointer-events: none; }
.pblur i { position: absolute; inset: 0; }
.pblur i:nth-child(1) { backdrop-filter: blur(1px);  mask: linear-gradient(transparent 0%, #000 20%, #000 40%, transparent 60%); }
.pblur i:nth-child(2) { backdrop-filter: blur(2px);  mask: linear-gradient(transparent 20%, #000 40%, #000 60%, transparent 80%); }
.pblur i:nth-child(3) { backdrop-filter: blur(4px);  mask: linear-gradient(transparent 40%, #000 60%, #000 80%, transparent 100%); }
.pblur i:nth-child(4) { backdrop-filter: blur(8px);  mask: linear-gradient(transparent 60%, #000 80%); }
.pblur i:nth-child(5) { backdrop-filter: blur(16px); mask: linear-gradient(transparent 80%, #000 100%); }
```

### container-scroll (Aceternity Container Scroll Animation)
```js
gsap.fromTo(".device", { rotateX: 24, scale: 1.04, yPercent: 0 }, { rotateX: 0, scale: 1, ease: "none",
  scrollTrigger: { trigger: ".device-wrap", start: "top 85%", end: "top 15%", scrub: true } });
gsap.from(".device-wrap h2", { yPercent: 60, opacity: 0, ease: "none", scrollTrigger: { trigger: ".device-wrap", start: "top 90%", end: "top 40%", scrub: true } });
```
CSS: `.device-wrap { perspective: 1200px } .device { transform-origin: 50% 0; border-radius: 28px; box-shadow: 0 40px 120px -40px rgba(0,0,0,.8) }`.

### tracing-beam (Aceternity Tracing Beam)
```js
const path = document.querySelector(".trace path"), L = path.getTotalLength();
gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".trace-wrap", start: "top 60%", end: "bottom 60%", scrub: true } });
```

### scroll-stack (React Bits Scroll Stack)
Cards with `position: sticky; top: calc(10vh + var(--i) * 24px)`. Scale each one down as the next arrives:
```js
gsap.utils.toArray(".stack-card").forEach((c, i, all) => { if (i === all.length - 1) return;
  gsap.to(c, { scale: 0.92, opacity: 0.5, ease: "none", scrollTrigger: { trigger: all[i + 1], start: "top bottom", end: "top 20%", scrub: true } }); });
```

### animated-beam (Magic Animated Beam — integrations diagram)
Lay out the nodes in HTML, then draw an SVG curve between each pair of node centres and animate a gradient along it:
```js
function beam(svg, a, b, { curve = 40 } = {}) {
  const r = svg.getBoundingClientRect(), A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
  const x1 = A.left + A.width / 2 - r.left, y1 = A.top + A.height / 2 - r.top, x2 = B.left + B.width / 2 - r.left, y2 = B.top + B.height / 2 - r.top;
  const d = `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - curve} ${x2},${y2}`;
  const base = document.createElementNS("http://www.w3.org/2000/svg", "path"); base.setAttribute("d", d); base.setAttribute("class", "beam-base");
  const glow = base.cloneNode(); glow.setAttribute("class", "beam-glow"); svg.append(base, glow);
  const L = glow.getTotalLength(); gsap.set(glow, { strokeDasharray: `${L * 0.18} ${L}` });
  gsap.fromTo(glow, { strokeDashoffset: L * 0.18 }, { strokeDashoffset: -L, duration: 2.4, ease: "power1.inOut", repeat: -1, delay: Math.random() });
}
```
`.beam-base { stroke: var(--line); fill: none } .beam-glow { stroke: var(--accent); stroke-width: 2; fill: none; stroke-linecap: round }`. Recompute on resize.

### tilt-card (MP Tilt, Aceternity 3D Card, RB Tilted Card)
```js
document.querySelectorAll("[data-tilt]").forEach((el) => {
  gsap.set(el, { transformPerspective: 900 });
  const rx = gsap.quickTo(el, "rotateX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(el, "rotateY", { duration: 0.6, ease: "power3" });
  el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - 0.5) * 14); rx(-((e.clientY - r.top) / r.height - 0.5) * 14); });
  el.addEventListener("pointerleave", () => { rx(0); ry(0); });
});
```

### dock (Magic Dock, Aceternity Floating Dock)
```js
const items = gsap.utils.toArray(".dock a");
dock.addEventListener("pointermove", (e) => items.forEach((it) => {
  const r = it.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2));
  gsap.to(it, { scale: gsap.utils.mapRange(0, 140, 1.6, 1, Math.min(d, 140)), duration: 0.25, ease: "power3.out", transformOrigin: "50% 100%" });
}));
dock.addEventListener("pointerleave", () => gsap.to(items, { scale: 1, duration: 0.4 }));
```

### cursor-follower (Magic Smooth Cursor, RB Target Cursor)
```js
if (matchMedia("(pointer: fine)").matches) {
  const c = document.querySelector(".cursor"), x = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" }), y = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); });
  document.querySelectorAll("a, button").forEach((el) => { el.addEventListener("pointerenter", () => gsap.to(c, { scale: 3 })); el.addEventListener("pointerleave", () => gsap.to(c, { scale: 1 })); });
}
```
Never hide the native cursor. The follower decorates it, it doesn't replace it.

### status + selection frame (Horizon X portfolio detail)
A green pulsing dot (`box-shadow: 0 0 0 0 rgba(61,220,132,.6)` keyframed to `0 0 0 8px transparent`) inside a pill saying "Available for new projects". Put a 1px accent rectangle with four 6px square handles at the corners around the portrait, plus a floating name-tag "cursor" that bobs on a `yoyo` tween.

## Motion (framer-motion) cheat-sheet: when a registry component already uses it
| GSAP idea | Motion equivalent |
|---|---|
| `gsap.from(el, {y:20, opacity:0})` on enter | `<motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true, margin:"-10%"}} />` |
| stagger children | parent `variants` with `transition: { staggerChildren: 0.05 }` |
| `quickTo` pointer follow | `useMotionValue` + `useSpring(v, { stiffness: 26.7, damping: 4.1, mass: 0.2 })` (MP Magnetic's loose spring) |
| ScrollTrigger scrub | `const { scrollYProgress } = useScroll({ target, offset: ["start end","end start"] }); useTransform(scrollYProgress, [0,1], [24,0])` |
| Flip | `layout` / `layoutId` (shared-element morphs: MP Morphing Dialog) |
Respect `useReducedMotion()`. Don't wrap a GSAP-pinned section in a Motion layout animation.

## React (Next.js App Router)
```tsx
"use client";
import { useRef } from "react";
import gsap from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger"; import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Reveal({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from("[data-reveal]", { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: scope.current, start: "top 85%" } });
  }, { scope });           // auto-cleanup on unmount, selector text scoped
  return <div ref={scope}>{children}</div>;
}
```
Lenis in React: `import { ReactLenis } from "lenis/react"` wrapping the layout, with `autoRaf: false` and the gsap ticker hook above.

## Rules of thumb
- One `ScrollTrigger.refresh()` after fonts/images load (`document.fonts.ready.then(() => ScrollTrigger.refresh())`).
- Pin only on desktop; on mobile convert pinned sequences to simple stacked reveals.
- `scrub: true` for 1:1, `scrub: 0.5–1` for buttery lag. Use `ease: "none"` for scrubbed tweens.
- Use `gsap.quickTo` for anything driven by pointer events.
- Never put `will-change` on everything; GSAP handles transforms. Add it only to large pinned layers.
- Debug with `markers: true` locally, never ship it.

#!/usr/bin/env node
// Goated Design — build a site palette from the logo colour(s).
// Usage: node scripts/palette.mjs "#2E7D32" ["#8BC34A"]
// Prints :root tokens (brand, surfaces, ink, footer in the logo's complementary colour) and a contrast report.

const [mainHex, secondHex] = process.argv.slice(2);
if (!mainHex) { console.error('Usage: node scripts/palette.mjs "#2E7D32" ["#8BC34A"]'); process.exit(1); }

const parse = (hex) => {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) { console.error(`Not a hex colour: ${hex}`); process.exit(1); }
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();

const rgbToHsl = ([r, g, b]) => {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};
const hslToRgb = ([h, s, l]) => {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
};
const hsl = (h, s, l) => toHex(hslToRgb([h, s, l]));

const lum = (hex) => parse(hex).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

// Darken (or lighten) a hue/saturation until it reaches the target contrast against `against`.
const fit = (h, s, l, against, target, dir = -1) => {
  for (let i = 0; i < 100; i++) {
    const c = hsl(h, s, l);
    if (contrast(c, against) >= target) return c;
    l = Math.min(0.98, Math.max(0.02, l + dir * 0.01));
  }
  return hsl(h, s, l);
};

const brand = toHex(parse(mainHex));
const [H, S, L] = rgbToHsl(parse(brand));
const white = "#FFFFFF";

const bg = hsl(H, Math.min(S, 0.35), 0.975);
const surface = hsl(H, Math.min(S, 0.3), 0.99);
const ink = hsl(H, Math.min(S, 0.25), 0.11);
const ink2 = fit(H, Math.min(S, 0.12), 0.38, bg, 7);
const ink3 = fit(H, Math.min(S, 0.1), 0.5, bg, 4.5);
const line = hsl(H, Math.min(S, 0.2), 0.89);
const brandStrong = fit(H, S, Math.min(L, 0.45), white, 4.5);
const brandSoft = hsl(H, Math.min(S, 0.6), 0.93);
const brandOnBg = fit(H, S, L, bg, 3); // icons, active dot, large text

// Footer: the complementary (opposite) colour of the logo, made contrast-safe.
const CH = (H + 180) % 360;
const complementRaw = hsl(CH, S, L);
const footerInk = hsl(CH, 0.3, 0.96);
const footerBg = fit(CH, Math.max(S, 0.35), Math.min(L, 0.32), footerInk, 7);
const footerInk2 = fit(CH, 0.2, 0.8, footerBg, 4.5, 1);
const footerAccent = fit(H, Math.max(S, 0.5), 0.7, footerBg, 4.5, 1); // the brand colour, light, on its opposite

const brand2 = secondHex ? toHex(parse(secondHex)) : null;

const tokens = [
  `  /* from the logo: ${brand}${brand2 ? ` + ${brand2}` : ""} */`,
  `  --brand: ${brand};`,
  `  --brand-strong: ${brandStrong};   /* primary buttons, white text */`,
  `  --brand-soft: ${brandSoft};     /* chips, selected states */`,
  `  --brand-on-bg: ${brandOnBg};    /* icons / active dot on --bg */`,
  brand2 ? `  --brand-2: ${brand2};        /* logo partner colour: accents only */` : null,
  `  --bg: ${bg};`,
  `  --surface: ${surface};`,
  `  --line: ${line};`,
  `  --ink: ${ink};`,
  `  --ink-2: ${ink2};`,
  `  --ink-3: ${ink3};`,
  `  --accent: var(--brand-strong);`,
  `  --accent-ink: #FFFFFF;`,
  `  /* footer: complement of the logo (hue ${Math.round(H)}° -> ${Math.round(CH)}°, raw ${complementRaw}) */`,
  `  --footer-bg: ${footerBg};`,
  `  --footer-ink: ${footerInk};`,
  `  --footer-ink-2: ${footerInk2};`,
  `  --footer-accent: ${footerAccent};`,
].filter(Boolean);

console.log(`:root {\n${tokens.join("\n")}\n}\n`);

const checks = [
  ["ink on bg", ink, bg, 4.5],
  ["ink-2 on bg", ink2, bg, 4.5],
  ["ink-3 on bg", ink3, bg, 4.5],
  ["white on brand-strong (button)", white, brandStrong, 4.5],
  ["brand-on-bg (icons, dot)", brandOnBg, bg, 3],
  ["footer-ink on footer-bg", footerInk, footerBg, 4.5],
  ["footer-ink-2 on footer-bg", footerInk2, footerBg, 4.5],
  ["footer-accent on footer-bg", footerAccent, footerBg, 4.5],
  ["raw brand on bg (text use)", brand, bg, 4.5],
];
console.log("Contrast report (WCAG):");
for (const [name, a, b, min] of checks) {
  const c = contrast(a, b);
  console.log(`  ${c >= min ? "PASS" : "FAIL"}  ${c.toFixed(2).padStart(5)}:1  (needs ${min})  ${name}`);
}
if (contrast(brand, bg) < 4.5) console.log("\nNote: the raw logo colour is too light for body text on --bg. Use --brand-strong for text links.");
console.log(`\nComplement of the logo (exact opposite hue): ${complementRaw}. The footer uses the contrast-safe ${footerBg}.`);

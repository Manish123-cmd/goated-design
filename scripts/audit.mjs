#!/usr/bin/env node
// Goated Design — slop audit. Usage: node scripts/audit.mjs <file-or-dir> [--json]
import { readFileSync, statSync, readdirSync } from "node:fs";
import { join, extname, relative } from "node:path";

const target = process.argv[2];
const asJson = process.argv.includes("--json");
if (!target) { console.error("Usage: node scripts/audit.mjs <file-or-dir> [--json]"); process.exit(1); }

const EXT = new Set([".html", ".htm", ".jsx", ".tsx", ".js", ".mjs", ".cjs", ".ts", ".css", ".scss", ".vue", ".svelte", ".astro", ".mdx", ".py"]);
const BACKEND = new Set([".py"]); // scanned for security only, not for design slop
const SKIP = new Set(["node_modules", ".git", ".next", "dist", "build", ".vercel", "out"]);
const files = [];
(function walk(p) {
  const s = statSync(p);
  if (s.isDirectory()) { for (const f of readdirSync(p)) if (!SKIP.has(f)) walk(join(p, f)); }
  else if (EXT.has(extname(p).toLowerCase()) && s.size < 2_000_000) files.push(p);
})(target);

const every = files.map((f) => ({ f, t: readFileSync(f, "utf8") }));
const src = every.filter(({ f }) => !BACKEND.has(extname(f).toLowerCase()));
const all = src.map((s) => s.t).join("\n");
const allCode = every.map((s) => s.t).join("\n");
const findings = [];
const flag = (sev, id, msg, re, min = 1) => {
  const hits = [];
  if (re) for (const { f, t } of src) { const m = t.match(re); if (m && m.length >= min) hits.push(`${relative(process.cwd(), f)} (${m.length}×)`); }
  if (!re || hits.length) findings.push({ sev, id, msg, where: hits });
};
const has = (re) => re.test(all);

// --- slop patterns (present = bad)
flag("high", "purple-gradient", "Default purple/pink/indigo gradient", /(from-(purple|violet|indigo|fuchsia)-\d{3}[^"'`]*to-(pink|purple|blue|indigo)-\d{3})|#667eea|#764ba2|linear-gradient\([^)]*(#8b5cf6|#a855f7|#ec4899)/gi);
flag("high", "slop-copy", "Generic AI copy (unlock/revolutionize/seamless/elevate/welcome to…)", /\b(unlock the (power|potential)|revolutioni[sz]e|seamless(ly)?|elevate your|supercharge|in today'?s fast[- ]paced|welcome to|cutting[- ]edge|game[- ]changer|next[- ]level)\b/gi);
flag("high", "lorem", "Placeholder text", /lorem ipsum|john doe|company name|your (company|brand) here/gi);
flag("med", "emoji-icons", "Emoji used as icons", /[\u{1F680}\u{2728}\u{1F4A1}\u{1F525}\u{26A1}\u{1F3AF}\u{1F4C8}\u{1F512}\u{2705}\u{1F31F}]/gu);
flag("med", "round-stats", "Round placeholder stats (1000+, 10k+, 99%)", /\b(1,?000\+|10k\+|100k\+|1M\+|99(\.9)?%)/gi);
flag("med", "generic-shadow", "Generic Tailwind/Bootstrap shadow everywhere", /shadow-(md|lg|xl)\b|0 4px 6px -1px rgba\(0,\s*0,\s*0,\s*0?\.1\)/gi);
flag("low", "center-everything", "Heavy use of centered text", /text-center|text-align:\s*center/gi, 6);

flag("med", "transition-all", "transition: all / transition-all (list properties instead)", /transition-all\b|transition:\s*all\b/gi, 3);
flag("med", "demo-colors", "Registry demo colours left in (border-beam #ffaa40→#9c40ff etc.)", /#ffaa40|#9c40ff|from-indigo-500 via-purple-500|#5100ff/gi);

// effect soup: too many decorative effect components on one page/project
const EFFECTS = /\b(Meteors|Sparkles(?:Core)?|BackgroundBeams(?:WithCollision)?|Spotlight(?:New)?|AuroraBackground|LampContainer|Vortex|WavyBackground|ShootingStars|StarsBackground|BorderBeam|ShineBorder|Particles|Confetti|RetroGrid|FlickeringGrid|Ripple|GlowingEffect|BackgroundGradientAnimation|Silk|Aurora|Galaxy|Hyperspeed|LiquidChrome|Iridescence|Threads|Beams|LightRays|MeshGradient|GrainGradient|Dithering|UnicornScene|Spline)\b/g;
for (const { f, t } of src) {
  const used = new Set((t.match(EFFECTS) || []));
  if (used.size > 4) findings.push({ sev: "med", id: "effect-soup", msg: `${used.size} decorative effects in one file (${[...used].slice(0, 6).join(", ")}…). Budget: 1 background per viewport, 1 border-light per page`, where: [relative(process.cwd(), f)] });
}

// --- missing goodness (absent = bad)
const missing = (sev, id, msg, ok) => { if (!ok) findings.push({ sev, id, msg, where: [] }); };
missing("high", "no-tokens", "No CSS custom-property design tokens (--bg, --ink, --accent…)", has(/--(bg|ink|accent|surface)\s*:/));
missing("high", "no-gsap", "No GSAP / scroll choreography", has(/gsap|ScrollTrigger/));
missing("med", "no-scrolltrigger", "No ScrollTrigger usage", has(/ScrollTrigger/));
missing("med", "no-smooth-scroll", "No Lenis smooth scroll", has(/lenis/i));
missing("med", "no-3d", "No WebGL / Three.js / Spline moment", has(/three|webgl|getContext\(["']webgl|@react-three|spline-viewer|@splinetool/i));
missing("high", "no-reduced-motion", "prefers-reduced-motion not handled", has(/prefers-reduced-motion/));
missing("med", "no-display-font", "No distinct display font token", has(/--font-display|font-display:|fontFamily\s*:\s*\{[^}]*display/i));
missing("low", "no-focus-style", "No :focus-visible styles", has(/focus-visible/));

// --- brand frame (see references/brand-identity.md, navbar-footer.md)
const hasMarkup = src.some(({ f }) => /\.(html?|jsx|tsx|vue|svelte|astro)$/i.test(f));
if (hasMarkup) {
  missing("med", "no-navbar", "No navbar (<nav> / role=\"navigation\")", has(/<nav\b|role=["']navigation["']|<Nav[A-Z\s>]/));
  missing("med", "no-footer", "No footer (<footer>), and the footer should use the logo's complementary colour", has(/<footer\b|<Footer[\s>]/));
  missing("med", "no-logo", "No logo found (SVG or image with 'logo' in its class, file name or alt)", has(/logo/i));
  missing("low", "no-footer-tokens", "No --footer-bg token (run scripts/palette.mjs with the logo colour)", has(/--footer-bg\s*:/));
}

// --- code structure (see references/code-structure.md)
const htmlFiles = src.filter(({ f }) => /\.html?$/i.test(f));
const structFlag = (sev, id, msg, test) => {
  const hits = htmlFiles.filter(({ t }) => test(t)).map(({ f }) => relative(process.cwd(), f));
  if (hits.length) findings.push({ sev, id, msg, where: hits });
};
structFlag("high", "inline-style-block", "<style> block in HTML (move it to css/*.css)", (t) => /<style[\s>]/i.test(t));
structFlag("high", "inline-script", "Inline <script> code in HTML (move it to js/*.js)", (t) =>
  [...t.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type=["'](importmap|application\/ld\+json)["'])[^>]*>([\s\S]*?)<\/script>/gi)].some((m) => m[2].trim().length > 120));
structFlag("med", "inline-style-attr", "style=\"…\" attributes in HTML (use classes)", (t) => (t.match(/\sstyle=["']/gi) || []).length > 2);
structFlag("med", "inline-handlers", "onclick=/oninput=… handlers in HTML (use addEventListener in JS)", (t) => /\son(click|input|change|submit|load|mouseover)=["']/i.test(t));
for (const { f, t } of src) {
  if (/\.min\.(css|js)$/i.test(f) || !/\.(css|scss|js|mjs|ts)$/i.test(f)) continue;
  const crammed = t.split("\n").filter((l) => l.length > 300).length;
  if (crammed > 3) findings.push({ sev: "med", id: "crammed-code", msg: `${crammed} lines over 300 characters: minified or crammed source (format it, one declaration per line)`, where: [relative(process.cwd(), f)] });
}
const looseImages = [...all.matchAll(/(?:src|href)=["'](?!https?:|data:|#|\/\/)([^"']+\.(?:png|jpe?g|webp|avif|gif|svg))["']/gi)]
  .map((m) => m[1]).filter((p) => !/(^|\/)assets\//.test(p) && !/^\.?\/?favicon\./.test(p));
if (looseImages.length) findings.push({ sev: "low", id: "images-outside-assets", msg: "Images not under assets/ (use assets/img/, assets/logo/, assets/icons/)", where: [...new Set(looseImages)].slice(0, 5) });

// --- security (see references/security.md)
const secFlag = (sev, id, msg, re) => {
  const hits = [];
  for (const { f, t } of every) { const m = t.match(re); if (m) hits.push(`${relative(process.cwd(), f)} (${m.length}×)`); }
  if (hits.length) findings.push({ sev, id, msg, where: hits });
};
secFlag("high", "token-in-storage", "Auth token stored in localStorage/sessionStorage (use HttpOnly cookies)", /(localStorage|sessionStorage)\.setItem\(\s*["'`][^"'`]*(token|jwt|auth|session)/gi);
secFlag("high", "hardcoded-secret", "Hard-coded JWT/app secret (load it from an environment variable)", /\b(JWT_SECRET|SECRET_KEY|jwt_secret|secretOrKey|jwtSecret)\b["']?\]?\s*[:=]\s*["'][^"'\n]{1,80}["']/g);
secFlag("high", "jwt-alg-none", "JWT verification allows alg 'none' or skips verification", /algorithms\s*[:=]\s*\[\s*["']none["']|verify_signature["']?\s*:\s*False|ignoreExpiration\s*:\s*true/gi);
const hasServer = /express\(|from flask|Flask\(|fastapi|FastAPI\(|django|app\.(post|route)\(|router\.post\(/i.test(allCode);
const hasLoginRoute = /["'`][^"'`]*\/(login|signin|auth\/login)["'`]/i.test(allCode);
if (hasServer && hasLoginRoute && !/rateLimit|rate_limit|express-rate-limit|Limiter|slowapi|throttl/i.test(allCode))
  findings.push({ sev: "high", id: "login-no-rate-limit", msg: "Login route without rate limiting (5 failures / 15 min per IP + per-account lockout)", where: [] });
if (hasServer && /bcrypt|argon2|hashpw|generate_password_hash|passlib/i.test(allCode) === false && hasLoginRoute)
  findings.push({ sev: "high", id: "no-password-hashing", msg: "Login exists but no password hashing library found (use Argon2id or bcrypt)", where: [] });

const fontFamilies = [...all.matchAll(/font-family:\s*([^;}{]+)/gi)].map((m) => m[1].split(",")[0].trim().replace(/["']/g, ""));
const uniq = [...new Set(fontFamilies)];
if (uniq.length === 1 && /^(inter|arial|helvetica|system-ui|roboto)$/i.test(uniq[0]))
  findings.push({ sev: "med", id: "one-generic-font", msg: `Only one generic font (${uniq[0]})`, where: [] });

const weight = { high: 15, med: 8, low: 3 };
const score = Math.max(0, 100 - findings.reduce((s, f) => s + weight[f.sev], 0));
const verdict = score >= 85 ? "GOATED" : score >= 60 ? "Decent — needs polish" : score >= 35 ? "Template-y" : "Slop";

if (asJson) { console.log(JSON.stringify({ files: files.length, score, verdict, findings }, null, 2)); process.exit(0); }
console.log(`\nGoated Design audit — ${files.length} file(s)\nScore: ${score}/100  →  ${verdict}\n`);
for (const sev of ["high", "med", "low"]) for (const f of findings.filter((x) => x.sev === sev))
  console.log(`[${sev.toUpperCase()}] ${f.id}: ${f.msg}${f.where.length ? "\n        " + f.where.slice(0, 5).join("\n        ") : ""}`);
if (!findings.length) console.log("No issues found.");
console.log("\nFix guide: references/anti-slop.md (Slop → Goated upgrade map)\n");

# Goated Design

An agent skill that turns plain or AI-generated websites into polished, studio-grade sites. It starts by asking what the site is about, designs a logo and builds the whole colour palette from it, frames every page with a floating pill navbar and a footer in the logo's complementary colour, sources free licensed hero photos, and secures any login with JWT in HttpOnly cookies and rate limiting. It uses a real design system, GSAP scroll choreography, Lenis smooth scrolling, WebGL/Three.js/shader 3D, and components from Magic UI, Aceternity, React Bits, Motion Primitives, Cult UI and Paper Shaders, retuned to your tokens. Motion and 3D are added by default, even when the prompt doesn't ask for them, and `prefers-reduced-motion` is always respected.

It's in the same family as UI/UX Pro Max and AI Unslop. Its patterns come from a hands-on study of the reference sites listed below (see `references/research-notes.md`).

```
goated-design/
├── SKILL.md                      ← entry point the agent reads first
├── references/
│   ├── code-structure.md         ← folder layout, separate HTML/CSS/JS, formatting, naming, few comments
│   ├── brand-identity.md         ← logo first, palette from the logo, complementary footer, font roles
│   ├── navbar-footer.md          ← pill navbar with sliding active dot + complementary-colour footer (HTML/CSS/JS)
│   ├── imagery.md                ← free images (Unsplash, Pexels, Pixabay, Freepik), licences, verified URLs
│   ├── security.md               ← password hashing, JWT rules, login rate limiting, headers, CSRF, CORS
│   ├── research-notes.md         ← what the reference sites do (colors, type, sections, motion)
│   ├── design-tokens.md          ← token schema + 9 flavors + effect budget
│   ├── section-patterns.md       ← 9 hero archetypes + section library with motion recipes
│   ├── component-sources.md      ← "need X → use Y" across Magic UI, Aceternity, React Bits, Cult UI, Paper…
│   ├── gsap-motion.md            ← GSAP 3.15 + ScrollTrigger + SplitText + Lenis: 30+ recipes, Motion cheat-sheet
│   ├── threejs-3d.md             ← shader heroes, Paper Shaders, Three.js, R3F, Unicorn Studio, Spline, perf rules
│   └── anti-slop.md              ← ship checklist + "slop → goated" upgrade map
├── scripts/
│   ├── palette.mjs               ← logo colour → :root tokens, complementary footer colour, contrast report
│   └── audit.mjs                 ← scores a project for slop, missing navbar/footer/logo and insecure auth (0–100)
└── templates/
    ├── starter/                  ← index.html + css/style.css + js/main.js + js/globe.js + assets/; complete demo site: shader hero, container-scroll device, bento with animated beams,
    │                               pinned steps, 3D globe, horizontal gallery, marquee testimonials, border-beam pricing
    └── react/                    ← Next.js drop-ins: lib/gsap.ts, SmoothScroll, Motion primitives, ShaderHero, Backgrounds
```

## Install

**Claude Code (project):** copy the folder to `.claude/skills/goated-design/` in your repo. To make it available in every project, copy it to `~/.claude/skills/goated-design/` instead.

**Claude (web/desktop):** zip the folder and upload it as a skill.

**Other agents (Cursor, Codex, etc.):** point your rules file at `SKILL.md` (for example, add `Follow ./goated-design/SKILL.md for all UI work` to `AGENTS.md` or `.cursorrules`).

## Use

```
Build a landing page for my coffee subscription startup.
Upgrade ./site/index.html — it looks like AI slop.
Redesign the pricing page with the Editorial Paper flavor.
```

Audit any project:

```bash
node goated-design/scripts/audit.mjs ./src
# Score: 34/100 → Template-y
# [HIGH] purple-gradient … [HIGH] no-gsap … [MED] no-3d …
```

Preview the demo by serving the folder (ES modules don't run from `file://`), then open http://localhost:8000:

```bash
cd goated-design/templates/starter
python -m http.server 8000      # or: npx serve .
```

It needs internet access for the CDN libraries and Google Fonts.

## What "goated" means here

0. **Ask first, logo first.** The agent asks what the site is for, who it serves and whether it needs a login, then makes the logo and derives every colour from it (`node goated-design/scripts/palette.mjs "#2E7D32"`). The footer uses the logo's opposite colour.
1. **Tokens first.** Every color, font, radius, duration and ease is a CSS variable, chosen from a flavor.
2. **The page is a story.** It has 6–10 sections, each with one job and one *signature moment*.
3. **Motion on by default:** a split-text hero intro, staggered reveals, one pinned or scrubbed sequence, and pointer micro-interactions.
4. **One 3D moment:** a shader hero, a particle globe or a Spline scene, with the DPR capped, the loop paused when offscreen, and a fallback.
5. **Effect budget:** one animated background per viewport, two entrance text styles plus one looping text effect, and one border-light effect per page.
6. **Clean, interactive information:** scannable cards, tabs and accordions instead of walls of text, animated filters, skeleton loaders and clear feedback on every click.
7. **Clean code:** separate HTML, CSS and JS files, readable formatting, few comments, and every image, logo and font under `assets/`.
8. **Secure by default:** hashed passwords, short-lived JWTs in HttpOnly cookies, and login rate limiting with a visible countdown.
9. **Anti-slop:** no purple gradients, emoji icons, "Unlock the power of…" copy, three identical feature cards, or "component soup" left in its demo colours.

## Reference sites studied

Godly/Recent, Google Stitch, Spline Community, PromptMotion, Skiper UI, Vengeance UI, Watermelon UI, Kantix, ThreeUI, Bklit UI, 21st.dev, MotionSites, Bloop (a Framer template), Horizon X (a Framer template), React Bits, Magic UI, Aceternity UI, Cult UI, Motion Primitives, Unicorn Studio and Paper Shaders. Only techniques were taken from these sites, not their brands, assets or copy. The demo brand "Kiln" is fictional.

## License

MIT for this skill's own code and docs. GSAP has been free under its standard license since 3.13. Three.js and Lenis are MIT. The component libraries keep their own licences; check each one before you ship (Aceternity's and Magic UI's Pro blocks, ThreeUI Pro, Unicorn Studio and Spline are paid or proprietary).

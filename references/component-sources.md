# Component sources — "I need X → grab Y"

Rule: **build it yourself with GSAP/CSS if it takes under ~40 lines; otherwise install from a registry, then retune it to the flavor tokens** (colors, radii, fonts, easing). Never ship a library component with its demo colors.

All of these install as editable source through the shadcn CLI or by copy-paste. Magic UI, Aceternity and React Bits are in the shadcn registry index, so `npx shadcn@latest mcp init --client claude` lets Claude Code search and install them directly. Pick **one primary motion runtime per project**: GSAP for scroll choreography and timelines (the default in this skill), and Motion (framer-motion) only for the React component internals these registries ship. Both can coexist; don't animate the same element with both.

| Library | Install | Runtime | Best at |
|---|---|---|---|
| Magic UI | `npx shadcn@latest add @magicui/<name>` | Motion + CSS | Marquee, Number Ticker, Border Beam, Animated Beam, Blur Fade, Dock, Globe, Progressive Blur, device mockups |
| Aceternity UI | `npx shadcn@latest add @aceternity/<name>` (add `"@aceternity": "https://ui.aceternity.com/registry/{name}.json"` to `components.json` registries) | Motion | Scroll set-pieces (Container Scroll, Macbook Scroll, Hero Parallax, Tracing Beam), Lamp/Spotlight/Beams backgrounds, 3D cards |
| React Bits | `npx shadcn@latest add @react-bits/<Name>-TS-TW` (suffix JS/TS + CSS/TW) or `npx jsrepo@latest add https://reactbits.dev/r/<Name>-TS-TW` | WebGL2, OGL, Three, GSAP, Motion | Shader backgrounds (Silk, Liquid Chrome, Aurora, Galaxy, Dither), text FX (Split, Blur, Decrypted, Scroll Reveal), playful UI (Lanyard, Dome Gallery, Magic Bento) |
| Motion Primitives | copy the source from motion-primitives.com (deps: `motion`, `clsx`, `tailwind-merge`) | Motion | Refined micro-interactions: TextEffect, Text Morph/Scramble/Shimmer, Morphing Dialog, Animated Background, Magnetic, Tilt, Border Trail, Infinite Slider |
| Cult UI | `npx shadcn@latest add @cult-ui/<name>` | Motion + Base UI | Halo form controls, AI prompt inputs, device mockups, dithering/liquid-metal heroes, Vercel-style illustrations |
| Skiper UI | `npx shadcn add @skiper-ui/skiper<N>` | Motion | Uncommon details: image reveal, hover members, dynamic island, cursor trail |
| Vengeance UI | `npx vengeance-ui add <name>` | Motion + Radix | Button kit, flip/morph text, logo tooltip rails, glass dock, spotlight navbar |
| Paper Shaders | `npm i @paper-design/shaders-react` (or `@paper-design/shaders` vanilla) | WebGL2, zero deps | Mesh/grain gradients, dithering, halftone, liquid metal, god rays, fluted glass, water |
| ThreeUI | `npm i @designcodeio/threeui` | Three.js / raw WebGL | Procedural 3D heroes: liquid form, globes, terrain, constellation fields, liquid-metal buttons |
| Unicorn Studio | `<div data-us-project>` + script, or `unicornstudio-react` | Own WebGL2 runtime (~57 KB) | Designer-authored scenes (no-code) with 90+ effects |
| Spline | `<spline-viewer>` or `@splinetool/react-spline` | Own runtime (heavy) | Designer-authored 3D objects/mascots |
| Bklit UI | `npx shadcn@latest add @bklit/<chart>` | visx/d3 + Motion | Animated charts |
| 21st.dev | per-component install/prompt | varies | Search engine for all of the above |

## Need → pick

### Text
| Need | Do it with |
|---|---|
| Hero letters rise in | GSAP SplitText `mask:"lines"` (recipe `split-chars-intro`) · RB Split Text |
| Blur-in words/lines | Recipe `blur-fade` · MP `TextEffect preset="fade-in-blur"` · Magic `Blur Fade` |
| Scramble/decrypt | Recipe `scramble-text` · MP Text Scramble · RB Decrypted Text · Aceternity Encrypted Text |
| Rotating word in headline | Recipe `word-rotate` · MP Text Loop · Magic Word Rotate · Aceternity Flip Words |
| Shimmer/shine on text | CSS recipe `shiny-text` · MP Text Shimmer · Magic Animated Shiny Text |
| Word-by-word highlight on scroll | Recipe `scrub-text-highlight` · RB Scroll Reveal |
| Numbers counting/rolling | Recipe `count-up` · MP Sliding Number · Magic Number Ticker · Cult Rolling Number |
| Split-flap board | Aceternity Text Flipping Board · RB Split Flap Text |
| Variable-font reacts to cursor | RB Text Pressure / Variable Proximity |

### Surfaces & cards
| Need | Do it with |
|---|---|
| Cursor spotlight on cards | Recipe `spotlight-card` · Magic Magic Card · RB Spotlight Card |
| Light running round a border | CSS recipe `border-beam` · Magic Border Beam · MP Border Trail |
| 3D tilt on hover | Recipe `tilt-card` · MP Tilt · Aceternity 3D Card / Comet Card · RB Tilted Card |
| Glare sweep on hover | Aceternity Glare Card · RB Glare Hover |
| Bento grid | Section pattern + recipe `batch-reveal` · Magic Bento Grid · RB Magic Bento |
| Glass/refraction | Paper Fluted Glass · Cult Fluted/Distorted Glass · RB Glass Surface · Aceternity Liquid Glass |
| Morphing dialog/popover | MP Morphing Dialog/Popover |
| Sliding hover highlight in nav/tabs | MP Animated Background · Cult Direction Aware Tabs |

### Scroll set-pieces
| Need | Do it with |
|---|---|
| Product UI tilts up to flat | Recipe `container-scroll` · Aceternity Container Scroll Animation |
| Line draws down the page | Recipe `tracing-beam` · Aceternity Tracing Beam |
| Sticky text + swapping media | Section "Sticky scroll reveal" · Aceternity Sticky Scroll Reveal · Cult Feature Sticky Section |
| Cards stack as you scroll | Recipe `scroll-stack` · RB Scroll Stack |
| Horizontal gallery | Recipe `horizontal-scroll` |
| Velocity marquee | Recipe `marquee` (velocity boost) · Magic Scroll Based Velocity · RB Scroll Velocity |
| 3D wall of tiles | Aceternity 3D Marquee · RB Dome Gallery |

### Backgrounds
| Need | Do it with |
|---|---|
| Soft animated gradient | Paper MeshGradient / GrainGradient · RB Grainient |
| Liquid chrome / metal | Starter `#frag-blob` · Paper LiquidMetal (logo masks) · RB Liquid Chrome · ThreeUI Liquid Form |
| Silk/aurora light | RB Silk, Aurora, Soft Aurora · Aceternity Aurora Background |
| Light beams / rays | Paper GodRays · RB Light Rays/Beams · Aceternity Background Beams / Lamp |
| Dither / halftone / ASCII | Paper Dithering / Halftone · RB Dither / Gradient ASCII · Magic Dither · Cult Hero Dithering |
| Grid / dots | CSS `radial-gradient` dot grid · Magic Flickering/Retro Grid · RB Dot Grid / Ripple Grid |
| Space / speed | RB Galaxy / Hyperspeed · Aceternity Shooting Stars |
| Particle globe | Starter Three.js globe · Magic/Cult Globe (COBE, 5 KB) · ThreeUI globes |

### Navigation & chrome
| Need | Do it with |
|---|---|
| Floating pill nav that hides on scroll | Recipe `nav-compact` · Aceternity Floating/Resizable Navbar · RB Pill Nav |
| macOS dock magnification | Recipe `dock` · Magic Dock · Aceternity Floating Dock · Cult MacOS Dock |
| Dashboard-style sidebar shell | Section "Dashboard portfolio" (Horizon X) |
| Custom cursor | Recipe `cursor-follower` · Magic Smooth Cursor · RB Target/Blob Cursor (only on `pointer: fine`) |
| Edge fade on scrollers | Recipe `progressive-blur` · Magic/MP Progressive Blur |

### Proof & data
| Need | Do it with |
|---|---|
| Integrations diagram with flowing lines | Recipe `animated-beam` · Magic Animated Beam |
| Logo strip | Recipe `marquee` · Magic Marquee · RB Logo Loop |
| Testimonial wall | Section "Testimonials" (vertical marquee columns) · Aceternity Infinite Moving Cards |
| Charts | Bklit UI · recipe `line-draw` |
| Device frames | Magic Safari/iPhone · Cult iPhone 17 Pro / Mac Screen |

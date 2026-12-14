# 3D & WebGL

Every site gets **one** signature 3D/WebGL moment (plus, optionally, one quiet background further down). Pick by cost and fit:

| Option | Weight | Best for |
|---|---|---|
| A. Hand-written fragment shader on a quad (raw WebGL) | ~3 KB | Bespoke hero backgrounds: liquid chrome, aurora, noise fields |
| B. Paper Shaders (`@paper-design/shaders[-react]`) | small, zero deps | Tuned gradients, grain, dithering, halftone, liquid-metal logos, god rays. **Default for gradient/texture backgrounds in React** |
| C. React Bits / ThreeUI backgrounds (copy source) | 5–40 KB each | Silk, Liquid Chrome, Aurora, Galaxy, Hyperspeed, globes, terrain |
| D. Three.js scene (points, instanced meshes, simple geometry) | ~150 KB gz | Globes, particle morphs, scroll-driven camera flights |
| E. React Three Fiber + drei | ~200 KB gz | React apps needing interactive objects, GLB models, transmission glass |
| F. Unicorn Studio embed | ~57 KB runtime + scene | Designer-authored layered WebGL scenes (no-code), 90+ effects |
| G. Spline embed | heavy runtime + scene | Designer-made 3D objects and mascots; lazy-load only |
| H. COBE globe (Magic UI / Cult UI) | ~5 KB | Dotted globe with markers when you don't need Three.js |

Choosing: if the brief says "art-directed" and there's a designer, use F or G. If it's a React SaaS page, use B for the background plus one D/E moment further down. For plain HTML with no build step, use A + D (the starter does this).

## Performance rules (all options)
1. `renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))` (2 max for small canvases).
2. Pause the loop when offscreen (`IntersectionObserver`) or `document.hidden`.
3. Resize with `ResizeObserver` on the container, not `window.resize`.
4. Lerp pointer input: `cur += (target - cur) * 0.05` per frame.
5. Feed scroll in as a uniform (`ScrollTrigger` `onUpdate: self => uniforms.uScroll.value = self.progress`), don't read scroll inside the loop.
6. Fallback: if `getContext("webgl")` fails or `prefers-reduced-motion`, show a CSS gradient/poster and render one static frame.
7. Canvas is decorative: `aria-hidden="true"`, `pointer-events: none` unless interactive.
8. Tone map + gamma correct in custom shaders: `col = col / (col + 0.5); col = pow(col, vec3(1.0/2.2));`
9. Keep raymarch steps ≤ 70 and noise octaves ≤ 3 for full-screen effects; drop DPR to 1 on mobile.

## A. Shader hero (raw WebGL, no deps)
```js
export function shaderHero(canvas, frag, { dpr = 1.5 } = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, powerPreference: "high-performance" });
  if (!gl) return canvas.classList.add("is-fallback");
  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(pr, n), uRes = U("uRes"), uTime = U("uTime"), uMouse = U("uMouse"), uScroll = U("uScroll");
  const state = { mx: 0, my: 0, tx: 0, ty: 0, scroll: 0, raf: 0, visible: true };
  const size = () => { const r = Math.min(devicePixelRatio || 1, dpr), b = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, b.width * r); canvas.height = Math.max(1, b.height * r); gl.viewport(0, 0, canvas.width, canvas.height); };
  new ResizeObserver(size).observe(canvas); size();
  addEventListener("pointermove", (e) => { state.tx = e.clientX / innerWidth * 2 - 1; state.ty = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
  const t0 = performance.now();
  const frame = (now) => {
    state.mx += (state.tx - state.mx) * 0.05; state.my += (state.ty - state.my) * 0.05;
    gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uTime, (now - t0) / 1000);
    gl.uniform2f(uMouse, state.mx, state.my); gl.uniform1f(uScroll, state.scroll);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    state.raf = state.visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; if (state.visible && !state.raf) state.raf = requestAnimationFrame(frame); }).observe(canvas);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && state.visible && !state.raf) state.raf = requestAnimationFrame(frame); });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { frame(t0 + 4000); state.visible = false; } else state.raf = requestAnimationFrame(frame);
  return state; // state.scroll = 0..1 from ScrollTrigger
}
```

### Fragment: liquid chrome blob (raymarched SDF)
See `templates/starter/index.html` (`#frag-blob`) for a complete, tested shader: a sphere SDF displaced by 3D value-noise octaves, studio lighting with key/rim/fill, Fresnel, an accent-tinted rim, tone-mapping and a vignette. `uScroll` pushes the camera back and morphs the blob as the hero scrolls away.

### Other one-shader ideas
- **Aurora / mesh gradient**: domain-warped fbm (`p += fbm(p + t)`), mix 3 token colors, add film grain `fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5453)` at 4% opacity.
- **Dot matrix**: `vec2 g = fract(uv*80.)-.5; float d = length(g); float on = step(d, .25*noise(cell+t));`
- **Halftone image**: sample a texture, map luminance to dot radius.

## D. Three.js particle globe → morph (scroll-linked)
```html
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187/build/three.module.js" } }</script>
<script type="module">
import * as THREE from "three";
const host = document.querySelector(".globe");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); host.appendChild(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100); camera.position.z = 6;
const N = 9000, a = new Float32Array(N * 3), b = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {            // a = fibonacci sphere, b = torus-knot-ish ring
  const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996323;
  a.set([Math.cos(th) * r * 1.6, y * 1.6, Math.sin(th) * r * 1.6], i * 3);
  const u = (i / N) * Math.PI * 2 * 3, R = 1.7 + 0.35 * Math.cos(u * 2.5);
  b.set([Math.cos(u) * R, 0.35 * Math.sin(u * 2.5) + (Math.random() - .5) * .12, Math.sin(u) * R], i * 3);
}
const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(a, 3)); geo.setAttribute("aTarget", new THREE.BufferAttribute(b, 3));
const uniforms = { uTime: { value: 0 }, uMorph: { value: 0 }, uColor: { value: new THREE.Color("#D7FF5E") } };
const mat = new THREE.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `uniform float uTime,uMorph; attribute vec3 aTarget; varying float vA;
    void main(){ vec3 p = mix(position, aTarget, smoothstep(0.,1.,uMorph));
      p += 0.03*sin(uTime*1.5 + position.yzx*4.);
      vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv;
      gl_PointSize = 2.2*(6./-mv.z); vA = smoothstep(-2.,2.,p.z); }`,
  fragmentShader: `uniform vec3 uColor; varying float vA;
    void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
      gl_FragColor = vec4(uColor, (1.-d*2.)*mix(.25,1.,vA)); }` });
const pts = new THREE.Points(geo, mat); scene.add(pts);
// scroll drives morph + camera
gsap.to(uniforms.uMorph, { value: 1, ease: "none", scrollTrigger: { trigger: ".globe-section", start: "top top", end: "bottom bottom", scrub: 1 } });
gsap.to(camera.position, { z: 4.2, y: 0.6, ease: "none", scrollTrigger: { trigger: ".globe-section", start: "top top", end: "bottom bottom", scrub: 1 } });
new ResizeObserver(() => { const { width: w, height: h } = host.getBoundingClientRect(); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }).observe(host);
renderer.setAnimationLoop((t) => { uniforms.uTime.value = t / 1000; pts.rotation.y = t / 9000; camera.lookAt(0, 0, 0); renderer.render(scene, camera); });
</script>
```
Pause with `renderer.setAnimationLoop(null)` from an IntersectionObserver.

## E. React Three Fiber
```tsx
"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
function Blob() { const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ pointer }, dt) => { ref.current.rotation.y += dt * .2; ref.current.position.x += (pointer.x * .4 - ref.current.position.x) * .05; });
  return <Float speed={1.5} floatIntensity={1}><mesh ref={ref}><icosahedronGeometry args={[1.4, 64]} />
    <MeshTransmissionMaterial thickness={0.6} roughness={0.05} chromaticAberration={0.06} anisotropy={0.3} /></mesh></Float>; }
export default function Hero3D() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 35 }} frameloop="always" gl={{ antialias: true }}>
    <Blob /><Environment preset="city" /></Canvas>;
}
```
Load it with `next/dynamic(() => import("./Hero3D"), { ssr: false })` and a gradient placeholder.

## G. Spline
```html
<script type="module" src="https://unpkg.com/@splinetool/viewer/build/spline-viewer.js"></script>
<spline-viewer loading-anim-type="spinner-small-dark" url="https://prod.spline.design/XXXX/scene.splinecode"></spline-viewer>
```
Load only when near the viewport (IntersectionObserver injects the script), hide the Spline logo per license terms only if allowed, and always show a poster image first.

## B. Paper Shaders
React:
```tsx
import { MeshGradient, GrainGradient, Dithering, LiquidMetal } from "@paper-design/shaders-react";

<MeshGradient className="absolute inset-0 -z-10" colors={["#0A0A0B", "#1d2410", "#D7FF5E", "#7C9CFF"]}
  distortion={0.8} swirl={0.4} grainMixer={0.2} grainOverlay={0.15} speed={0.25} />
<Dithering speed={0} />   // static art: rAF never starts, zero ongoing cost
```
Vanilla (no React):
```js
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString } from "@paper-design/shaders";
new ShaderMount(el, meshGradientFragmentShader, {
  u_colors: ["#0A0A0B", "#D7FF5E", "#7C9CFF"].map(getShaderColorFromString), u_colorsCount: 3,
  u_distortion: 0.8, u_swirl: 0.4, u_grainMixer: 0.2, u_grainOverlay: 0.15,
  // sizing uniforms (u_fit, u_scale, u_rotation, u_offsetX/Y, u_originX/Y, u_worldWidth/Height) — copy defaults from the package's *Params types
}, undefined, /* speed */ 0.25);
```
Why it's good: it pauses itself when off-screen or when the tab is hidden, `speed: 0` stops rAF entirely, and it caps physical pixels (`maxPixelCount`). Every shader shares `fit / scale / rotation / offsetX / offsetY`. Feed the flavor tokens into `colors` and never ship the demo palette.

## C. React Bits / ThreeUI backgrounds
Install the TS + Tailwind variant (`npx shadcn@latest add @react-bits/Silk-TS-TW`). Then:
- set colour props from tokens
- set `dpr` to 1–1.5
- turn off `mouseInteraction` on mobile
- pass `paused` when out of view if the component doesn't pause itself (check for an IntersectionObserver in the source)
These backgrounds are raw WebGL2 or OGL, so they're light, but each one is a full-screen fragment shader: **one per viewport**.

## F. Unicorn Studio
```html
<div class="us-hero" data-us-project="YOUR_PROJECT_ID" data-us-scale="0.8" data-us-dpi="1.5" data-us-lazyload="true"></div>
<script type="module">
  // inject only when near the viewport
  new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect();
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.4.0/dist/unicornStudio.umd.js"; // v2.4.0 is what unicornstudio-react pins (Dec 2026); use the version shown in your embed dialog
    s.onload = () => window.UnicornStudio.init(); document.head.append(s);
  }, { rootMargin: "400px" }).observe(document.querySelector(".us-hero"));
</script>
```
React: `import UnicornScene from "unicornstudio-react/next"` → `<UnicornScene projectId="…" scale={0.8} dpi={1.5} fps={60} lazyLoad production />`. Defaults are scale 1, dpi 1.5 and fps 60. On weak devices drop `scale` to 0.5–0.8 and `dpi` to 1. Always put a poster image or CSS gradient behind it. Copy the exact script version from the project's own embed dialog.

## The dither / halftone / pixel family
A whole aesthetic (Cult UI, Paper, React Bits, Magic UI, Unicorn). Rules:
- Use dither, halftone and pixel type **together or not at all**, and keep one pixel-type moment per section.
- Prefer **static** dithered artwork (`speed: 0`) at 14–25% opacity behind sections. Animate it only in the hero.
- In your own shaders, an ordered Bayer 4×4 dither is cheap:
  `float bayer(vec2 p){ int x=int(mod(p.x,4.)), y=int(mod(p.y,4.)); int i=x+y*4; float m[16]=float[](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); return m[i]/16.; }`
  and then `col = step(bayer(gl_FragCoord.xy), luma) * ink;` (WebGL2 / GLSL ES 3.00).

## Scroll × 3D choreography ideas
- Hero blob recedes and dims as you scroll (`uScroll` → camera z, exposure).
- Globe rotates to the region each "how it works" step mentions.
- Particle shape morphs between section-specific forms (sphere → ring → logo) with `uMorph` per section.
- Camera flies along a `CatmullRomCurve3`; `ScrollTrigger` progress → `curve.getPointAt(p)`.

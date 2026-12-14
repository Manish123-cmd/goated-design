import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.187/build/three.module.js";
const host = document.getElementById("globe");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
} catch (e) {
  host.style.background =
    "radial-gradient(40% 50% at 70% 50%, rgba(215,255,94,.18), transparent 70%)";
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.5));
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 7);

const N = innerWidth < 700 ? 5000 : 11000;
const a = new Float32Array(N * 3),
  b = new Float32Array(N * 3),
  rnd = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2,
    r = Math.sqrt(1 - y * y),
    th = i * 2.399963;
  a[i * 3] = Math.cos(th) * r * 1.7;
  a[i * 3 + 1] = y * 1.7;
  a[i * 3 + 2] = Math.sin(th) * r * 1.7;
  const u = (i / N) * Math.PI * 2,
    R = 2.1 + 0.28 * Math.sin(u * 7) + (Math.random() - 0.5) * 0.22;
  b[i * 3] = Math.cos(u) * R;
  b[i * 3 + 1] = (Math.random() - 0.5) * 0.18 + 0.2 * Math.cos(u * 7);
  b[i * 3 + 2] = Math.sin(u) * R;
  rnd[i] = Math.random();
}
const geo = new THREE.BufferGeometry();
geo.setAttribute("position", new THREE.BufferAttribute(a, 3));
geo.setAttribute("aTarget", new THREE.BufferAttribute(b, 3));
geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
const uniforms = {
  uTime: { value: 0 },
  uMorph: { value: 0 },
  uPx: { value: renderer.getPixelRatio() },
  uA: { value: new THREE.Color("#D7FF5E") },
  uB: { value: new THREE.Color("#7C9CFF") },
};
const mat = new THREE.ShaderMaterial({
  uniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexShader: /* glsl */ `
    uniform float uTime, uMorph, uPx; attribute vec3 aTarget; attribute float aRnd; varying float vFront; varying float vR;
    void main(){
      float m = smoothstep(0., 1., clamp(uMorph * 1.4 - aRnd * .4, 0., 1.));
      vec3 p = mix(position, aTarget, m);
      p += .04 * sin(uTime * 1.3 + position.yzx * 5. + aRnd * 6.2831);
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (1.4 + aRnd * 1.8) * uPx * (7. / -mv.z);
      vFront = smoothstep(-2.2, 2.2, (modelMatrix * vec4(p,1.)).z); vR = aRnd;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 uA, uB; varying float vFront; varying float vR;
    void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard;
      vec3 c = mix(uB, uA, step(.18, vR));
      gl_FragColor = vec4(c, (1. - d * 2.) * mix(.12, .95, vFront)); }`,
});
const pts = new THREE.Points(geo, mat);
pts.position.x = innerWidth > 900 ? 1.6 : 0;
scene.add(pts);

const resize = () => {
  const { width: w, height: h } = host.getBoundingClientRect();
  renderer.setSize(w, h, false);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};
new ResizeObserver(resize).observe(host);
resize();

if (window.gsap && window.ScrollTrigger && !reduce) {
  const st = { trigger: ".globe-section", start: "top bottom", end: "bottom bottom", scrub: 1 };
  gsap.to(uniforms.uMorph, { value: 1, ease: "none", scrollTrigger: { ...st, start: "top top" } });
  gsap.fromTo(
    camera.position,
    { z: 9, y: -0.8 },
    { z: 5.2, y: 1.1, ease: "none", scrollTrigger: st },
  );
}
let running = false;
const loop = (t) => {
  uniforms.uTime.value = t / 1000;
  pts.rotation.y = t / 7000;
  camera.lookAt(pts.position.x * 0.5, 0, 0);
  renderer.render(scene, camera);
};
const setRunning = (on) => {
  if (on === running) return;
  running = on;
  renderer.setAnimationLoop(on ? loop : null);
};
new IntersectionObserver(([e]) => setRunning(e.isIntersecting && !reduce)).observe(host);
if (reduce) {
  uniforms.uMorph.value = 0.35;
  loop(4000);
}

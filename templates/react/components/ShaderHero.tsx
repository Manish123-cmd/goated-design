"use client";
// Full-screen fragment-shader background with the Goated perf rules baked in.
// <ShaderHero frag={FRAG} className="absolute inset-0 -z-10" />  (import FRAG from the starter's #frag-blob)
// Load with next/dynamic(() => import("./ShaderHero"), { ssr: false }) and keep a CSS gradient behind it.
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export default function ShaderHero({ frag, className, dprMax = 1.5, scrollTrigger = true }:
  { frag: string; className?: string; dprMax?: number; scrollTrigger?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "high-performance" });
    if (!gl) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sh = (t: number, src: string) => { const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader error"); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = { res: gl.getUniformLocation(pr, "uRes"), time: gl.getUniformLocation(pr, "uTime"), mouse: gl.getUniformLocation(pr, "uMouse"), scroll: gl.getUniformLocation(pr, "uScroll") };

    let raf = 0, visible = true, mx = 0, my = 0, tx = 0, ty = 0, scroll = 0;
    const t0 = performance.now();
    const size = () => { const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1 : dprMax), b = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(b.width * d)); canvas.height = Math.max(1, Math.round(b.height * d)); gl.viewport(0, 0, canvas.width, canvas.height); };
    const frame = (now: number) => {
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      gl.uniform2f(U.res, canvas.width, canvas.height); gl.uniform1f(U.time, (now - t0) / 1000);
      gl.uniform2f(U.mouse, mx, my); gl.uniform1f(U.scroll, scroll);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = visible && !document.hidden && !reduce ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => { if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(frame); };
    const onMove = (e: PointerEvent) => { tx = e.clientX / innerWidth * 2 - 1; ty = -(e.clientY / innerHeight * 2 - 1); };

    const ro = new ResizeObserver(size); ro.observe(canvas); size();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }); io.observe(canvas);
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", kick);
    const st = scrollTrigger ? ScrollTrigger.create({ trigger: canvas, start: "top top", end: "bottom top", onUpdate: (s) => (scroll = s.progress) }) : null;
    if (reduce) frame(t0 + 3000); else kick();

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); st?.kill();
      removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", kick);
      gl.deleteBuffer(buf); gl.deleteProgram(pr); };
  }, [frag, dprMax, scrollTrigger]);

  return <canvas ref={ref} className={className} aria-hidden="true" style={{ width: "100%", height: "100%" }} />;
}

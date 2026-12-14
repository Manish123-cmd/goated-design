"use client";
// Wrap app/layout.tsx children: <SmoothScroll>{children}</SmoothScroll>
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    const lenis = lenisRef.current?.lenis;
    lenis?.on("scroll", ScrollTrigger.update);
    return () => { gsap.ticker.remove(update); lenis?.off("scroll", ScrollTrigger.update); };
  }, []);

  const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return <>{children}</>;
  return <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1 }}>{children}</ReactLenis>;
}

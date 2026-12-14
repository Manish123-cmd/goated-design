"use client";
// Drop-in motion primitives. Usage:
//   <SplitHeading as="h1" intro>Render worlds, not queues.</SplitHeading>
//   <Reveal><Card/><Card/><Card/></Reveal>        (children with data-reveal stagger in)
//   <Magnetic><a className="btn">Start</a></Magnetic>
//   <Marquee items={["Northlight", "Ferro", ...]} />
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

const motionOK = () => typeof window !== "undefined" && !matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SplitHeading({ as: Tag = "h2", children, className, intro = false }:
  { as?: ElementType; children: ReactNode; className?: string; intro?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (!motionOK() || !ref.current) return;
    SplitText.create(ref.current, {
      type: intro ? "chars,words,lines" : "lines", mask: "lines", autoSplit: true,
      onSplit: (self) => intro
        ? gsap.from(self.chars, { yPercent: 115, rotate: 8, duration: 1.2, ease: "expo.out", stagger: 0.028, delay: 0.15 })
        : gsap.from(self.lines, { yPercent: 105, duration: 1, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: ref.current, start: "top 86%" } }),
    });
  }, { scope: ref });
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

export function Reveal({ children, className, stagger = 0.1 }: { children: ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!motionOK()) return;
    const items = gsap.utils.toArray<HTMLElement>(ref.current!.children);
    gsap.set(items, { y: 48, opacity: 0 });
    ScrollTrigger.batch(items, { start: "top 90%", onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, stagger, duration: 1, overwrite: true }) });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP((_, contextSafe) => {
    if (!motionOK() || !ref.current) return;
    const el = ref.current;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const move = contextSafe!((e: PointerEvent) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * strength); y((e.clientY - r.top - r.height / 2) * strength); });
    const leave = contextSafe!(() => { x(0); y(0); });
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, { scope: ref });
  return <span ref={ref} style={{ display: "inline-block" }}>{children}</span>;
}

export function Marquee({ items, duration = 36 }: { items: string[]; duration?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!motionOK()) return;
    const t = gsap.to(".mq-track", { xPercent: -50, duration, ease: "none", repeat: -1 });
    ref.current!.addEventListener("mouseenter", () => gsap.to(t, { timeScale: 0.15, duration: 0.6 }));
    ref.current!.addEventListener("mouseleave", () => gsap.to(t, { timeScale: 1, duration: 0.6 }));
  }, { scope: ref });
  return (
    <div ref={ref} className="marquee" aria-label={items.join(", ")}>
      <div className="mq-track" style={{ display: "flex", width: "max-content", gap: 72, paddingRight: 72 }}>
        {[...items, ...items].map((s, i) => <span key={i} aria-hidden={i >= items.length || undefined}>{s}</span>)}
      </div>
    </div>
  );
}

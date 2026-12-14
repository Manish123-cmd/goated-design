"use client";
// Token-driven background presets built on Paper Shaders and Unicorn Studio.
//   npm i @paper-design/shaders-react            (zero-dep WebGL2; pauses itself off-screen / hidden tab)
//   npm i unicornstudio-react                     (only if you use a Unicorn Studio scene)
// Rule: ONE animated background per viewport. Static ones (speed 0) cost nothing after first paint.
import { MeshGradient, GrainGradient, Dithering } from "@paper-design/shaders-react";
import UnicornScene from "unicornstudio-react/next";

const reduce = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Read flavor tokens from :root so shaders follow the design system instead of demo colours. */
function token(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/** Soft animated mesh gradient for heroes (Acid Noir / Chrome Night / Prism Night). */
export function HeroMesh({ className = "absolute inset-0 -z-10" }: { className?: string }) {
  const colors = [token("--bg", "#0A0A0B"), token("--surface-2", "#1A1A1D"), token("--accent", "#D7FF5E"), token("--support", "#7C9CFF")];
  return <MeshGradient className={className} colors={colors} distortion={0.8} swirl={0.35} grainMixer={0.2} grainOverlay={0.12} speed={reduce() ? 0 : 0.2} />;
}

/** Grainy gradient band for section backgrounds (Soft Lab / Editorial Paper). */
export function GrainBand({ className = "absolute inset-0 -z-10" }: { className?: string }) {
  return <GrainGradient className={className} colorBack={token("--bg", "#F2EFE8")} colors={[token("--accent", "#FF4D1C"), token("--surface", "#E9E5DC")]} softness={0.7} intensity={0.4} noise={0.35} shape="corners" speed={0} />;
}

/** Static dithered artwork behind a "stage" card (Ledger Mono). Never animates. */
export function DitherArt({ className = "pointer-events-none absolute inset-0 -z-10 opacity-[0.16] dark:opacity-25 dark:invert" }: { className?: string }) {
  return <Dithering className={className} colorBack="#00000000" colorFront={token("--ink", "#171717")} shape="swirl" type="4x4" size={2} speed={0} />;
}

/** Designer-authored Unicorn Studio scene with performance defaults and a poster fallback behind it. */
export function DesignerScene({ projectId, poster }: { projectId: string; poster?: string }) {
  const small = typeof window !== "undefined" && innerWidth < 768;
  return (
    <div className="absolute inset-0 -z-10" style={poster ? { background: `center / cover url(${poster})` } : undefined}>
      {!reduce() && <UnicornScene projectId={projectId} width="100%" height="100%" scale={small ? 0.6 : 0.85} dpi={small ? 1 : 1.5} fps={60} lazyLoad production />}
    </div>
  );
}

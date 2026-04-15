"use client";

import { useMemo } from "react";

interface GlowOrbProps {
  scrollProgress: number;
}

export default function GlowOrb({ scrollProgress }: GlowOrbProps) {
  const { opacity, scale, color } = useMemo(() => {
    // Base glow is always subtle
    let opacity = 0.15;
    let scale = 1;
    let color = "rgba(0, 255, 178, 0.08)";

    // Intensify during gas interaction (60-80%)
    if (scrollProgress > 0.55 && scrollProgress < 0.85) {
      const t = (scrollProgress - 0.55) / 0.3;
      const peak = t < 0.5 ? t * 2 : 2 - t * 2;
      opacity = 0.15 + peak * 0.35;
      scale = 1 + peak * 0.3;
      color = `rgba(0, 255, 178, ${0.08 + peak * 0.12})`;
    }

    // Subtle during hero
    if (scrollProgress < 0.15) {
      opacity = 0.12;
      scale = 0.9;
    }

    return { opacity, scale, color };
  }, [scrollProgress]);

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex: 1 }}
    >
      {/* Primary glow */}
      <div
        className="absolute rounded-full"
        style={{
          width: "60vw",
          height: "60vw",
          maxWidth: "800px",
          maxHeight: "800px",
          background: `radial-gradient(circle, ${color} 0%, rgba(5,5,5,0) 70%)`,
          opacity,
          transform: `scale(${scale})`,
          transition: "opacity 0.3s ease, transform 0.3s ease",
          willChange: "opacity, transform",
        }}
      />

      {/* Secondary subtle accent */}
      <div
        className="absolute rounded-full"
        style={{
          width: "40vw",
          height: "40vw",
          maxWidth: "500px",
          maxHeight: "500px",
          background: `radial-gradient(circle, rgba(0, 214, 255, 0.04) 0%, rgba(5,5,5,0) 70%)`,
          opacity: opacity * 0.5,
          transform: `scale(${scale * 1.2}) translateY(-5%)`,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      />
    </div>
  );
}

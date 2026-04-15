"use client";

import { useMemo } from "react";

interface ScrollSectionProps {
  scrollProgress: number;
  startAt: number;
  endAt: number;
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function ScrollSection({
  scrollProgress,
  startAt,
  endAt,
  children,
  align = "center",
  className = "",
}: ScrollSectionProps) {
  const { opacity, translateY, visible } = useMemo(() => {
    const fadeInEnd = startAt + (endAt - startAt) * 0.2;
    const fadeOutStart = endAt - (endAt - startAt) * 0.2;

    let opacity = 0;
    let translateY = 40;

    if (scrollProgress < startAt) {
      opacity = 0;
      translateY = 40;
    } else if (scrollProgress < fadeInEnd) {
      const t = (scrollProgress - startAt) / (fadeInEnd - startAt);
      opacity = t;
      translateY = 40 * (1 - t);
    } else if (scrollProgress < fadeOutStart) {
      opacity = 1;
      translateY = 0;
    } else if (scrollProgress < endAt) {
      const t = (scrollProgress - fadeOutStart) / (endAt - fadeOutStart);
      opacity = 1 - t;
      translateY = -20 * t;
    } else {
      opacity = 0;
      translateY = -20;
    }

    return { opacity, translateY, visible: opacity > 0.01 };
  }, [scrollProgress, startAt, endAt]);

  if (!visible) return null;

  const alignmentClasses = {
    left: "items-start text-left pl-8 sm:pl-16 lg:pl-24 pr-8",
    center: "items-center text-center px-6",
    right: "items-end text-right pr-8 sm:pr-16 lg:pr-24 pl-8",
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 flex flex-col justify-center ${alignmentClasses[align]} ${className}`}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: "none",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

/* ── Reusable text components ── */

export function SectionHeadline({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-5xl ${className}`}
      style={{ color: "rgba(255,255,255,0.92)" }}
    >
      {children}
    </h2>
  );
}

export function SectionSubtext({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`mt-4 max-w-md text-xs leading-relaxed sm:text-sm md:max-w-lg md:text-base ${className}`}
      style={{ color: "rgba(255,255,255,0.55)" }}
    >
      {children}
    </p>
  );
}

export function SectionBullet({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mt-2 flex items-center gap-2 text-[10px] sm:text-xs ${className}`}
      style={{ color: "rgba(255,255,255,0.45)" }}
    >
      <span
        className="inline-block h-1 w-1 rounded-full flex-shrink-0"
        style={{ background: "#00FFB2" }}
      />
      {children}
    </div>
  );
}

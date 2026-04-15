"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Navbar from "./components/Navbar";
import ScrollCanvas from "./components/ScrollCanvas";
import ScrollSection, {
  SectionHeadline,
  SectionSubtext,
  SectionBullet,
} from "./components/ScrollSection";
import ExplodedLabels from "./components/ExplodedLabels";
import ParticleField from "./components/ParticleField";
import GlowOrb from "./components/GlowOrb";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const stickyRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handleScroll = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!stickyRef.current) return;

      const container = stickyRef.current;
      const rect = container.getBoundingClientRect();
      const scrollableHeight = container.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) return;

      // How far we've scrolled past the top of the container
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress(progress);
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return (
    <main className="relative bg-black">
      <Navbar />

      {/* ═══════════════════════════════════════
          SCROLL-DRIVEN IMAGE SEQUENCE SECTION
          400vh scroll height with sticky canvas
      ═══════════════════════════════════════ */}
      <div ref={stickyRef} id="hero" style={{ height: "400vh" }}>
        <div className="fixed inset-0 h-screen w-full overflow-hidden">
          {/* Canvas Layer */}
          <ScrollCanvas scrollProgress={scrollProgress} />

          {/* Glow Orb Layer */}
          <GlowOrb scrollProgress={scrollProgress} />

          {/* Particle Field Layer */}
          <ParticleField scrollProgress={scrollProgress} />

          {/* ─── SECTION 1: HERO (0–15%) ─── */}
          <ScrollSection
            scrollProgress={scrollProgress}
            startAt={0}
            endAt={0.15}
            align="center"
          >
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-gas-green/60 sm:text-xs">
              Environmental Intelligence
            </p>
            <SectionHeadline>
              MQ-135
              <br />
              <span className="gradient-text">Gas Sensor</span>
            </SectionHeadline>
            <SectionSubtext>
              See the air. Understand the invisible.
            </SectionSubtext>
            <p
              className="mt-3 text-[10px] sm:text-xs"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              Real-time air quality detection powered by precision sensing.
            </p>

            {/* Scroll indicator */}
            <div className="mt-10 flex flex-col items-center gap-2 opacity-50">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
                Scroll to explore
              </span>
              <div className="h-8 w-px bg-gradient-to-b from-white/20 to-transparent" />
            </div>
          </ScrollSection>

          {/* ─── SECTION 2: DISASSEMBLY (15–35%) ─── */}
          <ScrollSection
            scrollProgress={scrollProgress}
            startAt={0.15}
            endAt={0.35}
            align="left"
          >
            <div id="technology">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-gas-green/50 sm:text-xs">
                Engineering
              </p>
              <SectionHeadline className="max-w-md">
                Engineered at the
                <br />
                <span className="gradient-text">microscopic level.</span>
              </SectionHeadline>
              <SectionSubtext>
                A heated sensing element reacts to gases in the air. Every layer
                is designed for sensitivity and stability.
              </SectionSubtext>
            </div>
          </ScrollSection>

          {/* ─── SECTION 3: EXPLODED TECH VIEW (35–60%) ─── */}
          {/* Text overlay */}
          <ScrollSection
            scrollProgress={scrollProgress}
            startAt={0.35}
            endAt={0.42}
            align="center"
          >
            <SectionHeadline>
              Engineered to sense
              <br />
              <span className="gradient-text">the invisible.</span>
            </SectionHeadline>
            <SectionSubtext>
              Each layer transforms air into measurable data.
            </SectionSubtext>
          </ScrollSection>

          {/* Interactive Labels */}
          <ExplodedLabels scrollProgress={scrollProgress} />
        </div>
      </div>
    </main>
  );
}

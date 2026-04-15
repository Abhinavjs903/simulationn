"use client";

import { useEffect, useRef } from "react";

interface ParticleFieldProps {
  scrollProgress: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  life: number;
  maxLife: number;
}

function createParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: h + Math.random() * 100,
    vx: (Math.random() - 0.5) * 0.5,
    vy: -(0.3 + Math.random() * 0.8),
    size: 1 + Math.random() * 2,
    opacity: 0.2 + Math.random() * 0.6,
    hue: Math.random(),
    life: 0,
    maxLife: 8 + Math.random() * 12,
  };
}

export default function ParticleField({ scrollProgress }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const scrollRef = useRef(scrollProgress);

  // Keep scroll ref updated
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    const particles: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push(createParticle(canvas.width, canvas.height));
    }
    particlesRef.current = particles;

    let lastTime = performance.now();

    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const sp = scrollRef.current;
      // Particle intensity based on scroll (higher during gas interaction 60-80%)
      let gasPhase = 0.15;
      if (sp > 0.55 && sp < 0.85) {
        const t = (sp - 0.55) / 0.3;
        gasPhase = t < 0.5 ? 0.15 + t * 2 * 0.85 : 0.15 + (2 - t * 2) * 0.85;
      }

      const baseOpacity = 0.08 + gasPhase * 0.35;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        p.life += dt;

        if (
          p.life > p.maxLife ||
          p.y < -20 ||
          p.x < -20 ||
          p.x > canvas.width + 20
        ) {
          particles[i] = createParticle(canvas.width, canvas.height);
          continue;
        }

        const lifeRatio = p.life / p.maxLife;
        const fadeIn = Math.min(1, lifeRatio * 5);
        const fadeOut = Math.max(0, 1 - (lifeRatio - 0.7) / 0.3);
        const alpha = p.opacity * fadeIn * fadeOut * baseOpacity;

        if (alpha < 0.005) continue;

        const color =
          p.hue < 0.5
            ? `rgba(0, 255, 178, ${alpha})`
            : `rgba(183, 255, 0, ${alpha * 0.7})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Glow effect during gas phase
        if (alpha > 0.08 && gasPhase > 0.3) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
          const glow = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.size * 3
          );
          glow.addColorStop(0, `rgba(0, 255, 178, ${alpha * 0.25})`);
          glow.addColorStop(1, "rgba(0, 255, 178, 0)");
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      style={{ zIndex: 2, mixBlendMode: "screen" }}
    />
  );
}

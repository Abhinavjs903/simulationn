"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 40;

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${num}.png`;
}

interface ScrollCanvasProps {
  scrollProgress: number;
}

export default function ScrollCanvas({ scrollProgress }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload all frames once
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        console.warn(`Failed to load frame ${i}`);
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  // Handle canvas sizing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Draw frame on every scroll change or when images finish loading
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Calculate frame index from scroll progress
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(scrollProgress * (TOTAL_FRAMES - 1)))
    );

    const img = imagesRef.current[frameIndex];

    // Clear canvas
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Only draw if image is loaded
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Try to find nearest loaded frame
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const before = imagesRef.current[frameIndex - offset];
        if (before && before.complete && before.naturalWidth > 0) {
          drawImageCover(ctx, before, canvas.width, canvas.height);
          break;
        }
        const after = imagesRef.current[frameIndex + offset];
        if (after && after.complete && after.naturalWidth > 0) {
          drawImageCover(ctx, after, canvas.width, canvas.height);
          break;
        }
      }
      return;
    }

    drawImageCover(ctx, img, canvas.width, canvas.height);
  }, [scrollProgress, imagesLoaded]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{
        display: "block",
        background: "black",
        zIndex: 0,
        transform: `translateX(${scrollProgress * 28}px)`,
        transformOrigin: "center center",
        willChange: "transform",
      }}
    />
  );
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasW / canvasH;

  let drawW: number, drawH: number, drawX: number, drawY: number;

  if (canvasRatio > imgRatio) {
    // Screen is wider than image: fit the height
    drawH = canvasH;
    drawW = canvasH * imgRatio;
    drawX = (canvasW - drawW) / 2;
    drawY = 0;
  } else {
    // Screen is taller than image: fit the width
    drawW = canvasW;
    drawH = canvasW / imgRatio;
    drawX = 0;
    drawY = (canvasH - drawH) / 2;
  }

  // Scale down to 80%
  const scale = 0.8;
  drawW *= scale;
  drawH *= scale;
  drawX = (canvasW - drawW) / 2;
  drawY = (canvasH - drawH) / 2;

  ctx.drawImage(img, drawX, drawY, drawW, drawH);

  // Vignette overlay to blend edges into black
  const vignetteGrad = ctx.createRadialGradient(
    canvasW / 2,
    canvasH / 2,
    canvasH * 0.35,
    canvasW / 2,
    canvasH / 2,
    canvasH * 0.9
  );
  vignetteGrad.addColorStop(0, "rgba(0,0,0,0)");
  vignetteGrad.addColorStop(0.6, "rgba(0,0,0,0)");
  vignetteGrad.addColorStop(1, "rgba(0,0,0,0.7)");
  ctx.fillStyle = vignetteGrad;
  ctx.fillRect(0, 0, canvasW, canvasH);
}

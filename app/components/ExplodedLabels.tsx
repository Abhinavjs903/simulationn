"use client";

import { useMemo } from "react";

interface LabelData {
  id: string;
  title: string;
  description: string;
  x: number; // percentage from left
  y: number; // percentage from top
  lineToX: number; // connector endpoint X (%)
  lineToY: number; // connector endpoint Y (%)
  side: "left" | "right";
  delay: number; // animation delay in sequence
}

const LABELS: LabelData[] = [
  {
    id: "mesh-cap",
    title: "Metal Mesh Cap",
    description: "Protects sensor and filters particles",
    x: 12,
    y: 10,
    lineToX: 38,
    lineToY: 18,
    side: "left",
    delay: 0,
  },
  {
    id: "sensing-element",
    title: "Gas Sensing Element (SnO₂)",
    description: "Detects gases via resistance change",
    x: 68,
    y: 12,
    lineToX: 52,
    lineToY: 28,
    side: "right",
    delay: 0.12,
  },
  {
    id: "heating-coil",
    title: "Heating Coil",
    description: "Maintains optimal reaction temperature",
    x: 10,
    y: 38,
    lineToX: 40,
    lineToY: 42,
    side: "left",
    delay: 0.24,
  },
  {
    id: "ceramic-base",
    title: "Ceramic Base",
    description: "Provides insulation and structure",
    x: 70,
    y: 40,
    lineToX: 55,
    lineToY: 48,
    side: "right",
    delay: 0.36,
  },
  {
    id: "electrodes",
    title: "Electrodes",
    description: "Measure electrical variation",
    x: 10,
    y: 62,
    lineToX: 42,
    lineToY: 58,
    side: "left",
    delay: 0.48,
  },
  {
    id: "pcb-board",
    title: "PCB Board",
    description: "Processes signals",
    x: 70,
    y: 66,
    lineToX: 58,
    lineToY: 72,
    side: "right",
    delay: 0.6,
  },
  {
    id: "output-pins",
    title: "Output Pins",
    description: "Sends analog signal",
    x: 12,
    y: 84,
    lineToX: 44,
    lineToY: 82,
    side: "left",
    delay: 0.72,
  },
];

interface ExplodedLabelsProps {
  scrollProgress: number;
}

export default function ExplodedLabels({
  scrollProgress,
}: ExplodedLabelsProps) {
  const { sectionOpacity, labelProgress } = useMemo(() => {
    // Labels visible from 38% through the end of the image sequence
    const enterStart = 0.38;
    const enterEnd = 0.42;
    const exitStart = 1.0;
    const exitEnd = 1.0;

    let sectionOpacity = 0;
    if (scrollProgress < enterStart) {
      sectionOpacity = 0;
    } else if (scrollProgress < enterEnd) {
      sectionOpacity = (scrollProgress - enterStart) / (enterEnd - enterStart);
    } else {
      sectionOpacity = 1;
    }

    // Label sequence progress (0 to 1 for staggering)
    const seqStart = 0.38;
    const seqEnd = 0.50;
    const labelProgress = Math.max(
      0,
      Math.min(1, (scrollProgress - seqStart) / (seqEnd - seqStart))
    );

    return { sectionOpacity, labelProgress };
  }, [scrollProgress]);

  if (sectionOpacity < 0.01) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{ opacity: sectionOpacity }}
    >
      {/* SVG connector lines */}
      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: 1 }}>
        {LABELS.map((label) => {
          const individualProgress = Math.max(
            0,
            Math.min(1, (labelProgress - label.delay) / 0.25)
          );
          if (individualProgress <= 0) return null;

          return (
            <line
              key={`line-${label.id}`}
              x1={`${label.x + (label.side === "left" ? 18 : 0)}%`}
              y1={`${label.y + 1.5}%`}
              x2={`${label.lineToX}%`}
              y2={`${label.lineToY}%`}
              stroke="rgba(0, 255, 178, 0.25)"
              strokeWidth="1"
              strokeDasharray="4 4"
              style={{
                opacity: individualProgress,
                filter: "drop-shadow(0 0 4px rgba(0,255,178,0.15))",
              }}
            />
          );
        })}

        {/* Small dot at connector endpoints */}
        {LABELS.map((label) => {
          const individualProgress = Math.max(
            0,
            Math.min(1, (labelProgress - label.delay) / 0.25)
          );
          if (individualProgress <= 0) return null;

          return (
            <circle
              key={`dot-${label.id}`}
              cx={`${label.lineToX}%`}
              cy={`${label.lineToY}%`}
              r="3"
              fill="#00FFB2"
              style={{
                opacity: individualProgress * 0.7,
                filter: "drop-shadow(0 0 6px rgba(0,255,178,0.5))",
              }}
            />
          );
        })}
      </svg>

      {/* Label cards */}
      {LABELS.map((label) => {
        const individualProgress = Math.max(
          0,
          Math.min(1, (labelProgress - label.delay) / 0.25)
        );
        if (individualProgress <= 0) return null;

        const translateXDir = label.side === "left" ? -20 : 20;

        return (
          <div
            key={label.id}
            className="absolute z-10"
            style={{
              left: `${label.x}%`,
              top: `${label.y}%`,
              opacity: individualProgress,
              transform: `translateX(${translateXDir * (1 - individualProgress)}px) translateY(${8 * (1 - individualProgress)}px)`,
              willChange: "opacity, transform",
            }}
          >
            <div className="label-card px-3 py-2 sm:px-4 sm:py-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gas-green shadow-[0_0_6px_rgba(0,255,178,0.5)]" />
                <span className="text-[10px] font-semibold tracking-wide text-white/90 sm:text-xs">
                  {label.title}
                </span>
              </div>
              <p className="mt-0.5 pl-3.5 text-[9px] text-white/40 sm:text-[10px]">
                {label.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

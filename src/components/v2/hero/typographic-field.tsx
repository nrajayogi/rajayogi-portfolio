"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

export interface TypographicFieldHandle {
  update: (seamNorm: number, pointerYNorm: number, phase: number) => void;
}

interface TypographicFieldProps {
  compact?: boolean;
  className?: string;
}

const SPLINE_COUNT = 11;
const CENTER_INDEX = 5;
const SAMPLES = 32;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildSplinePath(
  index: number,
  width: number,
  height: number,
  padY: number,
  seam: number,
  pointerY: number,
  phase: number,
  compact: boolean
): string {
  const v = (index - CENTER_INDEX) / CENTER_INDEX; // -1..1
  const usableH = height - padY * 2;
  const baseY = padY + (index / (SPLINE_COUNT - 1)) * usableH;

  const ampPrimary = compact ? 9.5 : 22.5;
  const ampSecondary = compact ? 4.2 : 9.5;
  const verticalBias = (pointerY - 0.5) * (compact ? 7 : 18);

  const pts: Array<[number, number]> = [];
  for (let s = 0; s <= SAMPLES; s++) {
    const u = s / SAMPLES;
    const x = u * width;

    // 1 on the left (human organic pole), smoothly resolving to 0 on the right (geometric grid pole)
    const organic = 1 - smoothstep(seam - 0.2, seam + 0.14, u);
    // Soft left-edge taper so lines enter the typographic counterform cleanly
    const entryEnvelope = smoothstep(0, 0.08, u);
    const envelope = organic * (0.38 + 0.62 * entryEnvelope);

    const wave1 =
      Math.sin(u * Math.PI * 2.5 + phase + v * 0.9) *
      ampPrimary *
      (1 - 0.22 * Math.abs(v));
    const wave2 =
      Math.cos(u * Math.PI * 1.25 - phase * 0.55 + v * 1.45) *
      ampSecondary *
      (0.75 + 0.25 * Math.cos(v * Math.PI));

    // Gentle organic convergence near the transition seam
    const seamFocus = Math.exp(-Math.pow((u - (seam - 0.16)) / 0.24, 2));
    const organicShift =
      (wave1 + wave2 + verticalBias * seamFocus * (1 - 0.35 * Math.abs(v))) *
      envelope;

    const y = Math.max(2, Math.min(height - 2, baseY + organicShift));
    pts.push([x, y]);
  }

  // Smooth quadratic Bezier midpoint curve (C1 continuous, ultra-crisp vector strokes)
  let d = `M ${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const midX = (pts[i][0] + pts[i + 1][0]) * 0.5;
    const midY = (pts[i][1] + pts[i + 1][1]) * 0.5;
    d += ` Q ${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)} ${midX.toFixed(2)} ${midY.toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last[0].toFixed(2)} ${last[1].toFixed(2)}`;
  return d;
}

function getSeamMarkerCoords(
  width: number,
  height: number,
  padY: number,
  seam: number,
  pointerY: number,
  phase: number,
  compact: boolean
): { x: number; y: number } {
  const usableH = height - padY * 2;
  const baseY = padY + 0.5 * usableH;
  const u = seam;
  const organic = 1 - smoothstep(seam - 0.2, seam + 0.14, u);
  const ampPrimary = compact ? 9.5 : 22.5;
  const ampSecondary = compact ? 4.2 : 9.5;
  const verticalBias = (pointerY - 0.5) * (compact ? 7 : 18);

  const wave1 = Math.sin(u * Math.PI * 2.5 + phase) * ampPrimary;
  const wave2 = Math.cos(u * Math.PI * 1.25 - phase * 0.55) * ampSecondary;
  const seamFocus = Math.exp(-Math.pow((u - (seam - 0.16)) / 0.24, 2));
  const y = Math.max(
    4,
    Math.min(height - 4, baseY + (wave1 + wave2 + verticalBias * seamFocus) * organic)
  );
  return { x: seam * width, y };
}

export const TypographicField = forwardRef<TypographicFieldHandle, TypographicFieldProps>(
  function TypographicField({ compact = false, className = "" }, ref) {
    const width = compact ? 360 : 560;
    const height = compact ? 48 : 118;
    const padY = compact ? 8 : 18;

    const initialSeam = 0.54;
    const initialPointerY = 0.5;
    const initialPhase = 0.42;

    const pathRefs = useRef<Array<SVGPathElement | null>>([]);
    const seamLineRef = useRef<SVGLineElement | null>(null);
    const seamDotRef = useRef<SVGCircleElement | null>(null);

    useImperativeHandle(
      ref,
      () => ({
        update(seamNorm: number, pointerYNorm: number, phase: number) {
          const clampedSeam = Math.max(0.24, Math.min(0.8, seamNorm));
          for (let i = 0; i < SPLINE_COUNT; i++) {
            const el = pathRefs.current[i];
            if (!el) continue;
            el.setAttribute(
              "d",
              buildSplinePath(
                i,
                width,
                height,
                padY,
                clampedSeam,
                pointerYNorm,
                phase,
                compact
              )
            );
          }

          const marker = getSeamMarkerCoords(
            width,
            height,
            padY,
            clampedSeam,
            pointerYNorm,
            phase,
            compact
          );
          if (seamLineRef.current) {
            seamLineRef.current.setAttribute("x1", marker.x.toFixed(2));
            seamLineRef.current.setAttribute("x2", marker.x.toFixed(2));
          }
          if (seamDotRef.current) {
            seamDotRef.current.setAttribute("cx", marker.x.toFixed(2));
            seamDotRef.current.setAttribute("cy", marker.y.toFixed(2));
          }
        },
      }),
      [width, height, padY, compact]
    );

    const initialMarker = getSeamMarkerCoords(
      width,
      height,
      padY,
      initialSeam,
      initialPointerY,
      initialPhase,
      compact
    );

    const gridTickPositions = compact ? [0.76, 0.88, 1] : [0.72, 0.86, 1];

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className={`block w-full select-none ${className}`}
      >
        {/* Subtle vertical architectural calibration ticks along the geometric right pole */}
        {gridTickPositions.map((pos) => {
          const tx = (pos * width - (pos === 1 ? 0.5 : 0)).toFixed(2);
          return (
            <line
              key={pos}
              x1={tx}
              y1={padY}
              x2={tx}
              y2={height - padY}
              stroke="#171717"
              strokeOpacity={pos === 1 ? 0.22 : 0.08}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}

        {/* Transition threshold hairline dividing organic expression and geometric grid */}
        <line
          ref={seamLineRef}
          x1={initialMarker.x.toFixed(2)}
          y1={padY - 4}
          x2={initialMarker.x.toFixed(2)}
          y2={height - padY + 4}
          stroke="#244BFF"
          strokeOpacity={0.28}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Eleven parametric splines transitioning from human curves into structured geometry */}
        {Array.from({ length: SPLINE_COUNT }).map((_, i) => {
          const isCenter = i === CENTER_INDEX;
          const dist = Math.abs(i - CENTER_INDEX) / CENTER_INDEX;
          const opacity = isCenter ? 0.92 : Number((0.36 - dist * 0.21).toFixed(2));
          const strokeWidth = isCenter ? (compact ? 1.45 : 1.7) : 0.95;

          return (
            <path
              key={i}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={buildSplinePath(
                i,
                width,
                height,
                padY,
                initialSeam,
                initialPointerY,
                initialPhase,
                compact
              )}
              fill="none"
              stroke={isCenter ? "#244BFF" : "#171717"}
              strokeOpacity={opacity}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}

        {/* Focal precision node resting on the active organic-to-geometric seam */}
        <circle
          ref={seamDotRef}
          cx={initialMarker.x.toFixed(2)}
          cy={initialMarker.y.toFixed(2)}
          r={compact ? 2.6 : 3.4}
          fill="#244BFF"
        />
      </svg>
    );
  }
);

"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  SCIENCE_BRANCHES,
  SCIENCE_BRIDGE,
  SCIENCE_CROSS_LINKS,
  SCIENCE_LAYOUTS,
  SCIENCE_NODES,
  SCIENCE_TREE_DURATION,
  humanKnowledgeHref,
  type ScienceLayout,
  type ScienceLayoutName,
  type ScienceLink,
  type ScienceNode,
  type ScienceNodeKey,
} from "@/config/science-tree";

// ────────────────────────────────────────────────────────────────────────────
// ScienceTreeHero — autoplay once, then hold the final frame.
// A "science tree" that grows downward from Nature:
//
//   row 1                 Nature
//   row 2        Physics  ·······  Mathematics     (· every left↔right
//   row 3        Chemistry ······  Programming        pair is linked by
//   row 4        Biology  ·······  Data               a coloured dotted
//   row 5        [Human] ━━━━━━━━━ [AI]               thread)
//
// Branches draw parent → child, then each node blooms in. Dotted threads
// show cross-influences; the finale joins Human and AI. Every node is a
// link into the Human Knowledge map (`?focus=`).
//
// Data (subjects, timing, links, layouts) lives in `@/config/science-tree`.
// Two stages: a 1920×1080 "landscape" stage with side labels, and a
// 1000×1720 "portrait" stage with labels under the nodes, picked from the
// container's shape and contain-scaled to fit. Same visual language as
// the earlier Five Dimensions hero (pastel orbs, soft cloud, particles, grain).
// Reduced-motion users see the static final frame.
// ────────────────────────────────────────────────────────────────────────────

const DURATION = SCIENCE_TREE_DURATION;
/** Width / height below which the portrait stage is used. */
const PORTRAIT_BELOW = 0.85;

// ── Easing ──────────────────────────────────────────────────────────────────
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
const easeOutCubic = (t: number) => {
  const u = t - 1;
  return u * u * u + 1;
};
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

// Piecewise interpolation (Popmotion-style)
function interpolate(
  input: number[],
  output: number[],
  ease: (t: number) => number = (t) => t
) {
  return (t: number) => {
    if (t <= input[0]) return output[0];
    if (t >= input[input.length - 1]) return output[output.length - 1];
    for (let i = 0; i < input.length - 1; i++) {
      if (t >= input[i] && t <= input[i + 1]) {
        const span = input[i + 1] - input[i];
        const local = span === 0 ? 0 : (t - input[i]) / span;
        return output[i] + (output[i + 1] - output[i]) * ease(local);
      }
    }
    return output[output.length - 1];
  };
}

// ── Palette ─────────────────────────────────────────────────────────────────
// Matches `ink.700` in tailwind.config.ts — the site's main page background.
const PAGE_BG = "#2a3140";

// ── Placement ───────────────────────────────────────────────────────────────
interface PlacedNode extends ScienceNode {
  x: number;
  y: number;
  /** Visual radius (stage px). */
  r: number;
  labelSide: "left" | "right" | "below";
  fontPx: number;
  /** Gap between node and label (stage px). */
  labelGap: number;
  /** Where an outgoing branch starts — under the label in "below" mode. */
  bottom: number;
}

type Placed = Record<ScienceNodeKey, PlacedNode>;

function placeNodes(layout: ScienceLayout): Placed {
  const out = {} as Placed;
  for (const n of SCIENCE_NODES) {
    const pos = layout.positions[n.key];
    const r = (n.size * layout.nodeScale) / 2;
    const below = layout.labelPlacement === "below";
    const fontPx = (n.key === "nature" ? 26 : 21) * layout.labelFontScale;
    const labelGap = below ? 12 * layout.labelFontScale : 22;
    const labelBlock = below && n.label ? labelGap + fontPx * 1.3 + 12 : 0;
    out[n.key] = {
      ...n,
      x: pos.x,
      y: pos.y,
      r,
      labelSide: below ? "below" : (pos.labelSide ?? "right"),
      fontPx,
      labelGap,
      bottom: pos.y + r + labelBlock,
    };
  }
  return out;
}

// ── Geometry ────────────────────────────────────────────────────────────────
interface Pt {
  x: number;
  y: number;
}
type Curve = [Pt, Pt, Pt, Pt];

function branchCurve(
  b: ScienceLink,
  i: number,
  t: number,
  placed: Placed
): Curve {
  const a = placed[b.from];
  const c = placed[b.to];
  const p0 = { x: a.x, y: a.bottom };
  const p3 = { x: c.x, y: c.y - c.r };
  const dy = p3.y - p0.y;
  const sway = Math.sin(t * 0.3 + i * 1.7) * 5;
  if (Math.abs(p3.x - p0.x) < 1) {
    // Straight down — give it a gentle organic S-curve.
    return [
      p0,
      { x: p0.x + 26 + sway, y: p0.y + dy * 0.35 },
      { x: p3.x - 26 - sway, y: p3.y - dy * 0.35 },
      p3,
    ];
  }
  return [
    p0,
    { x: p0.x + sway, y: p0.y + dy * 0.6 },
    { x: p3.x - sway, y: p3.y - dy * 0.6 },
    p3,
  ];
}

function bezierAt([p0, p1, p2, p3]: Curve, u: number): Pt {
  const m = 1 - u;
  const a = m * m * m;
  const b = 3 * m * m * u;
  const c = 3 * m * u * u;
  const d = u * u * u;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}

// ── Atmosphere: cloud, particles, grain ───────────────────────────────────
function Grain({ t }: { t: number }) {
  const seed = Math.floor(t * 3) % 8;
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.08,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    >
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <filter id={`tree-grain-${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            seed={seed}
          />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#tree-grain-${seed})`} />
      </svg>
    </div>
  );
}

interface Particle {
  baseX: number;
  baseY: number;
  speed: number;
  phase: number;
  size: number;
  opacity: number;
  hue: number;
}

const PARTICLE_COLORS = SCIENCE_NODES.map((n) => n.color);

function Particles({
  t,
  width,
  height,
  count = 70,
}: {
  t: number;
  width: number;
  height: number;
  count?: number;
}) {
  const particles = useMemo<Particle[]>(() => {
    const arr: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 12345.6789;
      const r3 = Math.sin(i * 45.164) * 98765.4321;
      const r4 = Math.sin(i * 33.77) * 55555.5;
      arr.push({
        baseX: width * 0.15 + (r1 - Math.floor(r1)) * width * 0.7,
        baseY: height * 0.1 + (r2 - Math.floor(r2)) * height * 0.8,
        speed: 0.05 + (r3 - Math.floor(r3)) * 0.15,
        phase: (r4 - Math.floor(r4)) * Math.PI * 2,
        size: 1 + (r1 - Math.floor(r1)) * 1.8,
        opacity: 0.2 + (r2 - Math.floor(r2)) * 0.5,
        hue: Math.floor((r3 - Math.floor(r3)) * PARTICLE_COLORS.length),
      });
    }
    return arr;
  }, [count, width, height]);

  const fadeIn = easeOutCubic(clamp((t - 0.2) / 2.5, 0, 1));

  return (
    <div
      aria-hidden
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      {particles.map((p, i) => {
        const drift = Math.sin(t * p.speed + p.phase) * 14;
        const driftY = Math.cos(t * p.speed * 0.7 + p.phase) * 10;
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.8 + p.phase);
        const color = PARTICLE_COLORS[p.hue];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.baseX + drift,
              top: p.baseY + driftY,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: color,
              opacity: p.opacity * fadeIn * (0.6 + 0.4 * pulse),
              boxShadow: `0 0 ${p.size * 4}px ${color}`,
              willChange: "transform, opacity",
            }}
          />
        );
      })}
    </div>
  );
}

function Cloud({
  t,
  width,
  height,
}: {
  t: number;
  width: number;
  height: number;
}) {
  const reveal = easeInOutCubic(clamp(t / 3.5, 0, 1));
  const breathe = 1 + Math.sin(t * 0.35) * 0.015;
  const rot = Math.sin(t * 0.08) * 1.2;
  const scale = (0.65 + reveal * 0.45) * breathe;
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: width * 0.85,
        height: height * 1.05,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`,
        opacity: reveal,
        willChange: "transform, opacity",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 40% 50% at 50% 50%, rgba(184, 212, 255, 0.18) 0%, rgba(201, 184, 255, 0.11) 35%, transparent 68%)",
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 26% 22% at 50% 22%, rgba(255, 227, 168, 0.13) 0%, transparent 60%)",
          filter: "blur(50px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 22% 34% at 40% 62%, rgba(184, 230, 210, 0.11) 0%, transparent 58%)",
          filter: "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 22% 34% at 60% 62%, rgba(201, 184, 255, 0.10) 0%, transparent 58%)",
          filter: "blur(55px)",
        }}
      />
    </div>
  );
}

// ── Lines ───────────────────────────────────────────────────────────────────
function Lines({
  t,
  placed,
  width,
  height,
}: {
  t: number;
  placed: Placed;
  width: number;
  height: number;
}) {
  return (
    <svg
      aria-hidden
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        {/* Filter regions are in stage units: a perfectly flat line has a
            zero-height bounding box, which would clip a bbox-relative
            filter to nothing (the Human–AI bridge is flat). */}
        <filter
          id="tree-branch-glow"
          filterUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={width}
          height={height}
        >
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter
          id="tree-branch-soft"
          filterUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={width}
          height={height}
        >
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
        <filter
          id="tree-spark-glow"
          filterUnits="userSpaceOnUse"
          x={0}
          y={0}
          width={width}
          height={height}
        >
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <Branches t={t} placed={placed} />
      <CrossLinks t={t} placed={placed} />
      <Bridge t={t} placed={placed} />
    </svg>
  );
}

function Branches({ t, placed }: { t: number; placed: Placed }) {
  return (
    <>
      {SCIENCE_BRANCHES.map((b, i) => {
        const raw = clamp((t - b.start) / b.dur, 0, 1);
        if (raw <= 0) return null;
        const p = easeInOutSine(raw);
        const curve = branchCurve(b, i, t, placed);
        const [p0, p1, p2, p3] = curve;
        const d = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
        const gradId = `tree-branch-grad-${i}`;
        const cA = placed[b.from].color;
        const cB = placed[b.to].color;
        const tip = bezierAt(curve, p);
        return (
          <g key={i}>
            <defs>
              <linearGradient
                id={gradId}
                x1={p0.x}
                y1={p0.y}
                x2={p3.x}
                y2={p3.y}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor={cA} stopOpacity="0.9" />
                <stop offset="100%" stopColor={cB} stopOpacity="0.9" />
              </linearGradient>
            </defs>
            {/* Soft glow under-stroke */}
            <path
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - p}
              stroke={`url(#${gradId})`}
              strokeWidth={7}
              strokeLinecap="round"
              fill="none"
              opacity={0.22}
              filter="url(#tree-branch-glow)"
            />
            {/* Crisp branch */}
            <path
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - p}
              stroke={`url(#${gradId})`}
              strokeWidth={1.8}
              strokeLinecap="round"
              fill="none"
              opacity={0.7}
              filter="url(#tree-branch-soft)"
            />
            {/* Growing tip */}
            {raw < 1 && (
              <>
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={9}
                  fill={cB}
                  opacity={0.25}
                  filter="url(#tree-branch-glow)"
                />
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={2.6}
                  fill="#ffffff"
                  opacity={0.9}
                />
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/**
 * Dotted influence threads, one colour each. Each is a gentle arc from
 * node edge to node edge, revealed from its source side; alternate links
 * bow opposite ways so crossing threads stay distinguishable.
 */
function CrossLinks({ t, placed }: { t: number; placed: Placed }) {
  return (
    <>
      {SCIENCE_CROSS_LINKS.map((l, i) => {
        const raw = clamp((t - l.start) / l.dur, 0, 1);
        if (raw <= 0) return null;
        const p = easeInOutSine(raw);
        const a = placed[l.from];
        const b = placed[l.to];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        const x0 = a.x + ux * (a.r + 14);
        const y0 = a.y + uy * (a.r + 14);
        const x1 = b.x - ux * (b.r + 14);
        const y1 = b.y - uy * (b.r + 14);
        // Bow perpendicular to the line; flat links arc upward.
        const bow = Math.abs(dy) < 1 ? -22 : i % 2 === 0 ? 18 : -18;
        const cx = (x0 + x1) / 2 - uy * bow;
        const cy = (y0 + y1) / 2 + ux * bow;
        const d = `M ${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`;
        const dir = Math.sign(x1 - x0) || 1;
        const span = Math.abs(x1 - x0);
        const clipW = span * p + 10;
        const clipX = dir > 0 ? x0 - 5 : x0 + 5 - clipW;
        const top = Math.min(y0, y1, cy) - 60;
        const bottom = Math.max(y0, y1, cy) + 60;
        const clipId = `tree-cross-clip-${i}`;
        return (
          <g key={i}>
            <defs>
              <clipPath id={clipId}>
                <rect x={clipX} y={top} width={clipW} height={bottom - top} />
              </clipPath>
            </defs>
            <path
              d={d}
              clipPath={`url(#${clipId})`}
              stroke={l.color}
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeDasharray="0.5 12"
              fill="none"
              opacity={0.75}
            />
          </g>
        );
      })}
    </>
  );
}

/** Finale: two lines grow from Human and AI and meet in the middle. */
function Bridge({ t, placed }: { t: number; placed: Placed }) {
  const { a: ak, b: bk, start, dur } = SCIENCE_BRIDGE;
  const raw = clamp((t - start) / dur, 0, 1);
  if (raw <= 0) return null;
  const p = easeInOutCubic(raw);
  const a = placed[ak];
  const b = placed[bk];
  const x0 = a.x + a.r + 16;
  const x1 = b.x - b.r - 16;
  const y0 = a.y;
  const y1 = b.y;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const lx = x0 + (mx - x0) * p;
  const ly = y0 + (my - y0) * p;
  const rx = x1 - (x1 - mx) * p;
  const ry = y1 - (y1 - my) * p;
  const join = start + dur;
  const spark = interpolate(
    [join - 0.1, join + 0.25, join + 1.6],
    [0, 1, 0.45],
    easeInOutSine
  )(t);
  const seg = (
    xa: number,
    ya: number,
    xb: number,
    yb: number,
    w: number,
    op: number,
    filter: string
  ) => (
    <line
      x1={xa}
      y1={ya}
      x2={xb}
      y2={yb}
      stroke="url(#tree-bridge-grad)"
      strokeWidth={w}
      strokeLinecap="round"
      opacity={op}
      filter={filter}
    />
  );
  return (
    <g>
      <defs>
        <linearGradient
          id="tree-bridge-grad"
          x1={x0}
          y1={y0}
          x2={x1}
          y2={y1}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={a.color} />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor={b.color} />
        </linearGradient>
      </defs>
      {seg(x0, y0, lx, ly, 8, 0.25, "url(#tree-branch-glow)")}
      {seg(rx, ry, x1, y1, 8, 0.25, "url(#tree-branch-glow)")}
      {seg(x0, y0, lx, ly, 2.2, 0.8, "url(#tree-branch-soft)")}
      {seg(rx, ry, x1, y1, 2.2, 0.8, "url(#tree-branch-soft)")}
      {raw < 1 && (
        <>
          <circle cx={lx} cy={ly} r={2.8} fill="#ffffff" opacity={0.9} />
          <circle cx={rx} cy={ry} r={2.8} fill="#ffffff" opacity={0.9} />
        </>
      )}
      {spark > 0 && (
        <>
          <circle
            cx={mx}
            cy={my}
            r={22}
            fill="#ffffff"
            opacity={spark * 0.35}
            filter="url(#tree-spark-glow)"
          />
          <circle cx={mx} cy={my} r={3.5} fill="#ffffff" opacity={spark} />
        </>
      )}
    </g>
  );
}

// ── Glyphs ──────────────────────────────────────────────────────────────────
interface GlyphProps {
  color: string;
  size: number;
  scale: number;
  opacity: number;
}

const glyphStyle = ({
  color,
  scale,
  opacity,
}: GlyphProps): React.CSSProperties => ({
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: `translate(-50%, -50%) scale(${scale})`,
  opacity,
  overflow: "visible",
  filter: `drop-shadow(0 0 10px ${color}55)`,
  pointerEvents: "none",
});

function AiGlyph(props: GlyphProps) {
  const { color, size } = props;
  const pins = [32, 44, 56, 68];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={glyphStyle(props)}
    >
      <defs>
        <radialGradient id="tree-ai-fill" cx="35%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </radialGradient>
      </defs>
      <g stroke={color} strokeWidth={2.4} strokeLinecap="round" opacity={0.85}>
        {pins.map((p) => (
          <g key={p}>
            <line x1={p} y1={4} x2={p} y2={18} />
            <line x1={p} y1={82} x2={p} y2={96} />
            <line x1={4} y1={p} x2={18} y2={p} />
            <line x1={82} y1={p} x2={96} y2={p} />
          </g>
        ))}
      </g>
      <g fill={color} opacity={0.9}>
        {pins.map((p) => (
          <g key={p}>
            <circle cx={p} cy={4} r={2.4} />
            <circle cx={p} cy={96} r={2.4} />
            <circle cx={4} cy={p} r={2.4} />
            <circle cx={96} cy={p} r={2.4} />
          </g>
        ))}
      </g>
      <rect
        x={18}
        y={18}
        width={64}
        height={64}
        rx={13}
        fill="url(#tree-ai-fill)"
        stroke={color}
        strokeWidth={1.5}
      />
      <rect
        x={25}
        y={25}
        width={50}
        height={50}
        rx={8}
        fill="none"
        stroke="rgba(42, 49, 64, 0.35)"
        strokeWidth={1.2}
      />
      <text
        x={50}
        y={51}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={27}
        fontWeight={600}
        letterSpacing={1.5}
        fill={PAGE_BG}
        fontFamily='var(--font-accent), Roboto, "Helvetica Neue", sans-serif'
      >
        AI
      </text>
    </svg>
  );
}

function HumanGlyph(props: GlyphProps) {
  const { color, size } = props;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={glyphStyle(props)}
    >
      <defs>
        <linearGradient
          id="tree-human-fill"
          x1={50}
          y1={6}
          x2={50}
          y2={94}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {/* Full standing figure: head, arms, torso, legs */}
      <circle cx={50} cy={15} r={9} fill="url(#tree-human-fill)" />
      <g
        fill="none"
        stroke="url(#tree-human-fill)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 29 58 L 36 34 L 64 34 L 71 58" strokeWidth={7} />
        <path d="M 50 34 L 50 62" strokeWidth={14} />
        <path d="M 41 93 L 46 62 L 54 62 L 59 93" strokeWidth={8} />
      </g>
    </svg>
  );
}

// ── Nodes ───────────────────────────────────────────────────────────────────
function NodeLabel({ node, t }: { node: PlacedNode; t: number }) {
  const op = easeOutCubic(clamp((t - node.appear - 0.3) / 1.0, 0, 1));
  if (op <= 0 || !node.label) return null;
  const isRoot = node.key === "nature";
  const tracking = isRoot ? "0.38em" : "0.28em";
  const below = node.labelSide === "below";
  const text = (
    <span
      className="block text-[rgba(232,236,245,0.8)] transition-colors duration-300 group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none"
      style={{
        fontSize: node.fontPx,
        fontWeight: isRoot ? 300 : 400,
        letterSpacing: tracking,
        // Letter-spacing trails the last glyph; pad the start to re-centre.
        paddingLeft: below ? tracking : undefined,
        lineHeight: 1.3,
        textShadow: isRoot ? "0 0 30px rgba(255, 227, 168, 0.3)" : undefined,
      }}
    >
      {node.label}
    </span>
  );
  const box = node.r * 2;

  if (below) {
    const slide = (1 - op) * -8;
    return (
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: box + node.labelGap,
          transform: `translate(-50%, ${slide}px)`,
          whiteSpace: "nowrap",
          opacity: op,
          willChange: "opacity, transform",
        }}
      >
        {text}
      </span>
    );
  }

  const right = node.labelSide === "right";
  const slide = (1 - op) * (right ? -10 : 10);
  return (
    <span
      style={{
        position: "absolute",
        top: "50%",
        ...(right
          ? { left: box + node.labelGap }
          : { right: box + node.labelGap }),
        transform: `translate(${slide}px, -50%)`,
        display: "flex",
        flexDirection: right ? "row" : "row-reverse",
        alignItems: "center",
        gap: 14,
        whiteSpace: "nowrap",
        opacity: op,
        willChange: "opacity, transform",
      }}
    >
      <span
        aria-hidden
        style={{
          display: "block",
          width: 28,
          height: 1,
          background: `linear-gradient(${right ? "to right" : "to left"}, rgba(232,236,245,0.35), transparent)`,
        }}
      />
      {text}
    </span>
  );
}

/** A slow orbital ring around the root node only, echoing the old hero. */
function RootRing({
  t,
  reveal,
  color,
  size,
}: {
  t: number;
  reveal: number;
  color: string;
  size: number;
}) {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: size * 1.9,
        height: size * 1.9,
        transform: `translate(-50%, -50%) rotateX(64deg) rotate(${t * 12}deg) scale(${reveal})`,
        transformStyle: "preserve-3d",
        opacity: reveal * 0.5,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: `1px solid ${color}`,
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: 6,
          height: 6,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 6px ${color}88, 0 0 12px ${color}33`,
          opacity: 0.7,
        }}
      />
    </div>
  );
}

function NodeView({
  node,
  index,
  t,
}: {
  node: PlacedNode;
  index: number;
  t: number;
}) {
  const reveal = easeInOutCubic(clamp((t - node.appear) / 1.2, 0, 1));
  if (reveal <= 0) return null;

  const pulseFreq = 0.8 + index * 0.07;
  const pulsePhase = index * 1.1;
  const pulse = 1 + Math.sin(t * pulseFreq + pulsePhase) * 0.04;
  // Shared "the whole tree is alive" glow as Human and AI meet.
  const join = SCIENCE_BRIDGE.start + SCIENCE_BRIDGE.dur;
  const settle = interpolate(
    [join, join + 0.8, join + 1.9],
    [0, 0.07, 0],
    easeInOutSine
  )(t);
  const s = reveal * pulse * (1 + settle);
  const size = node.r * 2;
  const c = node.color;

  return (
    <Link
      href={humanKnowledgeHref(node.focusPath)}
      aria-label={`${node.name} — open in the Human Knowledge map`}
      className="group absolute block rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-blue"
      style={{
        left: node.x - node.r,
        top: node.y - node.r,
        width: size,
        height: size,
      }}
    >
      <span
        aria-hidden
        className="absolute inset-0 block transition-transform duration-300 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none"
      >
        {/* Wide bloom */}
        <span
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: size * 3,
            height: size * 3,
            transform: `translate(-50%, -50%) scale(${s})`,
            background: `radial-gradient(circle at 50% 50%, ${c}18 0%, ${c}0a 30%, transparent 65%)`,
            filter: "blur(24px)",
            opacity: reveal * (0.4 + settle * 3),
            pointerEvents: "none",
          }}
        />
        {/* Tight bloom */}
        <span
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: size * 1.5,
            height: size * 1.5,
            transform: `translate(-50%, -50%) scale(${s})`,
            background: `radial-gradient(circle at 50% 50%, ${c}55 0%, ${c}22 25%, transparent 60%)`,
            filter: "blur(10px)",
            opacity: reveal * 0.55,
            pointerEvents: "none",
          }}
        />
        {node.glyph === "ai" ? (
          <AiGlyph color={c} size={size} scale={s} opacity={reveal} />
        ) : node.glyph === "human" ? (
          <HumanGlyph color={c} size={size} scale={s} opacity={reveal} />
        ) : (
          <>
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: size,
                height: size,
                transform: `translate(-50%, -50%) scale(${s})`,
                borderRadius: "50%",
                background: `radial-gradient(circle at 38% 32%, #ffffff 0%, ${c} 18%, ${c}dd 50%, ${c}66 90%)`,
                boxShadow: `0 0 12px ${c}33, inset -8px -12px 30px ${c}44`,
                opacity: reveal,
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: size * 0.35,
                height: size * 0.35,
                transform: `translate(calc(-50% - ${size * 0.18}px), calc(-50% - ${size * 0.2}px)) scale(${s})`,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 70%)",
                filter: "blur(4px)",
                opacity: reveal * 0.6,
                pointerEvents: "none",
              }}
            />
          </>
        )}
        {node.key === "nature" && (
          <RootRing t={t} reveal={reveal} color={c} size={size} />
        )}
      </span>
      <NodeLabel node={node} t={t} />
    </Link>
  );
}

// ── Stage ───────────────────────────────────────────────────────────────────
export default function ScienceTreeHero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  // `mounted` gates the animated scene so SSR emits only the outer
  // container — avoiding hydration mismatch on dynamic transforms/opacities.
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState(0);
  const [scale, setScale] = useState(1);
  const [layoutName, setLayoutName] = useState<ScienceLayoutName>("landscape");
  const [reducedMotion, setReducedMotion] = useState(false);

  const layout = SCIENCE_LAYOUTS[layoutName];
  const placed = useMemo(() => placeNodes(layout), [layout]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Detect prefers-reduced-motion (sync once, subscribe to changes)
  useEffect(() => {
    if (!mounted) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [mounted]);

  // Pick the stage from the container's shape, then contain-fit it;
  // PAGE_BG fills the leftover area.
  useEffect(() => {
    if (!mounted) return;
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const name: ScienceLayoutName =
        h > 0 && w / h < PORTRAIT_BELOW ? "portrait" : "landscape";
      const L = SCIENCE_LAYOUTS[name];
      setLayoutName(name);
      setScale(Math.max(0.05, Math.min(w / L.width, h / L.height)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  // Autoplay once, then hold the final frame. Reduced motion → final frame.
  useEffect(() => {
    if (!mounted) return;
    if (reducedMotion) {
      setTime(DURATION);
      return;
    }
    const step = (ts: number) => {
      if (startRef.current == null) startRef.current = ts;
      const elapsed = (ts - startRef.current) / 1000;
      if (elapsed >= DURATION) {
        setTime(DURATION);
        rafRef.current = null;
        return;
      }
      setTime(elapsed);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      startRef.current = null;
    };
  }, [mounted, reducedMotion]);

  return (
    <nav
      ref={containerRef}
      aria-label="Science tree: Nature branches into Physics and Mathematics; Physics leads to Chemistry, then Biology, then the human being; Mathematics leads to Programming, then Data, then AI. Dotted threads link every subject on the left to every subject on the right. Each subject opens in the Human Knowledge map."
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: PAGE_BG,
      }}
    >
      {mounted && (
        <div
          style={{
            position: "relative",
            width: layout.width,
            height: layout.height,
            transform: `scale(${scale})`,
            transformOrigin: "center",
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          <Cloud t={time} width={layout.width} height={layout.height} />
          {!reducedMotion && (
            <Particles
              t={time}
              width={layout.width}
              height={layout.height}
              count={70}
            />
          )}
          <Lines
            t={time}
            placed={placed}
            width={layout.width}
            height={layout.height}
          />
          {SCIENCE_NODES.map((n, i) => (
            <NodeView key={n.key} node={placed[n.key]} index={i} t={time} />
          ))}
          {!reducedMotion && <Grain t={time} />}
        </div>
      )}
    </nav>
  );
}

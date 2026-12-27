"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  MusicalNoteIcon,
  PauseIcon,
  PlayIcon,
} from "@heroicons/react/24/outline";
import { assetUrl } from "@/config/asset-manifest";
import { HOME_MUSIC } from "@/config/home-music";
import {
  CYCLE2_START,
  SCIENCE_BRANCHES,
  SCIENCE_BRIDGES,
  SCIENCE_CAMERA,
  SCIENCE_CLOUD_NAMES,
  SCIENCE_CROSS_LINKS,
  SCIENCE_LAYOUTS,
  SCIENCE_NODES,
  SCIENCE_TREE_DURATION,
  type ScienceBridge,
  type ScienceCycle,
  type ScienceLayout,
  type ScienceLayoutName,
  type ScienceLink,
  type ScienceNode,
} from "@/config/science-tree";

/**
 * Light rendering for phones and tablets (coarse pointer). Blur filters and
 * the moving film grain are what make mobile Safari run slowly and then
 * reload the page ("A problem repeatedly occurred"). In light mode those
 * effects are swapped for plain gradients; desktop keeps the full look.
 */
const LiteContext = createContext(false);

// ────────────────────────────────────────────────────────────────────────────
// ScienceTreeHero — autoplay once, then hold the final frame.
//
// Cycle 1 grows from Nature:
//
//   row 1                 Nature
//   row 2        Physics  ·······  Mathematics     (· every left↔right
//   row 3        Chemistry ······  Programming        pair is linked by
//   row 4        Biology  ·······  Data               a coloured dotted
//   row 5        [Human]           [AI]               thread)
//                      ╲         ╱
//                         ●  ← Human and AI merge (mirror of Nature's split)
//
// Cycle 1 ends the way it began, mirrored: branches from Human and AI
// merge into one point below them. Cycle 2 grows straight out of that end
// point (its root is an invisible anchor placed exactly there) while the
// view glides down: New Physics, New Mathematics, … and it ends with
//
//   row 5        [Human] ━━ [Android] ━━ [Super AI]
//                      ╲       │        ╱
//                              ●   ← all three merge, like Cycle 1's end
//                      "to be continued ..."
//
// (lines from Human and Super AI meet, and the Android is born there).
// The animation plays once and holds on Cycle 2. Scrolling (wheel /
// trackpad) or swiping over the hero moves the view back up to Cycle 1 and
// down again. The tree is a picture only: nodes are not links.
//
// Data (subjects, timing, links, layouts) lives in `@/config/science-tree`.
// Two stages: 1920×974 "landscape" with side labels, and 1000×1294
// "portrait" with labels under the nodes, picked from the container's
// shape and contain-scaled to fit. Each cycle fills one stage-sized panel
// of a larger "world" that the camera pans across.
// Reduced-motion users see the static final frame (Cycle 2).
// The first pass is silent. The "Play with music" button starts the tree
// again with the music, second for second (`@/config/home-music`).
// ────────────────────────────────────────────────────────────────────────────

const DURATION = SCIENCE_TREE_DURATION;
/**
 * Width / height thresholds for the portrait (phone) stage, with a gap
 * between them so small resizes (a phone's address bar showing / hiding)
 * can't flip the layout back and forth.
 */
// Up to roughly square boxes (a phone's hero between the two tagline rows
// is about 1:1) use the phone layout; clearly wide boxes use desktop.
const PORTRAIT_ENTER = 1.2;
const PORTRAIT_LEAVE = 1.3;

// ── Music ───────────────────────────────────────────────────────────────────
/** off = the silent autoplay; the others follow the <audio> element. */
type MusicState = "off" | "playing" | "paused" | "ended";

const MUSIC_LABEL: Record<MusicState, string> = {
  off: "Play with music",
  playing: "Pause",
  paused: "Play",
  ended: "Play again",
};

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
  /** World position (Cycle 2 is shifted by the layout's cycleOffset). */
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

type Placed = Record<string, PlacedNode>;

function placeNodes(layout: ScienceLayout): Placed {
  const out: Placed = {};
  for (const n of SCIENCE_NODES) {
    const pos = layout.positions[n.slot];
    const off = n.cycle === 2 ? layout.cycleOffset : { x: 0, y: 0 };
    const r = (n.size * layout.nodeScale) / 2;
    const below =
      layout.labelPlacement === "below" || pos.labelSide === "below";
    const isRoot = n.slot === "root";
    const fontPx = (isRoot ? 26 : 21) * layout.labelFontScale;
    const labelGap = below ? 12 * layout.labelFontScale : 22;
    const eyebrow =
      below && splitNew(n.label).eyebrow ? fontPx * 0.62 * 1.4 : 0;
    const labelBlock =
      below && n.label ? labelGap + eyebrow + fontPx * 1.3 + 12 : 0;
    const y = pos.y + off.y;
    out[n.key] = {
      ...n,
      x: pos.x + off.x,
      y,
      r,
      labelSide: below ? "below" : pos.labelSide === "left" ? "left" : "right",
      fontPx,
      labelGap,
      bottom: y + r + labelBlock,
    };
  }
  return out;
}

/**
 * "NEW PHYSICS" → eyebrow "NEW" + main "PHYSICS". Used when labels sit
 * under nodes (phones), so long Cycle 2 names stay inside their column.
 */
function splitNew(label: string): { eyebrow: string | null; main: string } {
  return label.startsWith("NEW ")
    ? { eyebrow: "NEW", main: label.slice(4) }
    : { eyebrow: null, main: label };
}

/** A cycle's last bridge — its ending, which the shared glow follows. */
const bridgeOf = (cycle: ScienceCycle): ScienceBridge =>
  SCIENCE_BRIDGES.filter((b) => b.cycle === cycle).slice(-1)[0];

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

// ── Atmosphere: cloud, grain ───────────────────────────────────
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
        zIndex: 2, // above the stage, which comes later in the DOM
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

function Cloud({
  t,
  width,
  height,
}: {
  t: number;
  width: number;
  height: number;
}) {
  const lite = useContext(LiteContext);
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
        // Kept inside the stage so the glow fades out before the stage's
        // top / bottom edges instead of being cut off by them.
        height: height * 0.82,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`,
        opacity: reveal,
        willChange: lite ? undefined : "transform, opacity",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 40% 50% at 50% 50%, rgba(184, 212, 255, 0.18) 0%, rgba(201, 184, 255, 0.11) 35%, transparent 68%)",
          filter: lite ? undefined : "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 26% 22% at 50% 22%, rgba(255, 227, 168, 0.13) 0%, transparent 60%)",
          filter: lite ? undefined : "blur(50px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 22% 34% at 40% 62%, rgba(184, 230, 210, 0.11) 0%, transparent 58%)",
          filter: lite ? undefined : "blur(55px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 22% 34% at 60% 62%, rgba(201, 184, 255, 0.10) 0%, transparent 58%)",
          filter: lite ? undefined : "blur(55px)",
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
  rowGap,
}: {
  t: number;
  placed: Placed;
  width: number;
  height: number;
  /** Root-to-first-row distance; forks merge this far below their row. */
  rowGap: number;
}) {
  return (
    <svg
      aria-hidden
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <radialGradient id="tree-soft-white">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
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
      {SCIENCE_BRIDGES.map((b, i) =>
        b.shape === "fork" ? (
          <ForkBridge
            key={i}
            index={i}
            bridge={b}
            t={t}
            placed={placed}
            drop={rowGap}
          />
        ) : (
          <Bridge key={i} index={i} bridge={b} t={t} placed={placed} />
        )
      )}
    </svg>
  );
}

function Branches({ t, placed }: { t: number; placed: Placed }) {
  const lite = useContext(LiteContext);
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
              filter={lite ? undefined : "url(#tree-branch-glow)"}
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
              filter={lite ? undefined : "url(#tree-branch-soft)"}
            />
            {/* Growing tip */}
            {raw < 1 && (
              <>
                <circle
                  cx={tip.x}
                  cy={tip.y}
                  r={9}
                  fill={cB}
                  opacity={lite ? 0.12 : 0.25}
                  filter={lite ? undefined : "url(#tree-branch-glow)"}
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

/**
 * Cycle 1's ending: two branches drop from under Human and AI and merge
 * into one point below them (the node the bridge `spawns`, which the
 * layout places exactly there) — Nature's opening split, mirrored.
 */
function ForkBridge({
  bridge,
  index,
  t,
  placed,
  drop,
}: {
  bridge: ScienceBridge;
  index: number;
  t: number;
  placed: Placed;
  /** Distance below a/b where the branches merge (one row-gap). */
  drop: number;
}) {
  const lite = useContext(LiteContext);
  const raw = clamp((t - bridge.start) / bridge.dur, 0, 1);
  if (raw <= 0) return null;
  const p = easeInOutSine(raw);
  // End point: centred between a and b, one row-gap below them (the same
  // point the config's meetingPoint() gives for Cycle 1).
  const A = placed[bridge.a];
  const B = placed[bridge.b];
  const m = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 + drop };
  const join = bridge.start + bridge.dur;
  const spark = interpolate(
    [join - 0.1, join + 0.25, join + 1.6],
    [0, 1, 0.5],
    easeInOutSine
  )(t);
  return (
    <g>
      {[A, B, ...(bridge.also ?? []).map((k) => placed[k])].map((s, side) => {
        const p0 = { x: s.x, y: s.y + s.r };
        const dy = m.y - p0.y;
        const curve: Curve = [
          p0,
          { x: p0.x, y: p0.y + dy * 0.6 },
          { x: m.x, y: m.y - dy * 0.6 },
          m,
        ];
        const [c0, c1, c2, c3] = curve;
        const d = `M ${c0.x} ${c0.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${c3.x} ${c3.y}`;
        const gradId = `tree-fork-grad-${index}-${side}`;
        const tip = bezierAt(curve, p);
        return (
          <g key={side}>
            <defs>
              <linearGradient
                id={gradId}
                x1={c0.x}
                y1={c0.y}
                x2={c3.x}
                y2={c3.y}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor={s.color} stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - p}
              stroke={`url(#${gradId})`}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
              opacity={0.25}
              filter={lite ? undefined : "url(#tree-branch-glow)"}
            />
            <path
              d={d}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1 - p}
              stroke={`url(#${gradId})`}
              strokeWidth={2.2}
              strokeLinecap="round"
              fill="none"
              opacity={0.8}
              filter={lite ? undefined : "url(#tree-branch-soft)"}
            />
            {raw < 1 && (
              <circle
                cx={tip.x}
                cy={tip.y}
                r={2.8}
                fill="#ffffff"
                opacity={0.9}
              />
            )}
          </g>
        );
      })}
      {spark > 0 && (
        <>
          <circle
            cx={m.x}
            cy={m.y}
            r={24}
            fill={lite ? "url(#tree-soft-white)" : "#ffffff"}
            opacity={spark * 0.4}
            filter={lite ? undefined : "url(#tree-spark-glow)"}
          />
          <circle cx={m.x} cy={m.y} r={4} fill="#ffffff" opacity={spark} />
        </>
      )}
    </g>
  );
}

/** Midpoint of a bridge's two lines, in world coordinates. */
function bridgeMid(b: ScienceBridge, placed: Placed): Pt {
  // Halfway between the two node centres — the same point the config's
  // `meetingPoint()` uses to anchor Cycle 2's root.
  const a = placed[b.a];
  const c = placed[b.b];
  return { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
}

/**
 * Two lines grow from `a` and `b` and meet in the middle with a spark.
 * When the bridge spawns a node at its midpoint (Cycle 2's Android), the
 * lines stop at that node's edge instead of running under it.
 */
function Bridge({
  bridge,
  index,
  t,
  placed,
}: {
  bridge: ScienceBridge;
  index: number;
  t: number;
  placed: Placed;
}) {
  const lite = useContext(LiteContext);
  const { start, dur } = bridge;
  const raw = clamp((t - start) / dur, 0, 1);
  if (raw <= 0) return null;
  const p = easeInOutCubic(raw);
  const a = placed[bridge.a];
  const b = placed[bridge.b];
  const x0 = a.x + a.r + 16;
  const x1 = b.x - b.r - 16;
  const y0 = a.y;
  const y1 = b.y;
  const { x: mx, y: my } = bridgeMid(bridge, placed);
  const child = bridge.spawns ? placed[bridge.spawns] : undefined;
  const gap =
    child && !child.hidden && Math.hypot(child.x - mx, child.y - my) < 5
      ? child.r + 12
      : 0;
  const lTarget = mx - gap;
  const rTarget = mx + gap;
  const lx = x0 + (lTarget - x0) * p;
  const ly = y0 + (my - y0) * p;
  const rx = x1 - (x1 - rTarget) * p;
  const ry = y1 - (y1 - my) * p;
  const join = start + dur;
  const spark = interpolate(
    [join - 0.1, join + 0.25, join + 1.6],
    [0, 1, 0.45],
    easeInOutSine
  )(t);
  const gradId = `tree-bridge-grad-${index}`;
  const seg = (
    xa: number,
    ya: number,
    xb: number,
    yb: number,
    w: number,
    op: number,
    filter: string | undefined
  ) => (
    <line
      x1={xa}
      y1={ya}
      x2={xb}
      y2={yb}
      stroke={`url(#${gradId})`}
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
          id={gradId}
          x1={x0}
          y1={y0}
          x2={x1}
          y2={y1}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={a.color} />
          <stop offset="50%" stopColor={child?.color ?? "#ffffff"} />
          <stop offset="100%" stopColor={b.color} />
        </linearGradient>
      </defs>
      {seg(
        x0,
        y0,
        lx,
        ly,
        8,
        0.25,
        lite ? undefined : "url(#tree-branch-glow)"
      )}
      {seg(
        rx,
        ry,
        x1,
        y1,
        8,
        0.25,
        lite ? undefined : "url(#tree-branch-glow)"
      )}
      {seg(
        x0,
        y0,
        lx,
        ly,
        2.2,
        0.8,
        lite ? undefined : "url(#tree-branch-soft)"
      )}
      {seg(
        rx,
        ry,
        x1,
        y1,
        2.2,
        0.8,
        lite ? undefined : "url(#tree-branch-soft)"
      )}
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
            fill={lite ? "url(#tree-soft-white)" : "#ffffff"}
            opacity={spark * 0.35}
            filter={lite ? undefined : "url(#tree-spark-glow)"}
          />
          {!gap && (
            <circle cx={mx} cy={my} r={3.5} fill="#ffffff" opacity={spark} />
          )}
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
  lite?: boolean;
}

const glyphStyle = ({
  color,
  scale,
  opacity,
  lite,
}: GlyphProps): React.CSSProperties => ({
  position: "absolute",
  left: "50%",
  top: "50%",
  transform: `translate(-50%, -50%) scale(${scale})`,
  opacity,
  overflow: "visible",
  filter: lite ? undefined : `drop-shadow(0 0 10px ${color}55)`,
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

/**
 * The Android: an armoured humanoid in silver — the human figure's
 * proportions with a domed helmet and dark visor (red eye-line), shoulder
 * plates, a chest panel with a red core light, waist seams and knee joints.
 */
function AndroidGlyph(props: GlyphProps) {
  const { color, size } = props;
  const EYE = "#FF8A8A";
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
          id="tree-android-fill"
          x1={50}
          y1={4}
          x2={50}
          y2={96}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      {/* Helmet with visor and eye-line */}
      <path
        d="M 41 9 Q 50 2 59 9 L 59 20 Q 50 25 41 20 Z"
        fill="url(#tree-android-fill)"
      />
      <path
        d="M 43 12 L 57 12 L 55 15.5 L 50 17 L 45 15.5 Z"
        fill={PAGE_BG}
        opacity={0.85}
      />
      <path
        d="M 45 13.2 L 55 13.2"
        stroke={EYE}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      {/* Body: arms, torso, legs */}
      <g
        fill="none"
        stroke="url(#tree-android-fill)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 29 58 L 35 33" strokeWidth={7} />
        <path d="M 71 58 L 65 33" strokeWidth={7} />
        <path d="M 50 30 L 50 62" strokeWidth={15} />
        <path d="M 41 93 L 46 62 L 54 62 L 59 93" strokeWidth={8} />
      </g>
      {/* Shoulder plates */}
      <path
        d="M 30 33 Q 35 26 42 29 L 40 36 Z"
        fill="url(#tree-android-fill)"
      />
      <path
        d="M 70 33 Q 65 26 58 29 L 60 36 Z"
        fill="url(#tree-android-fill)"
      />
      {/* Chest panel and core light */}
      <path
        d="M 44 30 L 56 30 L 54 44 L 46 44 Z"
        fill={PAGE_BG}
        opacity={0.35}
      />
      <circle cx={50} cy={36} r={2.4} fill={EYE} />
      {/* Waist seams and knee joints */}
      <g stroke={PAGE_BG} strokeWidth={1} opacity={0.5}>
        <line x1={44} y1={50} x2={56} y2={50} />
        <line x1={44} y1={55} x2={56} y2={55} />
      </g>
      <g fill={PAGE_BG} opacity={0.5}>
        <circle cx={43.7} cy={77} r={2.4} />
        <circle cx={56.3} cy={77} r={2.4} />
      </g>
    </svg>
  );
}

/**
 * The Super AI: a glowing core in Cycle 1's AI lavender reading
 * "SUPER AI", with three tilted orbits of different sizes and colours
 * (lavender, sky blue, pink). Each orbit has a fixed white dot at its own
 * spot and a coloured dot slowly circling it.
 */
function SuperAiGlyph(props: GlyphProps & { t: number }) {
  const { color, size, t } = props;
  // Three orbits of different sizes (the longest reach past the 100-unit
  // box; the svg overflows visibly), tilts and colours. Each has a fixed
  // dot at its own spot (angle `dot`, degrees round the orbit) and a
  // second dot travelling at its own speed.
  // `rest`: where the travelling dot comes to rest when the animation ends
  // (degrees past the fixed dot), so the two never sit side by side.
  const orbits = [
    { tilt: 0, rx: 54, ry: 13, color, dot: 200, speed: 0.55, rest: 150 },
    {
      tilt: 58,
      rx: 48,
      ry: 12,
      color: "#9FD8FF",
      dot: -28,
      speed: 0.8,
      rest: 200,
    },
    {
      tilt: -64,
      rx: 52,
      ry: 10,
      color: "#FFB8DC",
      dot: 152,
      speed: 1.05,
      rest: 190,
    },
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      width={size}
      height={size}
      style={glyphStyle(props)}
    >
      <defs>
        <radialGradient id="tree-superai-fill" cx="38%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </radialGradient>
      </defs>
      {/* Orbits */}
      {orbits.map((o, k) => {
        const fixed = (o.dot * Math.PI) / 180;
        const moving =
          ((o.dot + o.rest) * Math.PI) / 180 +
          (t - SCIENCE_TREE_DURATION) * o.speed;
        return (
          <g key={k} transform={`rotate(${o.tilt} 50 50)`}>
            <ellipse
              cx={50}
              cy={50}
              rx={o.rx}
              ry={o.ry}
              fill="none"
              stroke={o.color}
              strokeWidth={1.3}
              opacity={0.9}
            />
            {/* Fixed dot, each at a different place on its orbit */}
            <circle
              cx={50 + o.rx * Math.cos(fixed)}
              cy={50 + o.ry * Math.sin(fixed)}
              r={2.8}
              fill="#ffffff"
            />
            {/* Travelling dot in the orbit's colour */}
            <circle
              cx={50 + o.rx * Math.cos(moving)}
              cy={50 + o.ry * Math.sin(moving)}
              r={2.1}
              fill={o.color}
            />
          </g>
        );
      })}
      {/* Core */}
      <circle cx={50} cy={50} r={28} fill="url(#tree-superai-fill)" />
      <text
        x={50}
        y={43}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={10}
        fontWeight={700}
        letterSpacing={1.6}
        fill={PAGE_BG}
        fontFamily='var(--font-accent), Roboto, "Helvetica Neue", sans-serif'
      >
        SUPER
      </text>
      <text
        x={50}
        y={57}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={17}
        fontWeight={800}
        letterSpacing={1}
        fill={PAGE_BG}
        fontFamily='var(--font-accent), Roboto, "Helvetica Neue", sans-serif'
      >
        AI
      </text>
    </svg>
  );
}

// ── Nodes ───────────────────────────────────────────────────────────────────
function NodeLabel({ node, t }: { node: PlacedNode; t: number }) {
  const lite = useContext(LiteContext);
  const op = easeOutCubic(clamp((t - node.appear - 0.3) / 1.0, 0, 1));
  if (op <= 0 || !node.label) return null;
  const isRoot = node.slot === "root";
  const tracking = isRoot ? "0.38em" : "0.28em";
  const below = node.labelSide === "below";
  const { eyebrow, main } = below
    ? splitNew(node.label)
    : { eyebrow: null, main: node.label };
  const text = (
    <span
      className="block text-[rgba(232,236,245,0.8)]"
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
      {eyebrow && (
        <span
          className="block"
          style={{
            fontSize: node.fontPx * 0.62,
            letterSpacing: "0.4em",
            paddingLeft: "0.4em",
            lineHeight: 1.4,
            opacity: 0.7,
          }}
        >
          {eyebrow}
        </span>
      )}
      {main}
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
          textAlign: "center",
          opacity: op,
          willChange: lite ? undefined : "opacity, transform",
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
        willChange: lite ? undefined : "opacity, transform",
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
  const lite = useContext(LiteContext);
  const reveal = easeInOutCubic(clamp((t - node.appear) / 1.2, 0, 1));
  if (reveal <= 0 || node.hidden) return null;

  const pulseFreq = 0.8 + index * 0.07;
  const pulsePhase = index * 1.1;
  const pulse = 1 + Math.sin(t * pulseFreq + pulsePhase) * 0.04;
  // Shared "the whole tree is alive" glow as its cycle's bridge meets.
  const bridge = bridgeOf(node.cycle);
  const join = bridge.start + bridge.dur;
  const settle = interpolate(
    [join, join + 0.8, join + 1.9],
    [0, 0.07, 0],
    easeInOutSine
  )(t);
  const s = reveal * pulse * (1 + settle);
  const size = node.r * 2;
  const c = node.color;

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        left: node.x - node.r,
        top: node.y - node.r,
        width: size,
        height: size,
      }}
    >
      <span aria-hidden className="absolute inset-0 block">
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
            filter: lite ? undefined : "blur(24px)",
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
            filter: lite ? undefined : "blur(10px)",
            opacity: reveal * 0.55,
            pointerEvents: "none",
          }}
        />
        {node.glyph === "ai" ? (
          <AiGlyph
            color={c}
            size={size}
            scale={s}
            opacity={reveal}
            lite={lite}
          />
        ) : node.glyph === "human" ? (
          <HumanGlyph
            color={c}
            size={size}
            scale={s}
            opacity={reveal}
            lite={lite}
          />
        ) : node.glyph === "android" ? (
          <AndroidGlyph
            color={c}
            size={size}
            scale={s}
            opacity={reveal}
            lite={lite}
          />
        ) : node.glyph === "superai" ? (
          <SuperAiGlyph
            color={c}
            size={size}
            scale={s}
            opacity={reveal}
            lite={lite}
            t={t}
          />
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
                filter: lite ? undefined : "blur(4px)",
                opacity: reveal * 0.6,
                pointerEvents: "none",
              }}
            />
          </>
        )}
        {node.slot === "root" && (
          <RootRing t={t} reveal={reveal} color={c} size={size} />
        )}
      </span>
      <NodeLabel node={node} t={t} />
    </div>
  );
}

/**
 * The name of a cycle's cloud, written in its middle in the same type as the
 * subject labels. It is drawn before the lines, so they pass in front of it.
 */
function CloudName({
  t,
  layout,
  cycle,
}: {
  t: number;
  layout: ScienceLayout;
  cycle: ScienceCycle;
}) {
  const { label, appear, dur } = SCIENCE_CLOUD_NAMES[cycle];
  const op = easeOutCubic(clamp((t - appear) / dur, 0, 1));
  if (op <= 0) return null;
  const { physics, biology, human } = layout.positions;
  // Phones: labels sit under the nodes, so the free space is between spheres.
  const below = layout.labelPlacement === "below";
  const y = below ? biology.y + 26 : (physics.y + human.y) / 2;
  const fontPx = 21 * layout.labelFontScale;
  const { eyebrow, main } = below
    ? splitNew(label)
    : { eyebrow: null, main: label };
  return (
    <span
      className="block text-[rgba(232,236,245,0.8)]"
      style={{
        position: "absolute",
        left: "50%",
        top: y,
        transform: "translate(-50%, -50%)",
        whiteSpace: "nowrap",
        textAlign: "center",
        fontSize: fontPx,
        fontWeight: 400,
        letterSpacing: "0.28em",
        paddingLeft: "0.28em",
        lineHeight: 1.3,
        opacity: op,
      }}
    >
      {eyebrow && (
        <span
          className="block"
          style={{
            fontSize: fontPx * 0.62,
            letterSpacing: "0.4em",
            paddingLeft: "0.4em",
            lineHeight: 1.4,
            opacity: 0.7,
          }}
        >
          {eyebrow}
        </span>
      )}
      {main}
    </span>
  );
}

// ── Ending caption ──────────────────────────────────────────────────────────
/**
 * "to be continued ..." under the point where Cycle 2's branches merge,
 * fading in once they have met.
 */
function ToBeContinued({
  t,
  placed,
  layout,
}: {
  t: number;
  placed: Placed;
  layout: ScienceLayout;
}) {
  const last = SCIENCE_BRIDGES[SCIENCE_BRIDGES.length - 1];
  const join = last.start + last.dur;
  const op = easeOutCubic(clamp((t - join - 0.4) / 1.4, 0, 1));
  if (op <= 0) return null;
  const a = placed[last.a];
  const b = placed[last.b];
  const drop = layout.positions.physics.y - layout.positions.root.y;
  const x = (a.x + b.x) / 2;
  const y = (a.y + b.y) / 2 + drop;
  const fs = 20 * layout.labelFontScale;
  return (
    <span
      style={{
        position: "absolute",
        left: x,
        top: y + 26 * layout.labelFontScale,
        transform: `translate(-50%, ${(1 - op) * 8}px)`,
        whiteSpace: "nowrap",
        fontSize: fs,
        fontWeight: 300,
        fontStyle: "italic",
        letterSpacing: "0.3em",
        paddingLeft: "0.3em",
        color: "rgba(232, 236, 245, 0.75)",
        textShadow: "0 0 24px rgba(217, 200, 255, 0.35)",
        opacity: op,
        pointerEvents: "none",
      }}
    >
      to be continued ...
    </span>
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
  const [lite, setLite] = useState(false);
  /**
   * null = the camera follows the timeline. A number (0 = Cycle 1,
   * 1 = Cycle 2, anything between) = the visitor has scrolled / swiped.
   */
  const [manualCam, setManualCam] = useState<number | null>(null);
  // Latest values for the wheel / touch listeners (bound once).
  const camRef = useRef(0);
  const timeRef = useRef(0);
  const spanRef = useRef(1);
  const layoutRef = useRef<ScienceLayoutName>("landscape");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [music, setMusic] = useState<MusicState>("off");
  const musicOff = music === "off";

  const layout = SCIENCE_LAYOUTS[layoutName];
  const placed = useMemo(() => placeNodes(layout), [layout]);
  const worldW = layout.width + layout.cycleOffset.x;
  const worldH = layout.height + layout.cycleOffset.y;

  useEffect(() => {
    setMounted(true);
    // Phones and tablets: touch-first screens get the light rendering.
    setLite(
      window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(hover: none)").matches
    );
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
      const ratio = h > 0 ? w / h : 1;
      const name: ScienceLayoutName =
        layoutRef.current === "portrait"
          ? ratio > PORTRAIT_LEAVE
            ? "landscape"
            : "portrait"
          : ratio < PORTRAIT_ENTER
            ? "portrait"
            : "landscape";
      layoutRef.current = name;
      const L = SCIENCE_LAYOUTS[name];
      setLayoutName(name);
      // Fit the tree's width (not the whole stage) and the stage height;
      // the stage's empty sides may be cropped by the container.
      setScale(Math.max(0.05, Math.min(w / L.fitWidth, h / L.height)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  // Autoplay once without sound, then hold the final frame. Reduced motion →
  // final frame. Once the visitor starts the music, the music leads instead.
  useEffect(() => {
    if (!mounted || !musicOff) return;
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
  }, [mounted, reducedMotion, musicOff]);

  // With music: the audio element is the clock, so pausing, seeking with the
  // media keys or a slow connection can never pull picture and sound apart.
  // The music is longer than the tree: its last notes fade over the finished
  // picture.
  useEffect(() => {
    const audio = audioRef.current;
    if (musicOff || !audio) return;
    if (reducedMotion) {
      setTime(DURATION);
      return;
    }
    if (music !== "playing") return;
    let raf = 0;
    let last: number | null = null;
    let pos = audio.currentTime;
    const step = (ts: number) => {
      // Some browsers report the position in coarse steps: run on the frame
      // clock and lean gently toward the reported position.
      const real = audio.currentTime;
      const dt = last == null || audio.readyState < 3 ? 0 : (ts - last) / 1000;
      last = ts;
      pos += dt;
      pos = Math.abs(real - pos) > 0.25 ? real : pos + (real - pos) * 0.1;
      setTime(pos);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [music, musicOff, reducedMotion]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    // From the start (first play, play again): the camera leads again.
    if (audio.ended || audio.currentTime === 0) setManualCam(null);
    audio.play().catch((error: unknown) => {
      // Pausing while it is still loading is not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMusic("off");
    });
  };
  const MusicIcon =
    music === "playing"
      ? PauseIcon
      : music === "paused"
        ? PlayIcon
        : MusicalNoteIcon;

  // Camera: 0 = Cycle 1 panel, 1 = Cycle 2 panel. It follows the timeline
  // until the visitor scrolls / swipes.
  const autoCam = easeInOutCubic(
    clamp((time - SCIENCE_CAMERA.start) / SCIENCE_CAMERA.dur, 0, 1)
  );
  const cam = manualCam ?? autoCam;

  // Keep the listeners' view of the world current.
  useEffect(() => {
    camRef.current = cam;
    timeRef.current = time;
    // Screen pixels for a full Cycle 1 → Cycle 2 move.
    spanRef.current = Math.max(
      1,
      Math.hypot(layout.cycleOffset.x, layout.cycleOffset.y) * scale
    );
  });

  // Scrolling (wheel / trackpad) and swiping move the view between the two
  // cycles once Cycle 2 has started. At either end the event is left alone,
  // so the page itself can still scroll.
  useEffect(() => {
    if (!mounted) return;
    const el = containerRef.current;
    if (!el) return;
    const move = (dy: number): boolean => {
      if (timeRef.current < CYCLE2_START) return false;
      const cur = camRef.current;
      const next = clamp(cur + dy / spanRef.current, 0, 1);
      if (Math.abs(next - cur) < 1e-4) return false;
      camRef.current = next;
      setManualCam(next);
      return true;
    };
    const onWheel = (e: WheelEvent) => {
      const dy =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * el.clientHeight
            : e.deltaY;
      if (move(dy)) e.preventDefault();
    };
    // Touch. The hero opts out of the browser's own vertical panning
    // (touch-action below), so Android's pull-to-refresh can never start
    // here and reload the page. Instead:
    //  - a deliberate, mostly vertical drag (past a small dead zone) moves
    //    the view between the cycles, so taps never rewind it;
    //  - any vertical movement the view does not use scrolls the page,
    //    as a normal swipe would.
    let lastY: number | null = null;
    let start: { x: number; y: number } | null = null;
    let engaged = false;
    const onTouchStart = (e: TouchEvent) => {
      engaged = false;
      if (e.touches.length === 1) {
        start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        lastY = start.y;
      } else {
        start = null;
        lastY = null;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1 || !start || lastY == null) return;
      const x = e.touches[0].clientX;
      const y = e.touches[0].clientY;
      const dy = lastY - y;
      lastY = y;
      if (!engaged) {
        const dx = x - start.x;
        const dyTotal = y - start.y;
        engaged =
          Math.abs(dyTotal) >= 24 && Math.abs(dyTotal) >= Math.abs(dx) * 1.5;
      }
      if (e.cancelable) e.preventDefault();
      if (engaged && move(dy)) return;
      if (dy !== 0) window.scrollBy(0, dy);
    };
    const onTouchEnd = () => {
      lastY = null;
      start = null;
      engaged = false;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [mounted]);

  return (
    <>
      <div
        ref={containerRef}
        role="img"
        aria-label="Science tree in two cycles. Cycle 1: Nature branches into Physics and Mathematics; Physics leads to Chemistry, then Biology, then the human being; Mathematics leads to Programming, then Data, then AI; dotted threads link every subject on the left to every subject on the right; Human and AI merge into one point, mirroring how Nature split; the space between the two sides is named Business. Cycle 2 grows straight out of that point into New Physics, New Mathematics, New Chemistry, New Programming, New Biology and New Data around a space named New Business, and ends with Human, Android and Super AI, which merge into one point the way Cycle 1 ended, followed by the words to be continued."
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: PAGE_BG,
          // Vertical swipes are handled in code (see the touch listeners).
          touchAction: "pan-x pinch-zoom",
          overscrollBehavior: "contain",
        }}
      >
        {/* Film grain over the whole hero box (not just the scaled stage),
            so there is no visible seam where the stage ends. */}
        {mounted && !reducedMotion && !lite && <Grain t={time} />}
        {mounted && (
          <LiteContext.Provider value={lite}>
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
              {/* The world: two stage-sized panels, panned by the camera. */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: worldW,
                  height: worldH,
                  transform: `translate(${-layout.cycleOffset.x * cam}px, ${-layout.cycleOffset.y * cam}px)`,
                  willChange: lite ? undefined : "transform",
                }}
              >
                {([1, 2] as const).map((c) => (
                  <div
                    key={c}
                    style={{
                      position: "absolute",
                      left: c === 2 ? layout.cycleOffset.x : 0,
                      top: c === 2 ? layout.cycleOffset.y : 0,
                      width: layout.width,
                      height: layout.height,
                      pointerEvents: "none",
                    }}
                  >
                    <Cloud
                      t={c === 1 ? time : time - (CYCLE2_START - 1)}
                      width={layout.width}
                      height={layout.height}
                    />
                    <CloudName t={time} layout={layout} cycle={c} />
                  </div>
                ))}
                <Lines
                  t={time}
                  placed={placed}
                  width={worldW}
                  height={worldH}
                  rowGap={layout.positions.physics.y - layout.positions.root.y}
                />
                {SCIENCE_NODES.map((n, i) => (
                  <NodeView
                    key={n.key}
                    node={placed[n.key]}
                    index={i}
                    t={time}
                  />
                ))}
                <ToBeContinued t={time} placed={placed} layout={layout} />
              </div>
              {/* Soft fade at the top edge when the view has moved down, so the
                bottom of Cycle 1 dissolves instead of being cut off. */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: layout.height * 0.13,
                  background: `linear-gradient(${PAGE_BG}, ${PAGE_BG}00)`,
                  opacity: cam,
                  pointerEvents: "none",
                }}
              />
            </div>
          </LiteContext.Provider>
        )}
      </div>
      {/* Sound never starts by itself; nothing is downloaded before the click. */}
      <audio
        ref={audioRef}
        src={assetUrl(HOME_MUSIC.src)}
        preload="none"
        onPlay={() => setMusic("playing")}
        onPause={(e) => setMusic(e.currentTarget.ended ? "ended" : "paused")}
        onEnded={() => setMusic("ended")}
      />
      <button
        type="button"
        onClick={toggleMusic}
        title={HOME_MUSIC.title}
        className="absolute bottom-3 right-3 flex h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-line-700 bg-ink-800/80 px-2.5 text-sm text-text-300 transition-colors hover:text-text-100 focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue md:bottom-4 md:right-6 md:px-4"
      >
        <MusicIcon className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only md:not-sr-only">{MUSIC_LABEL[music]}</span>
      </button>
    </>
  );
}

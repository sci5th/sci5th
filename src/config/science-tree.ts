// Science Tree — data for the Home page hero (`ScienceTreeHero`).
//
// Two cycles of the same tree, shown one after the other:
//
//   Cycle 1 grows from Nature: Physics → Chemistry → Biology → Human, and
//   Mathematics → Programming → Data → AI. Human and AI reach toward each
//   other and meet.
//
//   Cycle 1 ends the way it began, mirrored: Human and AI's branches
//   merge into one point below them. Cycle 2 grows straight out of that
//   end point (an invisible root placed exactly on it) with the same shape one level down: New Physics,
//   New Mathematics, … New Data. Its
//   final row is Human — Android — Super AI: lines from Human and Super AI
//   meet in the middle, and the Android is born there. Then Cycle 2 ends
//   like Cycle 1: all three merge down into one point.
//
// Cycle 2 is generated from Cycle 1 (labels prefixed "New", times mapped
// with `toCycle2Time`, positions shifted by the layout's `cycleOffset`,
// which is derived so Cycle 2's root lands on Cycle 1's meeting point),
// so editing a Cycle 1 subject updates both cycles.
//
// Kept separate from the component so editors can rename a subject,
// retime a branch or repoint a link without touching animation code.
// `science-tree.test.ts` checks every `focusPath` exists in the Human
// Knowledge map and that the timeline is consistent.

export type ScienceGlyph = "ai" | "human" | "android" | "superai";

/** Where a node sits inside its cycle's panel (see SCIENCE_LAYOUTS). */
export type ScienceSlot =
  | "root"
  | "physics"
  | "math"
  | "chemistry"
  | "programming"
  | "biology"
  | "data"
  | "human"
  | "ai"
  | "middle";

export type ScienceCycle = 1 | 2;

export interface ScienceNode {
  key: string;
  cycle: ScienceCycle;
  slot: ScienceSlot;
  /** Accessible name, used for the link's label. */
  name: string;
  /** Visible text beside / below the node. Empty = no label (the glyph speaks). */
  label: string;
  color: string;
  /** Diameter in stage px before the layout's `nodeScale`. */
  size: number;
  /** Seconds — when the node starts blooming in. */
  appear: number;
  glyph?: ScienceGlyph;
  /** Path in the Human Knowledge map, used for `?focus=` deep links. */
  focusPath: string;
  /**
   * An invisible anchor: no sphere, label or link, only a point that
   * branches grow from (Cycle 2's root, on Cycle 1's meeting point).
   */
  hidden?: boolean;
}

export interface ScienceLink {
  from: string;
  to: string;
  /** Seconds — when the line starts drawing. */
  start: number;
  /** Seconds — time to draw fully. */
  dur: number;
}

/** A dotted cross-link: one colour per link, so each reads on its own. */
export interface ScienceCrossLink extends ScienceLink {
  color: string;
}

/**
 * Two lines grow from `a` and `b` and meet in the middle. If `spawns` is
 * set, that node is born at the meeting point.
 */
export interface ScienceBridge {
  a: string;
  b: string;
  start: number;
  dur: number;
  cycle: ScienceCycle;
  spawns?: string;
  /** "fork" only: more nodes whose stems also merge into the end point. */
  also?: readonly string[];
  /**
   * "line" (default): a straight line from `a` to `b`, meeting in the middle.
   * "fork": two curves drop from under `a` and `b` and merge into one point
   * below them — Nature's opening split, mirrored (Cycle 1's ending).
   */
  shape?: "line" | "fork";
}

const HK = "Nature/Human Knowledge";
const NAT = `${HK}/Natural Sciences`;
const CS = `${HK}/Formal Sciences/Computer Science`;
const AI_PATH = `${CS}/Artificial Intelligence`;

// ── Cycle 1 ────────────────────────────────────────────────────────────────

const CYCLE1_NODES: readonly ScienceNode[] = [
  {
    key: "nature",
    cycle: 1,
    slot: "root",
    name: "Nature",
    label: "NATURE",
    color: "#FFE3A8",
    size: 88,
    appear: 1.0,
    focusPath: "Nature",
  },
  {
    key: "physics",
    cycle: 1,
    slot: "physics",
    name: "Physics",
    label: "PHYSICS",
    color: "#B8D4FF",
    size: 68,
    appear: 3.3,
    focusPath: `${NAT}/Physics`,
  },
  {
    key: "math",
    cycle: 1,
    slot: "math",
    name: "Mathematics",
    label: "MATHEMATICS",
    color: "#C9B8FF",
    size: 68,
    appear: 3.5,
    focusPath: `${HK}/Formal Sciences/Mathematics`,
  },
  {
    key: "chemistry",
    cycle: 1,
    slot: "chemistry",
    name: "Chemistry",
    label: "CHEMISTRY",
    color: "#FFD4B8",
    size: 64,
    appear: 5.3,
    focusPath: `${NAT}/Chemistry`,
  },
  {
    key: "programming",
    cycle: 1,
    slot: "programming",
    name: "Programming",
    label: "PROGRAMMING",
    color: "#B8E4F5",
    size: 64,
    appear: 5.5,
    focusPath: `${CS}/Software Engineering/Programming Languages`,
  },
  {
    key: "biology",
    cycle: 1,
    slot: "biology",
    name: "Biology",
    label: "BIOLOGY",
    color: "#B8E6D2",
    size: 64,
    appear: 7.3,
    focusPath: `${NAT}/Biology`,
  },
  {
    key: "data",
    cycle: 1,
    slot: "data",
    name: "Data",
    label: "DATA",
    color: "#C2CCFF",
    size: 64,
    appear: 7.5,
    focusPath: `${HK}/Professions & Interdisciplinary/Data Science`,
  },
  {
    key: "human",
    cycle: 1,
    slot: "human",
    name: "The human being",
    label: "",
    color: "#F5C2D4",
    size: 96,
    appear: 9.3,
    glyph: "human",
    focusPath: `${HK}/Applied Sciences & Technology/Medicine & Health Sciences/Basic Medical Sciences/Anatomy`,
  },
  {
    key: "ai",
    cycle: 1,
    slot: "ai",
    name: "Artificial Intelligence",
    label: "",
    color: "#D9C8FF",
    size: 84,
    appear: 9.5,
    glyph: "ai",
    focusPath: AI_PATH,
  },
];

const CYCLE1_BRANCHES: readonly ScienceLink[] = [
  { from: "nature", to: "physics", start: 2.0, dur: 1.4 },
  { from: "nature", to: "math", start: 2.2, dur: 1.4 },
  { from: "physics", to: "chemistry", start: 4.2, dur: 1.2 },
  { from: "math", to: "programming", start: 4.4, dur: 1.2 },
  { from: "chemistry", to: "biology", start: 6.2, dur: 1.2 },
  { from: "programming", to: "data", start: 6.4, dur: 1.2 },
  { from: "biology", to: "human", start: 8.2, dur: 1.2 },
  { from: "data", to: "ai", start: 8.4, dur: 1.2 },
];

/**
 * Dotted "influence" threads: every pairing of a natural-science node
 * (left) with a formal / computing node (right), Human ↔ AI included.
 * Cycle 2 reuses all of them except Human ↔ AI, which there is the solid
 * line the Android is born on.
 */
const CYCLE1_CROSS_LINKS: readonly ScienceCrossLink[] = [
  { from: "physics", to: "math", color: "#F79797", start: 9.6, dur: 0.8 }, // mathematics is the language of physics
  {
    from: "physics",
    to: "programming",
    color: "#F7BD97",
    start: 9.72,
    dur: 0.8,
  }, // simulation; computers are built on physics
  { from: "physics", to: "data", color: "#F7E497", start: 9.84, dur: 0.8 }, // experiments produce data
  { from: "physics", to: "ai", color: "#E4F797", start: 9.96, dur: 0.8 }, // physics-informed models, AI hardware
  { from: "chemistry", to: "math", color: "#BDF797", start: 10.08, dur: 0.8 }, // quantum and physical chemistry
  {
    from: "chemistry",
    to: "programming",
    color: "#97F797",
    start: 10.2,
    dur: 0.8,
  }, // computational chemistry
  { from: "chemistry", to: "data", color: "#97F7BD", start: 10.32, dur: 0.8 }, // cheminformatics
  { from: "chemistry", to: "ai", color: "#97F7E4", start: 10.44, dur: 0.8 }, // AI-driven molecule and drug design
  { from: "biology", to: "math", color: "#97E4F7", start: 10.56, dur: 0.8 }, // mathematical biology
  {
    from: "biology",
    to: "programming",
    color: "#97BDF7",
    start: 10.68,
    dur: 0.8,
  }, // bioprogramming, synthetic biology
  { from: "biology", to: "data", color: "#9797F7", start: 10.8, dur: 0.8 }, // bioinformatics, genomics
  { from: "biology", to: "ai", color: "#BD97F7", start: 10.92, dur: 0.8 }, // the brain inspired neural networks
  { from: "human", to: "math", color: "#E497F7", start: 11.04, dur: 0.8 }, // humans invented mathematics
  {
    from: "human",
    to: "programming",
    color: "#F797E4",
    start: 11.16,
    dur: 0.8,
  }, // humans write programs
  { from: "human", to: "data", color: "#F797BD", start: 11.28, dur: 0.8 }, // health and behavioural data
  { from: "human", to: "ai", color: "#F5E6C8", start: 11.4, dur: 0.8 }, // humans build AI; AI learns from humans
];

const CYCLE1_BRIDGE: ScienceBridge = {
  a: "human",
  b: "ai",
  start: 11.9,
  dur: 1.4,
  cycle: 1,
  // Ends the way Cycle 1 began, mirrored: Nature splits into two branches,
  // and Human and AI merge back into one point. That point becomes Cycle
  // 2's (invisible) root, so Cycle 2 splits again from exactly there.
  shape: "fork",
  spawns: "origin2",
};

// ── Hand-over ──────────────────────────────────────────────────────────────

/** Seconds — Human and AI meet; Cycle 2 starts growing from that point. */
export const CYCLE2_START = +(
  CYCLE1_BRIDGE.start +
  CYCLE1_BRIDGE.dur +
  0.3
).toFixed(3); // 13.3

/** The view glides down to Cycle 2 as its first branches grow. */
export const SCIENCE_CAMERA = { start: CYCLE2_START - 0.1, dur: 2.6 } as const;

// ── Cycle 2 (generated from Cycle 1) ───────────────────────────────────────

/** Cycle 2 replays Cycle 1's choreography a little faster. */
const CYCLE2_SPEED = 0.75;
/** Maps a Cycle 1 time to the matching Cycle 2 time. */
export function toCycle2Time(t1: number): number {
  const ROOT1_APPEAR = 1.0;
  return +(CYCLE2_START + (t1 - ROOT1_APPEAR) * CYCLE2_SPEED).toFixed(3);
}

/** Cycle 1 key → Cycle 2 key. */
const KEY2: Record<string, string> = {
  nature: "origin2",
  physics: "physics2",
  math: "math2",
  chemistry: "chemistry2",
  programming: "programming2",
  biology: "biology2",
  data: "data2",
  human: "human2",
  ai: "superai",
};

const CYCLE2_NODES: readonly ScienceNode[] = CYCLE1_NODES.map((n) => {
  const base = {
    ...n,
    key: KEY2[n.key],
    cycle: 2 as const,
    appear: toCycle2Time(n.appear),
  };
  switch (n.key) {
    case "nature":
      // Invisible root, sitting exactly on Cycle 1's Human–AI meeting point.
      return {
        ...base,
        name: "Where Human and AI meet",
        label: "",
        color: "#F2DDF0",
        size: 0,
        hidden: true,
        focusPath: `${HK}/Professions & Interdisciplinary/Cognitive Science/AI & Cognition/Human-AI Interaction`,
      };
    case "human":
      return base;
    case "ai":
      return {
        ...base,
        name: "Super AI",
        label: "",
        color: "#D9C8FF", // the same lavender as Cycle 1's AI chip
        // Larger than the other figures so "SUPER AI" on the core stays legible.
        size: 124,
        glyph: "superai" as const,
        focusPath: `${AI_PATH}/AI Safety & Alignment`,
      };
    default:
      return { ...base, name: `New ${n.name}`, label: `NEW ${n.label}` };
  }
});

const CYCLE2_BRIDGE: ScienceBridge = {
  a: "human2",
  b: "superai",
  start: toCycle2Time(CYCLE1_BRIDGE.start),
  dur: CYCLE1_BRIDGE.dur,
  cycle: 2,
  spawns: "android",
};

const ANDROID: ScienceNode = {
  key: "android",
  cycle: 2,
  slot: "middle",
  name: "Android",
  label: "",
  color: "#CFD8E6", // silver armour
  size: 96,
  appear: +(CYCLE2_BRIDGE.start + CYCLE2_BRIDGE.dur - 0.1).toFixed(3),
  glyph: "android",
  focusPath: `${AI_PATH}/Robotics & Embodied AI`,
};

const mapLink = <T extends ScienceLink>(l: T): T => ({
  ...l,
  from: KEY2[l.from],
  to: KEY2[l.to],
  start: toCycle2Time(l.start),
  dur: +(l.dur * CYCLE2_SPEED).toFixed(3),
});

// ── Exports ────────────────────────────────────────────────────────────────

export const SCIENCE_NODES: readonly ScienceNode[] = [
  ...CYCLE1_NODES,
  ...CYCLE2_NODES,
  ANDROID,
];

/** Parent → child branches of both trees. */
export const SCIENCE_BRANCHES: readonly ScienceLink[] = [
  ...CYCLE1_BRANCHES,
  ...CYCLE1_BRANCHES.map(mapLink),
];

/**
 * Cycle 2 only: once the Android is born, a dotted thread links it to every
 * "New …" subject, one colour each (hues set between Cycle 1's).
 */
const ANDROID_LINKS: readonly ScienceCrossLink[] = (
  [
    ["physics2", "#F5B4A3"],
    ["math2", "#E4F5A3"],
    ["chemistry2", "#A3F5B4"],
    ["programming2", "#A3E4F5"],
    ["biology2", "#B4A3F5"],
    ["data2", "#F5A3E4"],
  ] as const
).map(([to, color], i) => ({
  from: "android",
  to,
  color,
  start: +(ANDROID.appear + 0.3 + i * 0.1).toFixed(3),
  dur: 0.8,
}));

export const SCIENCE_CROSS_LINKS: readonly ScienceCrossLink[] = [
  ...CYCLE1_CROSS_LINKS,
  ...CYCLE1_CROSS_LINKS.filter(
    (l) => !(l.from === "human" && l.to === "ai")
  ).map(mapLink),
  ...ANDROID_LINKS,
];

/**
 * Cycle 2 ends the way Cycle 1 did: once the Android is born, branches drop
 * from Human and Super AI (and a stem from the Android between them) and
 * merge into one point below — Cycle 2's opening split, mirrored.
 */
const CYCLE2_FORK: ScienceBridge = {
  a: "human2",
  b: "superai",
  also: ["android"],
  // Starts after the Android's dotted threads (ANDROID_LINKS) have drawn.
  start: +(ANDROID.appear + 1.7).toFixed(3),
  dur: CYCLE1_BRIDGE.dur,
  cycle: 2,
  shape: "fork",
};

export const SCIENCE_BRIDGES: readonly ScienceBridge[] = [
  CYCLE1_BRIDGE,
  CYCLE2_BRIDGE,
  CYCLE2_FORK,
];

/** Seconds — one pass, then the final frame holds. */
export const SCIENCE_TREE_DURATION = +(
  CYCLE2_FORK.start +
  CYCLE2_FORK.dur +
  2.2
).toFixed(3);

// ── Layouts ────────────────────────────────────────────────────────────────
// "landscape" is the desktop stage; "portrait" is used when the hero is
// taller than it is wide (phones, upright tablets) so labels stay legible.
// Each cycle fills one stage-sized panel. Cycle 2's panel is shifted by
// `cycleOffset` so its root slot lands exactly on Cycle 1's end point
// (where Human and AI merge); the view glides down by that much.

export type ScienceLayoutName = "landscape" | "portrait";

export interface ScienceLayout {
  width: number;
  height: number;
  /** Where Cycle 2's panel sits relative to Cycle 1's (derived). */
  cycleOffset: { x: number; y: number };
  /** Multiplies every node's `size`. */
  nodeScale: number;
  /** Multiplies label font sizes. */
  labelFontScale: number;
  /** "side": labels beside nodes; "below": labels centred under nodes. */
  labelPlacement: "side" | "below";
  positions: Record<
    ScienceSlot,
    { x: number; y: number; labelSide?: "left" | "right" | "below" }
  >;
}

const L_LEFT = 740;
const L_MID = 960;
const L_RIGHT = 1180;
// Row gap 160 leaves one more gap below Human / AI for Cycle 1's merge point
// (950), so the ending has the same margin at the bottom as Nature at the top.
const L_ROWS = [150, 310, 470, 630, 790] as const;

// Wide columns and tighter rows leave room for "NEW …" labels (stacked
// on two lines) and the three-figure final row.
const P_LEFT = 250;
const P_MID = 500;
const P_RIGHT = 750;
// Row gap 225 and a 1360-tall stage (aspect ≈ 0.74) match the box a phone
// actually leaves between the logo strip and the footer, so the tree is
// drawn as large as possible there. Merge point at 1245.
const P_ROWS = [120, 345, 570, 795, 1020] as const;

type LayoutInput = Omit<ScienceLayout, "cycleOffset">;

/** Cycle 1's meeting point: halfway between the Human and AI slots. */
/**
 * Where Cycle 1 ends: Human and AI's branches merge into one point,
 * centred between them and one row-gap below — the mirror image of
 * Nature's split into Physics and Mathematics.
 */
export function meetingPoint(layout: LayoutInput): { x: number; y: number } {
  const h = layout.positions.human;
  const a = layout.positions.ai;
  const drop = layout.positions.physics.y - layout.positions.root.y;
  return { x: (h.x + a.x) / 2, y: (h.y + a.y) / 2 + drop };
}

const withCycleOffset = (layout: LayoutInput): ScienceLayout => {
  const m = meetingPoint(layout);
  const root = layout.positions.root;
  return { ...layout, cycleOffset: { x: m.x - root.x, y: m.y - root.y } };
};

const LAYOUT_INPUTS: Record<ScienceLayoutName, LayoutInput> = {
  landscape: {
    width: 1920,
    height: 1080,
    nodeScale: 1,
    labelFontScale: 1,
    labelPlacement: "side",
    positions: {
      root: { x: L_MID, y: L_ROWS[0], labelSide: "right" },
      physics: { x: L_LEFT, y: L_ROWS[1], labelSide: "left" },
      math: { x: L_RIGHT, y: L_ROWS[1], labelSide: "right" },
      chemistry: { x: L_LEFT, y: L_ROWS[2], labelSide: "left" },
      programming: { x: L_RIGHT, y: L_ROWS[2], labelSide: "right" },
      biology: { x: L_LEFT, y: L_ROWS[3], labelSide: "left" },
      data: { x: L_RIGHT, y: L_ROWS[3], labelSide: "right" },
      human: { x: L_LEFT, y: L_ROWS[4], labelSide: "left" },
      ai: { x: L_RIGHT, y: L_ROWS[4], labelSide: "right" },
      middle: { x: L_MID, y: L_ROWS[4], labelSide: "below" },
    },
  },
  portrait: {
    width: 1000,
    height: 1360,
    nodeScale: 1.2,
    labelFontScale: 1.55,
    labelPlacement: "below",
    positions: {
      root: { x: P_MID, y: P_ROWS[0] },
      physics: { x: P_LEFT, y: P_ROWS[1] },
      math: { x: P_RIGHT, y: P_ROWS[1] },
      chemistry: { x: P_LEFT, y: P_ROWS[2] },
      programming: { x: P_RIGHT, y: P_ROWS[2] },
      biology: { x: P_LEFT, y: P_ROWS[3] },
      data: { x: P_RIGHT, y: P_ROWS[3] },
      human: { x: P_LEFT, y: P_ROWS[4] },
      ai: { x: P_RIGHT, y: P_ROWS[4] },
      middle: { x: P_MID, y: P_ROWS[4] },
    },
  },
};

export const SCIENCE_LAYOUTS: Record<ScienceLayoutName, ScienceLayout> = {
  landscape: withCycleOffset(LAYOUT_INPUTS.landscape),
  portrait: withCycleOffset(LAYOUT_INPUTS.portrait),
};

/** Deep link into the Human Knowledge map, highlighting `path`. */
export function humanKnowledgeHref(path: string): string {
  return `/human-knowledge?focus=${encodeURIComponent(path)}`;
}

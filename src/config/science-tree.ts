// Science Tree — data for the Home page hero (`ScienceTreeHero`).
//
// Kept separate from the component so editors can rename a subject,
// retime a branch or repoint a link without touching animation code.
// `science-tree.test.ts` checks that every `focusPath` still exists in
// the Human Knowledge map, so a renamed map node fails CI, not the site.
//
// Timing: every `appear` / `start` is in seconds from the start of the
// one-pass animation. A child node should appear as its branch finishes.

export type ScienceNodeKey =
  | "nature"
  | "physics"
  | "math"
  | "chemistry"
  | "programming"
  | "biology"
  | "data"
  | "human"
  | "ai";

export type ScienceGlyph = "ai" | "human";

export interface ScienceNode {
  key: ScienceNodeKey;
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
}

const HK = "Nature/Human Knowledge";
const NAT = `${HK}/Natural Sciences`;
const CS = `${HK}/Formal Sciences/Computer Science`;

export const SCIENCE_NODES: readonly ScienceNode[] = [
  {
    key: "nature",
    name: "Nature",
    label: "NATURE",
    color: "#FFE3A8",
    size: 88,
    appear: 1.0,
    focusPath: "Nature",
  },
  {
    key: "physics",
    name: "Physics",
    label: "PHYSICS",
    color: "#B8D4FF",
    size: 68,
    appear: 3.3,
    focusPath: `${NAT}/Physics`,
  },
  {
    key: "math",
    name: "Mathematics",
    label: "MATHEMATICS",
    color: "#C9B8FF",
    size: 68,
    appear: 3.5,
    focusPath: `${HK}/Formal Sciences/Mathematics`,
  },
  {
    key: "chemistry",
    name: "Chemistry",
    label: "CHEMISTRY",
    color: "#FFD4B8",
    size: 64,
    appear: 5.3,
    focusPath: `${NAT}/Chemistry`,
  },
  {
    key: "programming",
    name: "Programming",
    label: "PROGRAMMING",
    color: "#B8E4F5",
    size: 64,
    appear: 5.5,
    focusPath: `${CS}/Software Engineering/Programming Languages`,
  },
  {
    key: "biology",
    name: "Biology",
    label: "BIOLOGY",
    color: "#B8E6D2",
    size: 64,
    appear: 7.3,
    focusPath: `${NAT}/Biology`,
  },
  {
    key: "data",
    name: "Data",
    label: "DATA",
    color: "#C2CCFF",
    size: 64,
    appear: 7.5,
    focusPath: `${HK}/Professions & Interdisciplinary/Data Science`,
  },
  {
    key: "human",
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
    name: "Artificial Intelligence",
    label: "",
    color: "#D9C8FF",
    size: 84,
    appear: 9.5,
    glyph: "ai",
    focusPath: `${CS}/Artificial Intelligence`,
  },
];

export interface ScienceLink {
  from: ScienceNodeKey;
  to: ScienceNodeKey;
  /** Seconds — when the line starts drawing. */
  start: number;
  /** Seconds — time to draw fully. */
  dur: number;
}

/** Parent → child branches of the tree. */
export const SCIENCE_BRANCHES: readonly ScienceLink[] = [
  { from: "nature", to: "physics", start: 2.0, dur: 1.4 },
  { from: "nature", to: "math", start: 2.2, dur: 1.4 },
  { from: "physics", to: "chemistry", start: 4.2, dur: 1.2 },
  { from: "math", to: "programming", start: 4.4, dur: 1.2 },
  { from: "chemistry", to: "biology", start: 6.2, dur: 1.2 },
  { from: "programming", to: "data", start: 6.4, dur: 1.2 },
  { from: "biology", to: "human", start: 8.2, dur: 1.2 },
  { from: "data", to: "ai", start: 8.4, dur: 1.2 },
];

/** A dotted cross-link: one colour per link, so each reads on its own. */
export interface ScienceCrossLink extends ScienceLink {
  color: string;
}

/**
 * Dotted "influence" threads, drawn after the tree has grown: every
 * pairing of a natural-science node (left) with a formal / computing node
 * (right). Human ↔ AI is left out because it is the finale (SCIENCE_BRIDGE).
 */
export const SCIENCE_CROSS_LINKS: readonly ScienceCrossLink[] = [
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
];

/** The finale: Human and AI reach toward each other and meet. */
export const SCIENCE_BRIDGE = {
  a: "human",
  b: "ai",
  start: 11.9,
  dur: 1.1,
} as const satisfies {
  a: ScienceNodeKey;
  b: ScienceNodeKey;
  start: number;
  dur: number;
};

/** Seconds — one pass, then the final frame holds. */
export const SCIENCE_TREE_DURATION = 15;

// ── Layouts ────────────────────────────────────────────────────────────────
// "landscape" is the desktop stage; "portrait" is used when the hero is
// taller than it is wide (phones, upright tablets) so labels stay legible.

export type ScienceLayoutName = "landscape" | "portrait";

export interface ScienceLayout {
  width: number;
  height: number;
  /** Multiplies every node's `size`. */
  nodeScale: number;
  /** Multiplies label font sizes. */
  labelFontScale: number;
  /** "side": labels beside nodes; "below": labels centred under nodes. */
  labelPlacement: "side" | "below";
  positions: Record<
    ScienceNodeKey,
    { x: number; y: number; labelSide?: "left" | "right" }
  >;
}

const L_LEFT = 740;
const L_MID = 960;
const L_RIGHT = 1180;
const L_ROWS = [170, 350, 530, 710, 890] as const;

const P_LEFT = 290;
const P_MID = 500;
const P_RIGHT = 710;
const P_ROWS = [190, 520, 850, 1180, 1510] as const;

export const SCIENCE_LAYOUTS: Record<ScienceLayoutName, ScienceLayout> = {
  landscape: {
    width: 1920,
    height: 1080,
    nodeScale: 1,
    labelFontScale: 1,
    labelPlacement: "side",
    positions: {
      nature: { x: L_MID, y: L_ROWS[0], labelSide: "right" },
      physics: { x: L_LEFT, y: L_ROWS[1], labelSide: "left" },
      math: { x: L_RIGHT, y: L_ROWS[1], labelSide: "right" },
      chemistry: { x: L_LEFT, y: L_ROWS[2], labelSide: "left" },
      programming: { x: L_RIGHT, y: L_ROWS[2], labelSide: "right" },
      biology: { x: L_LEFT, y: L_ROWS[3], labelSide: "left" },
      data: { x: L_RIGHT, y: L_ROWS[3], labelSide: "right" },
      human: { x: L_LEFT, y: L_ROWS[4], labelSide: "left" },
      ai: { x: L_RIGHT, y: L_ROWS[4], labelSide: "right" },
    },
  },
  portrait: {
    width: 1000,
    height: 1720,
    nodeScale: 1.2,
    labelFontScale: 1.55,
    labelPlacement: "below",
    positions: {
      nature: { x: P_MID, y: P_ROWS[0] },
      physics: { x: P_LEFT, y: P_ROWS[1] },
      math: { x: P_RIGHT, y: P_ROWS[1] },
      chemistry: { x: P_LEFT, y: P_ROWS[2] },
      programming: { x: P_RIGHT, y: P_ROWS[2] },
      biology: { x: P_LEFT, y: P_ROWS[3] },
      data: { x: P_RIGHT, y: P_ROWS[3] },
      human: { x: P_LEFT, y: P_ROWS[4] },
      ai: { x: P_RIGHT, y: P_ROWS[4] },
    },
  },
};

/** Deep link into the Human Knowledge map, highlighting `path`. */
export function humanKnowledgeHref(path: string): string {
  return `/human-knowledge?focus=${encodeURIComponent(path)}`;
}

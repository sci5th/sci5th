// Guards the Home page Science Tree against drift: every node must
// deep-link to a node that really exists in the Human Knowledge map,
// and the two-cycle timeline / layouts must stay internally consistent.

import { describe, it, expect } from "vitest";
import { DATA, type KnowledgeNode } from "@/config/human-knowledge-tree";
import {
  CYCLE2_START,
  SCIENCE_BRANCHES,
  SCIENCE_BRIDGES,
  SCIENCE_CAMERA,
  SCIENCE_CROSS_LINKS,
  SCIENCE_LAYOUTS,
  SCIENCE_NODES,
  SCIENCE_TREE_DURATION,
  humanKnowledgeHref,
  meetingPoint,
  toCycle2Time,
} from "./science-tree";

function allPaths(node: KnowledgeNode, parent = ""): string[] {
  const path = parent ? `${parent}/${node.name}` : node.name;
  return [path, ...(node.c ?? []).flatMap((c) => allPaths(c, path))];
}

const byKey = new Map(SCIENCE_NODES.map((n) => [n.key, n]));
const ROOTS = new Set(["nature"]);
const SPAWNED = new Set(
  SCIENCE_BRIDGES.flatMap((b) => (b.spawns ? [b.spawns] : []))
);

describe("science tree config", () => {
  it("links every node to an existing Human Knowledge map path", () => {
    const paths = new Set(allPaths(DATA));
    for (const n of SCIENCE_NODES) {
      expect(paths.has(n.focusPath), n.focusPath).toBe(true);
    }
  });

  it("uses unique node keys", () => {
    expect(byKey.size).toBe(SCIENCE_NODES.length);
  });

  it("only links known nodes", () => {
    for (const l of [...SCIENCE_BRANCHES, ...SCIENCE_CROSS_LINKS]) {
      expect(byKey.has(l.from), l.from).toBe(true);
      expect(byKey.has(l.to), l.to).toBe(true);
    }
    for (const b of SCIENCE_BRIDGES) {
      expect(byKey.has(b.a)).toBe(true);
      expect(byKey.has(b.b)).toBe(true);
      if (b.spawns) expect(byKey.has(b.spawns)).toBe(true);
    }
  });

  it("keeps every line inside one cycle", () => {
    for (const l of [...SCIENCE_BRANCHES, ...SCIENCE_CROSS_LINKS]) {
      expect(byKey.get(l.from)!.cycle).toBe(byKey.get(l.to)!.cycle);
    }
  });

  it("gives each node exactly one origin: a branch or a bridge", () => {
    for (const n of SCIENCE_NODES) {
      const parents = SCIENCE_BRANCHES.filter((b) => b.to === n.key).length;
      const other = (ROOTS.has(n.key) ? 1 : 0) + (SPAWNED.has(n.key) ? 1 : 0);
      expect(parents + other, n.key).toBe(1);
    }
  });

  it("blooms each child as its branch finishes", () => {
    for (const b of SCIENCE_BRANCHES) {
      const child = byKey.get(b.to)!;
      expect(Math.abs(child.appear - (b.start + b.dur))).toBeLessThanOrEqual(
        0.25
      );
    }
  });

  it("starts Cycle 2 where and when Human and AI meet", () => {
    const first = SCIENCE_BRIDGES[0];
    expect(first.cycle).toBe(1);
    expect(first.spawns).toBe("origin2");
    const origin = byKey.get("origin2")!;
    expect(origin.hidden).toBe(true);
    expect(origin.label).toBe("");
    expect(origin.appear).toBeCloseTo(CYCLE2_START);
    expect(CYCLE2_START).toBeGreaterThanOrEqual(first.start + first.dur);
    expect(toCycle2Time(1.0)).toBeCloseTo(CYCLE2_START);
    for (const n of SCIENCE_NODES.filter((n) => n.cycle === 2)) {
      expect(n.appear, n.key).toBeGreaterThanOrEqual(CYCLE2_START - 0.001);
    }
    expect(SCIENCE_CAMERA.start).toBeGreaterThanOrEqual(
      first.start + first.dur
    );
  });

  it("places Cycle 2's root exactly on Cycle 1's end point (below Human and AI)", () => {
    for (const layout of Object.values(SCIENCE_LAYOUTS)) {
      const m = meetingPoint(layout);
      const root = layout.positions.root;
      expect(root.x + layout.cycleOffset.x).toBeCloseTo(m.x);
      expect(root.y + layout.cycleOffset.y).toBeCloseTo(m.y);
      expect(layout.cycleOffset.y).toBeGreaterThan(0); // Cycle 2 is below
      expect(layout.cycleOffset.x).toBeCloseTo(0);
      // Mirrors the opening split: one row-gap below Human / AI.
      const gap = layout.positions.physics.y - layout.positions.root.y;
      expect(m.y - layout.positions.human.y).toBeCloseTo(gap);
    }
  });

  it("ends Cycle 1 with a fork that merges into Cycle 2's root", () => {
    expect(SCIENCE_BRIDGES[0].shape).toBe("fork");
    expect(SCIENCE_BRIDGES[0].spawns).toBe("origin2");
  });

  it("ends with Human — Android — Super AI, then merges them like Cycle 1", () => {
    const line = SCIENCE_BRIDGES.find((b) => b.spawns === "android")!;
    expect([line.a, line.spawns, line.b]).toEqual([
      "human2",
      "android",
      "superai",
    ]);
    expect(byKey.get("android")!.glyph).toBe("android");
    expect(byKey.get("superai")!.glyph).toBe("superai");
    const last = SCIENCE_BRIDGES[SCIENCE_BRIDGES.length - 1];
    expect(last.cycle).toBe(2);
    expect(last.shape).toBe("fork");
    expect([last.a, ...(last.also ?? []), last.b].sort()).toEqual(
      ["android", "human2", "superai"].sort()
    );
    // The Android exists before its stem starts merging.
    expect(last.start).toBeGreaterThan(byKey.get("android")!.appear);
  });

  it("links Human and AI with a dotted thread in Cycle 1 only", () => {
    const has = (a: string, b: string) =>
      SCIENCE_CROSS_LINKS.some((l) => l.from === a && l.to === b);
    expect(has("human", "ai")).toBe(true);
    expect(has("human2", "superai")).toBe(false);
  });

  it("links the Android to every 'New …' subject, after it is born", () => {
    const android = byKey.get("android")!;
    const targets = SCIENCE_CROSS_LINKS.filter((l) => l.from === "android");
    expect(targets.map((l) => l.to).sort()).toEqual([
      "biology2",
      "chemistry2",
      "data2",
      "math2",
      "physics2",
      "programming2",
    ]);
    for (const l of targets) expect(l.start).toBeGreaterThan(android.appear);
    expect(new Set(targets.map((l) => l.color)).size).toBe(targets.length);
  });

  it("names Cycle 2 subjects 'New …'", () => {
    for (const k of [
      "physics2",
      "math2",
      "chemistry2",
      "programming2",
      "biology2",
      "data2",
    ]) {
      expect(byKey.get(k)!.name.startsWith("New "), k).toBe(true);
    }
  });

  it("finishes every line before the animation ends", () => {
    for (const l of [
      ...SCIENCE_BRANCHES,
      ...SCIENCE_CROSS_LINKS,
      ...SCIENCE_BRIDGES,
    ]) {
      expect(l.start + l.dur).toBeLessThan(SCIENCE_TREE_DURATION);
    }
  });

  it("places every slot inside the panel in both layouts", () => {
    for (const layout of Object.values(SCIENCE_LAYOUTS)) {
      for (const n of SCIENCE_NODES) {
        const p = layout.positions[n.slot];
        expect(p.x).toBeGreaterThan(0);
        expect(p.x).toBeLessThan(layout.width);
        expect(p.y).toBeGreaterThan(0);
        expect(p.y).toBeLessThan(layout.height);
      }
    }
  });

  it("encodes the focus path in the link", () => {
    expect(humanKnowledgeHref("A & B/C")).toBe(
      "/human-knowledge?focus=A%20%26%20B%2FC"
    );
  });
});

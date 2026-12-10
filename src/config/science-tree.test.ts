// Guards the Home page Science Tree against drift: every node must
// deep-link to a node that really exists in the Human Knowledge map,
// and the timeline / layouts must stay internally consistent.

import { describe, it, expect } from "vitest";
import { DATA, type KnowledgeNode } from "@/config/human-knowledge-tree";
import {
  SCIENCE_BRANCHES,
  SCIENCE_BRIDGE,
  SCIENCE_CROSS_LINKS,
  SCIENCE_LAYOUTS,
  SCIENCE_NODES,
  SCIENCE_TREE_DURATION,
  humanKnowledgeHref,
} from "./science-tree";

function allPaths(node: KnowledgeNode, parent = ""): string[] {
  const path = parent ? `${parent}/${node.name}` : node.name;
  return [path, ...(node.c ?? []).flatMap((c) => allPaths(c, path))];
}

const keys = new Set(SCIENCE_NODES.map((n) => n.key));

describe("science tree config", () => {
  it("links every node to an existing Human Knowledge map path", () => {
    const paths = new Set(allPaths(DATA));
    for (const n of SCIENCE_NODES) {
      expect(paths.has(n.focusPath), n.focusPath).toBe(true);
    }
  });

  it("uses unique node keys", () => {
    expect(keys.size).toBe(SCIENCE_NODES.length);
  });

  it("only links known nodes", () => {
    for (const l of [...SCIENCE_BRANCHES, ...SCIENCE_CROSS_LINKS]) {
      expect(keys.has(l.from)).toBe(true);
      expect(keys.has(l.to)).toBe(true);
    }
    expect(keys.has(SCIENCE_BRIDGE.a)).toBe(true);
    expect(keys.has(SCIENCE_BRIDGE.b)).toBe(true);
  });

  it("gives every node except the root exactly one parent branch", () => {
    for (const n of SCIENCE_NODES) {
      const parents = SCIENCE_BRANCHES.filter((b) => b.to === n.key);
      expect(parents.length, n.key).toBe(n.key === "nature" ? 0 : 1);
    }
  });

  it("blooms each child as its branch finishes", () => {
    for (const b of SCIENCE_BRANCHES) {
      const child = SCIENCE_NODES.find((n) => n.key === b.to)!;
      expect(Math.abs(child.appear - (b.start + b.dur))).toBeLessThanOrEqual(
        0.2
      );
    }
  });

  it("finishes every line before the animation ends", () => {
    for (const l of [
      ...SCIENCE_BRANCHES,
      ...SCIENCE_CROSS_LINKS,
      SCIENCE_BRIDGE,
    ]) {
      expect(l.start + l.dur).toBeLessThan(SCIENCE_TREE_DURATION);
    }
  });

  it("places every node inside both layouts", () => {
    for (const layout of Object.values(SCIENCE_LAYOUTS)) {
      for (const n of SCIENCE_NODES) {
        const p = layout.positions[n.key];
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

// Guards the tree's root shape ("Nature" above "Human Knowledge") and the
// upgrade path for deep links written before Nature became the root.

import { describe, it, expect } from "vitest";
import { CS_ALGORITHMS } from "./cs-algorithms";
import {
  DATA,
  DEFAULT_OPEN_PATHS,
  iconFor,
  normalizeSystemPath,
  type KnowledgeNode,
} from "./human-knowledge-tree";

function allPaths(node: KnowledgeNode, parent = ""): string[] {
  const path = parent ? `${parent}/${node.name}` : node.name;
  return [path, ...(node.c ?? []).flatMap((c) => allPaths(c, path))];
}

function allNodes(node: KnowledgeNode): KnowledgeNode[] {
  return [node, ...(node.c ?? []).flatMap(allNodes)];
}

describe("human knowledge tree topics", () => {
  const nodes = allNodes(DATA);

  it("explains every topic in one or two short lines", () => {
    for (const { name, d } of nodes) {
      expect(d, name).toMatch(/[.?]”?"?$/);
      expect(d!.length, name).toBeLessThanOrEqual(130);
    }
  });

  it("never uses the same explanation twice", () => {
    expect(new Set(nodes.map((n) => n.d)).size).toBe(nodes.length);
  });

  it("has no two topics with the same path", () => {
    const paths = allPaths(DATA);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("gives every domain and field an icon and topics inside", () => {
    for (const domain of DATA.c![0].c!) {
      for (const node of [domain, ...domain.c!]) {
        expect(iconFor(node.name), node.name).not.toBeNull();
        expect(node.c?.length ?? 0, node.name).toBeGreaterThan(0);
      }
    }
  });

  it("links only to demos that exist", () => {
    const demos = CS_ALGORITHMS.map(({ slug }) => `/algorithms#${slug}`);
    const links = nodes.flatMap(({ demo }) => demo ?? []);
    expect(links.sort()).toEqual(demos.sort());
  });
});

describe("human knowledge tree root", () => {
  it("puts Nature above Human Knowledge", () => {
    expect(DATA.name).toBe("Nature");
    expect(DATA.c?.map((c) => c.name)).toEqual(["Human Knowledge"]);
  });

  it("opens only real paths by default", () => {
    const paths = new Set(allPaths(DATA));
    for (const p of DEFAULT_OPEN_PATHS) expect(paths.has(p), p).toBe(true);
  });

  it("upgrades pre-Nature paths and leaves current ones alone", () => {
    expect(normalizeSystemPath("Human Knowledge")).toBe(
      "Nature/Human Knowledge"
    );
    expect(normalizeSystemPath("Human Knowledge/Natural Sciences")).toBe(
      "Nature/Human Knowledge/Natural Sciences"
    );
    expect(normalizeSystemPath("Nature/Human Knowledge")).toBe(
      "Nature/Human Knowledge"
    );
    expect(normalizeSystemPath("Nature")).toBe("Nature");
    expect(normalizeSystemPath("Human Knowledgeable")).toBe(
      "Human Knowledgeable"
    );
  });

  it("resolves every upgraded old path to a real row", () => {
    const paths = allPaths(DATA);
    const set = new Set(paths);
    for (const p of paths.filter((p) => p !== "Nature")) {
      const old = p.slice("Nature/".length);
      expect(set.has(normalizeSystemPath(old)), old).toBe(true);
    }
  });
});

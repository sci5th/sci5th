// Guards the tree's root shape ("Nature" above "Human Knowledge") and the
// upgrade path for deep links written before Nature became the root.

import { describe, it, expect } from "vitest";
import {
  DATA,
  DEFAULT_OPEN_PATHS,
  normalizeSystemPath,
  type KnowledgeNode,
} from "./human-knowledge-tree";

function allPaths(node: KnowledgeNode, parent = ""): string[] {
  const path = parent ? `${parent}/${node.name}` : node.name;
  return [path, ...(node.c ?? []).flatMap((c) => allPaths(c, path))];
}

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

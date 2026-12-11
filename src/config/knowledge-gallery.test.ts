// Every Knowledge Gallery entry must point at a real row of the System of
// Human Knowledge tree, or its "See in System" link lands nowhere.

import { describe, it, expect } from "vitest";
import { DATA, type KnowledgeNode } from "./human-knowledge-tree";
import { KNOWLEDGE_GALLERY_BY_SYSTEM_PATH } from "./knowledge-gallery";

function allPaths(node: KnowledgeNode, parent = ""): string[] {
  const path = parent ? `${parent}/${node.name}` : node.name;
  return [path, ...(node.c ?? []).flatMap((c) => allPaths(c, path))];
}

describe("knowledge gallery system paths", () => {
  it("all resolve to rows in the tree", () => {
    const paths = new Set(allPaths(DATA));
    const missing = Object.keys(KNOWLEDGE_GALLERY_BY_SYSTEM_PATH).filter(
      (p) => !paths.has(p)
    );
    expect(missing).toEqual([]);
  });
});

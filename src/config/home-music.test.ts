import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HOME_MUSIC, HOME_MUSIC_MARKS } from "./home-music";
import { SCIENCE_NODES, SCIENCE_TREE_DURATION } from "./science-tree";

describe("home music", () => {
  it("has its audio file", () => {
    expect(existsSync(join(process.cwd(), "public", HOME_MUSIC.src))).toBe(
      true
    );
  });

  it("plays longer than the tree grows", () => {
    expect(HOME_MUSIC.seconds).toBeGreaterThan(SCIENCE_TREE_DURATION);
  });

  it("marks each picture event at its moment", () => {
    const appear = new Map(SCIENCE_NODES.map((n) => [n.key, n.appear]));
    for (const [key, second] of HOME_MUSIC_MARKS) {
      expect(appear.has(key), key).toBe(true);
      expect(Math.abs(appear.get(key)! - second), key).toBeLessThan(0.3);
    }
  });
});

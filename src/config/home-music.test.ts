import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HOME_MUSIC, HOME_MUSIC_SYNC, animationTimeAt } from "./home-music";
import { SCIENCE_TREE_DURATION } from "./science-tree";

describe("home music", () => {
  it("has its audio file", () => {
    expect(existsSync(join(process.cwd(), "public", HOME_MUSIC.src))).toBe(
      true
    );
  });

  it("hits every sync point and ends on the last frame", () => {
    for (const [music, tree] of HOME_MUSIC_SYNC) {
      expect(animationTimeAt(music)).toBeCloseTo(tree, 6);
    }
    expect(animationTimeAt(0)).toBe(0);
    expect(animationTimeAt(1000)).toBe(SCIENCE_TREE_DURATION);
  });

  it("never runs backwards and never jumps", () => {
    let prev = 0;
    for (let s = 0; s <= 105; s += 0.05) {
      const now = animationTimeAt(s);
      expect(now).toBeGreaterThanOrEqual(prev - 1e-9);
      expect(now - prev).toBeLessThan(0.05);
      prev = now;
    }
  });
});

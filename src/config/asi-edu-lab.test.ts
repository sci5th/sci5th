import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ASI_EDU_LAB } from "./asi-edu-lab";
import { formatDate } from "./asi-time";

describe("asiedulab topics", () => {
  it("lists entries newest first with valid dates", () => {
    const dates = ASI_EDU_LAB.map((e) => e.date);
    dates.forEach((d) => expect(() => formatDate(d)).not.toThrow());
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("gives every entry text and files that exist", () => {
    for (const entry of ASI_EDU_LAB) {
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.summary.length).toBeGreaterThan(0);
      expect(entry.slides.length).toBeGreaterThan(0);
      const files = entry.slides.map((s) => s.src);
      if (entry.video) files.push(entry.video.src, entry.video.poster);
      for (const file of files) {
        expect(existsSync(join(process.cwd(), "public", file)), file).toBe(
          true
        );
      }
    }
  });
});

import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CS_ALGORITHMS } from "./cs-algorithms";

const BUILD_FILES = [
  "WebGL_build.loader.js",
  "WebGL_build.data.unityweb",
  "WebGL_build.framework.js.unityweb",
  "WebGL_build.wasm.unityweb",
];

describe("cs algorithms", () => {
  it("gives every algorithm text and files that exist", () => {
    for (const { title, summary, demo, thumbnail, unity } of CS_ALGORITHMS) {
      for (const text of [title, summary, demo, unity.name]) {
        expect(text.length).toBeGreaterThan(0);
      }
      const files = [
        thumbnail,
        ...BUILD_FILES.map((f) => `${unity.path}/${f}`),
      ];
      for (const file of files) {
        expect(existsSync(join(process.cwd(), "public", file)), file).toBe(
          true
        );
      }
    }
  });

  it("credits the course behind every demo", () => {
    for (const { credit } of CS_ALGORITHMS) {
      expect(credit.author.length).toBeGreaterThan(0);
      expect(credit.course.length).toBeGreaterThan(0);
      expect(credit.url).toMatch(/^https:\/\//);
    }
  });
});

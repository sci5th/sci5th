import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ASI_CHRONOLOGY } from "./asi-chronology";
import { formatClockDate } from "./asi-time";

describe("asitime chronology", () => {
  it("lists entries newest first with valid dates", () => {
    const dates = ASI_CHRONOLOGY.map((e) => e.date);
    dates.forEach((d) => expect(() => formatClockDate(d)).not.toThrow());
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it("gives every entry text, slides that exist, and sources", () => {
    for (const entry of ASI_CHRONOLOGY) {
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.summary.length).toBeGreaterThan(0);
      expect(entry.slides.length).toBeGreaterThan(0);
      expect(entry.sources.length).toBeGreaterThan(0);
      for (const slide of entry.slides) {
        expect(slide.alt.length).toBeGreaterThan(0);
        expect(existsSync(join(process.cwd(), "public", slide.src))).toBe(true);
      }
      if (entry.video) {
        for (const file of [entry.video.src, entry.video.poster]) {
          expect(existsSync(join(process.cwd(), "public", file))).toBe(true);
        }
        expect(entry.video.label.length).toBeGreaterThan(0);
      }
      for (const source of entry.sources) {
        if (source.url) expect(source.url.startsWith("https://")).toBe(true);
      }
    }
  });

  it("names no companies or outlets (owner's rule)", () => {
    const names =
      /\b(OpenAI|Google|DeepMind|Gemini|Anthropic|Claude|Etched|Microsoft|Meta|Nvidia|Apple|Amazon|xAI|CNBC|Verge|Reuters|Business Insider|Business Upturn|Daily AI Brief)\b/i;
    for (const entry of ASI_CHRONOLOGY) {
      const text = [
        entry.title,
        ...entry.summary,
        ...entry.slides.map((s) => s.alt),
        entry.video?.label ?? "",
        ...entry.sources.map((s) => s.label),
      ].join(" ");
      expect(text, entry.date).not.toMatch(names);
    }
  });
});

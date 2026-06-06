import { describe, expect, test } from "bun:test";
import { pitchSlides } from "./slides";
import { researchSources } from "./sources";

describe("pitch slide data", () => {
  test("has stable unique ids", () => {
    const ids = pitchSlides.map((slide) => slide.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test("keeps source references valid", () => {
    const validSourceIds = new Set(Object.keys(researchSources));

    for (const slide of pitchSlides) {
      for (const sourceId of slide.sourceIds) {
        expect(validSourceIds.has(sourceId)).toBe(true);
      }

      for (const fact of slide.facts) {
        for (const sourceId of fact.sourceIds) {
          expect(validSourceIds.has(sourceId)).toBe(true);
        }
      }
    }
  });

  test("keeps the hackathon demo concise", () => {
    const seconds = pitchSlides.reduce(
      (sum, slide) => sum + slide.durationSeconds,
      0,
    );

    expect(pitchSlides.length).toBeGreaterThanOrEqual(3);
    expect(pitchSlides.length).toBeLessThanOrEqual(5);
    expect(seconds).toBeLessThanOrEqual(70);
  });
});

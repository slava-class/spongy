import { describe, expect, test } from "bun:test";
import { pitchSlides } from "../data/slides";
import {
  findSlideIndexAtFrame,
  getSlideTimings,
  getTotalFrames,
  secondsToFrames,
} from "./timeline";

describe("deck timeline", () => {
  test("turns seconds into deterministic frame counts", () => {
    expect(secondsToFrames(1)).toBe(30);
    expect(secondsToFrames(1.5)).toBe(45);
  });

  test("creates contiguous slide ranges", () => {
    const timings = getSlideTimings(pitchSlides);

    expect(timings).toHaveLength(pitchSlides.length);
    expect(timings[0]?.startFrame).toBe(0);

    for (let index = 1; index < timings.length; index += 1) {
      expect(timings[index]?.startFrame).toBe(timings[index - 1]?.endFrame);
    }
  });

  test("finds the active slide from a global frame", () => {
    const timings = getSlideTimings(pitchSlides);
    const secondSlide = timings[1];

    if (!secondSlide) {
      throw new Error("Expected a second slide in the demo deck.");
    }

    expect(findSlideIndexAtFrame(timings, secondSlide.startFrame)).toBe(1);
    expect(findSlideIndexAtFrame(timings, getTotalFrames(pitchSlides) + 1)).toBe(
      pitchSlides.length - 1,
    );
  });
});

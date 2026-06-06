import { DECK_FPS } from "./constants";

export type TimedSlide = {
  readonly durationSeconds: number;
};

export type SlideTiming<TSlide extends TimedSlide = TimedSlide> = {
  readonly index: number;
  readonly slide: TSlide;
  readonly startFrame: number;
  readonly durationFrames: number;
  readonly endFrame: number;
};

export const secondsToFrames = (seconds: number): number =>
  Math.round(seconds * DECK_FPS);

export const getSlideTimings = <TSlide extends TimedSlide>(
  slides: readonly TSlide[],
): readonly SlideTiming<TSlide>[] => {
  let cursor = 0;

  return slides.map((slide, index) => {
    const durationFrames = secondsToFrames(slide.durationSeconds);
    const timing = {
      index,
      slide,
      startFrame: cursor,
      durationFrames,
      endFrame: cursor + durationFrames,
    } satisfies SlideTiming<TSlide>;

    cursor += durationFrames;
    return timing;
  });
};

export const getTotalFrames = (slides: readonly TimedSlide[]): number => {
  const timings = getSlideTimings(slides);
  const lastTiming = timings.at(-1);

  if (!lastTiming) {
    throw new Error("Cannot build a deck with no slides.");
  }

  return lastTiming.endFrame;
};

export const findSlideIndexAtFrame = (
  timings: readonly SlideTiming[],
  frame: number,
): number => {
  const matchingTiming = timings.find(
    (timing) => frame >= timing.startFrame && frame < timing.endFrame,
  );

  if (matchingTiming) {
    return matchingTiming.index;
  }

  const lastTiming = timings.at(-1);
  if (!lastTiming) {
    return 0;
  }

  return frame >= lastTiming.endFrame ? lastTiming.index : 0;
};

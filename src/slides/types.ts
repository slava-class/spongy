import type { PitchSlide } from "../data/slides";

export type SlideSceneProps = {
  readonly slide: PitchSlide;
  readonly durationFrames: number;
  readonly index: number;
};

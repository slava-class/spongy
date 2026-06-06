import { AbsoluteFill, Sequence } from "remotion";
import type { ReactElement } from "react";
import type { PitchSlide, SlideKind } from "../data/slides";
import { CropChoiceSlide } from "../slides/CropChoiceSlide";
import { HeroSlide } from "../slides/HeroSlide";
import { ContainerSystemSlide } from "../slides/ContainerSystemSlide";
import { HarvestLoopSlide } from "../slides/HarvestLoopSlide";
import { PermacultureStructuresSlide } from "../slides/PermacultureStructuresSlide";
import type { SlideSceneProps } from "../slides/types";
import { getSlideTimings } from "./timeline";

export type DeckProps = {
  readonly slides: readonly PitchSlide[];
};

type SlideRenderer = (props: SlideSceneProps) => ReactElement;

const slideRenderers = {
  hero: HeroSlide,
  "crop-choice": CropChoiceSlide,
  "permaculture-structures": PermacultureStructuresSlide,
  "container-system": ContainerSystemSlide,
  "harvest-loop": HarvestLoopSlide,
} satisfies Record<SlideKind, SlideRenderer>;

export const Deck = ({ slides }: DeckProps) => {
  const timings = getSlideTimings(slides);

  return (
    <AbsoluteFill>
      {timings.map((timing) => {
        const SlideComponent = slideRenderers[timing.slide.kind];

        return (
          <Sequence
            key={timing.slide.id}
            from={timing.startFrame}
            durationInFrames={timing.durationFrames}
          >
            <SlideComponent
              slide={timing.slide}
              durationFrames={timing.durationFrames}
              index={timing.index}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

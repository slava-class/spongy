import { Composition } from "remotion";
import {
  DECK_FPS,
  DECK_HEIGHT,
  DECK_ID,
  DECK_WIDTH,
} from "./deck/constants";
import { Deck } from "./deck/Deck";
import { getTotalFrames } from "./deck/timeline";
import { pitchSlides } from "./data/slides";
import { SolarSpongeDeck } from "./solar-sponge/SolarSpongeDeck";
import { solarSpongeSlides } from "./solar-sponge/solar-slides";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id={DECK_ID}
        component={Deck}
        durationInFrames={getTotalFrames(pitchSlides)}
        fps={DECK_FPS}
        width={DECK_WIDTH}
        height={DECK_HEIGHT}
        defaultProps={{
          slides: pitchSlides,
        }}
      />
      <Composition
        id="SolarSpongeDeck"
        component={SolarSpongeDeck}
        durationInFrames={getTotalFrames(solarSpongeSlides)}
        fps={DECK_FPS}
        width={DECK_WIDTH}
        height={DECK_HEIGHT}
        defaultProps={{
          slides: solarSpongeSlides,
        }}
      />
    </>
  );
};

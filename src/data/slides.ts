import type { ResearchSourceId } from "./sources";

export type SlideKind =
  | "hero"
  | "crop-choice"
  | "permaculture-structures"
  | "container-system"
  | "harvest-loop";

export type SlideFact = {
  readonly value: string;
  readonly label: string;
  readonly sourceIds: readonly ResearchSourceId[];
};

export type PitchSlide = {
  readonly id: string;
  readonly kind: SlideKind;
  readonly title: string;
  readonly kicker: string;
  readonly body: string;
  readonly durationSeconds: number;
  readonly facts: readonly SlideFact[];
  readonly notes: readonly string[];
  readonly sourceIds: readonly ResearchSourceId[];
};

export const pitchSlides: readonly PitchSlide[] = [
  {
    id: "balcony-starter-crop",
    kind: "hero",
    title: "One balcony, two onion timelines",
    kicker: "Fast greens now, proper brown bulbs later",
    body:
      "Apartment onion growing is not one crop. Green onions give quick visible harvests; brown bulb onions are a longer, day-length-sensitive project.",
    durationSeconds: 11,
    facts: [
      {
        value: "6-8h",
        label: "direct sun is the container-garden target",
        sourceIds: ["unhExtension", "usdaContainer"],
      },
      {
        value: "2 tracks",
        label: "greens for speed, brown bulbs for storage",
        sourceIds: ["osuExtension", "onionsAustralia"],
      },
    ],
    notes: [
      "Lead with the honest claim: this is a tiny food system, not balcony self-sufficiency.",
      "The useful design move is splitting onion growing into quick greens and long bulbs.",
    ],
    sourceIds: ["unhExtension", "usdaContainer", "onionsAustralia"],
  },
  {
    id: "brown-onion-mode",
    kind: "crop-choice",
    title: "Brown onions are the serious mode",
    kicker: "The catch is day length, not ambition",
    body:
      "Proper brown onions can grow in containers, but bulb size depends on variety choice, spacing, water, sun, and the day-length trigger.",
    durationSeconds: 12,
    facts: [
      {
        value: "13-14h",
        label: "intermediate-day bulb trigger",
        sourceIds: ["onionsAustralia", "udExtension"],
      },
      {
        value: "3-4in",
        label: "typical in-row spacing for bulbs",
        sourceIds: ["usuExtension"],
      },
    ],
    notes: [
      "Brown onions belong in the demo, but they need a different promise than spring onions.",
      "For Australia, day-length class and local planting window are the first constraints to check.",
    ],
    sourceIds: ["onionsAustralia", "udExtension", "usuExtension"],
  },
  {
    id: "permaculture-structures",
    kind: "permaculture-structures",
    title: "Permaculture gets interesting when the structure is tiny",
    kicker: "Niche design beats generic pots",
    body:
      "A balcony can stack functions: a wicking trough for bulb onions, a rail guild for greens and chives, a pollinator spill edge, and a worm-casting nutrient loop.",
    durationSeconds: 13,
    facts: [
      {
        value: "wicking",
        label: "bottom-up capillary watering for limited-space containers",
        sourceIds: ["kentuckyWicking", "umdSelfWatering"],
      },
      {
        value: "layers",
        label: "spiky, mounding, and trailing container niches",
        sourceIds: ["osuContainer"],
      },
    ],
    notes: [
      "This is the novelty slide: make balcony infrastructure feel designed.",
      "Show permaculture as stacked functions: water, nutrients, habitat, and harvest.",
    ],
    sourceIds: [
      "kentuckyWicking",
      "umdSelfWatering",
      "osuContainer",
      "usdaContainer",
    ],
  },
  {
    id: "container-recipe",
    kind: "container-system",
    title: "Build different containers for different onions",
    kicker: "Shallow greens, wider bulb beds",
    body:
      "Greens can run densely in a rail trough. Brown onions need a wider, brighter bed so each plant can build leaves before it starts bulbing.",
    durationSeconds: 13,
    facts: [
      {
        value: "200mm",
        label: "minimum pot width and depth for spring onions",
        sourceIds: ["yatesAustralia"],
      },
      {
        value: "moist",
        label: "onion bulb size responds strongly to water",
        sourceIds: ["umdExtension", "usuExtension"],
      },
    ],
    notes: [
      "Make the contrast visible: the spring-onion trough is dense; the brown-onion bed is spaced.",
      "Avoid implying that a tiny herb pot is enough for mature bulbs.",
    ],
    sourceIds: ["yatesAustralia", "usuExtension", "umdExtension", "unhExtension"],
  },
  {
    id: "harvest-loop",
    kind: "harvest-loop",
    title: "The harvest plan has two clocks",
    kicker: "Snip weekly; cure seasonally; render either way",
    body:
      "Green onions provide the repeat loop while brown onions run as the slower seasonal crop. The same typed deck can present live or export to MP4.",
    durationSeconds: 14,
    facts: [
      {
        value: "6in",
        label: "green onions can be harvested around this height",
        sourceIds: ["umdExtension", "osuExtension"],
      },
      {
        value: "100d+",
        label: "bulb onions take much longer than greens",
        sourceIds: ["usuExtension"],
      },
    ],
    notes: [
      "Close by showing both the agricultural loops and the Remotion loop.",
      "The point is not just onions; it is data-driven dynamic presentation infrastructure.",
    ],
    sourceIds: ["osuExtension", "umdExtension", "usuExtension", "bunningsAustralia"],
  },
] as const;

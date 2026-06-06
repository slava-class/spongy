import { describe, expect, test } from "bun:test";
import { solarSpongeSlides } from "./solar-slides";

const forbiddenClaims = [
  "every household qualifies",
  "cash account",
  "investment account",
  "guaranteed returns",
  "five smart plugs",
  "universal battery control",
  "we create demand",
];

describe("solar sponge pitch data", () => {
  test("has the complete Remotion judging-room narrative length", () => {
    expect(solarSpongeSlides).toHaveLength(13);
  });

  test("uses stable unique slide ids", () => {
    const ids = solarSpongeSlides.map((slide) => slide.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("does not include known unsafe pitch claims", () => {
    const combinedText = solarSpongeSlides
      .flatMap((slide) => [slide.title, slide.body, ...slide.notes])
      .join(" ")
      .toLowerCase();

    for (const forbiddenClaim of forbiddenClaims) {
      expect(combinedText.includes(forbiddenClaim)).toBe(false);
    }
  });
});

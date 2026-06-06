import { useCurrentFrame } from "remotion";
import { appear, draw, loopWave, rise } from "../deck/animation";
import { palette, softShadow } from "../deck/theme";
import { FactPill } from "../components/FactPill";
import { BulbOnion, OnionPlant } from "../components/OnionPlant";
import { SceneShell } from "../components/SceneShell";
import type { SlideSceneProps } from "./types";

export const ContainerSystemSlide = ({ slide }: SlideSceneProps) => {
  const frame = useCurrentFrame();
  const accent = palette.leaf;
  const spacing = draw(frame, 52, 58);
  const moisture = draw(frame, 78, 48);

  const visual = (
    <div
      style={{
        position: "absolute",
        inset: "24px 8px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 42,
          top: 18,
          width: 860,
          height: 306,
          borderRadius: 10,
          border: `5px solid ${palette.leaf}`,
          background: palette.white,
          boxShadow: softShadow,
          overflow: "hidden",
          opacity: appear(frame, 16),
          transform: `translateY(${rise(frame, 16, 26)}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 42,
            right: 42,
            bottom: 42,
            height: 86,
            borderRadius: "10px 10px 34px 34px",
            background: palette.terracotta,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 56,
            right: 56,
            bottom: 120,
            height: 24,
            borderRadius: 12,
            background: palette.soil,
          }}
        />
        {[0, 1, 2, 3, 4, 5, 6].map((plant) => (
          <OnionPlant
            key={plant}
            x={74 + plant * 96}
            y={28 + loopWave(frame + plant * 5, 96, 4)}
            scale={0.42}
            delay={24 + plant * 4}
            cut={plant % 3 === 1 && frame > 130}
          />
        ))}
        <div
          style={{
            position: "absolute",
            right: 42,
            top: 38,
            width: 210,
            fontSize: 30,
            fontWeight: 950,
            color: palette.leaf,
            lineHeight: 1.04,
          }}
        >
          dense rail greens
        </div>
        <div
          style={{
            position: "absolute",
            right: 42,
            top: 112,
            width: 232,
            fontSize: 20,
            fontWeight: 750,
            lineHeight: 1.2,
          }}
        >
          cut-and-come-again visual payoff for a pitch demo
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 42,
          bottom: 44,
          width: 860,
          height: 380,
          borderRadius: 10,
          border: `5px solid ${palette.bulb}`,
          background: palette.white,
          boxShadow: softShadow,
          overflow: "hidden",
          opacity: appear(frame, 36),
          transform: `translateY(${rise(frame, 36, 28)}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 54,
            right: 54,
            bottom: 54,
            height: 122,
            borderRadius: "12px 12px 44px 44px",
            background: "#8f7355",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 70,
            right: 70,
            bottom: 166,
            height: 30,
            borderRadius: 15,
            background: palette.soil,
          }}
        />
        {[0, 1, 2].map((plant) => {
          const x = 108 + plant * (146 + spacing * 54);
          return (
            <BulbOnion
              key={plant}
              x={x}
              y={62}
              scale={0.5}
              delay={56 + plant * 9}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 122,
            right: 298,
            bottom: 36,
            height: 4,
            background: palette.ink,
            opacity: appear(frame, 70),
          }}
        />
        {[0, 1, 2].map((tick) => (
          <div
            key={tick}
            style={{
              position: "absolute",
              left: 166 + tick * 198,
              bottom: 26,
              width: 4,
              height: 24,
              background: palette.ink,
              opacity: appear(frame, 70),
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            right: 38,
            top: 42,
            width: 262,
            fontSize: 32,
            fontWeight: 950,
            lineHeight: 1.04,
            color: palette.soil,
          }}
        >
          spaced brown onion bed
        </div>
        <div
          style={{
            position: "absolute",
            right: 38,
            top: 128,
            width: 262,
            fontSize: 20,
            fontWeight: 760,
            lineHeight: 1.22,
          }}
        >
          wider bed, steady moisture, and enough leaves before bulbing
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 18,
          top: 100,
          width: 226,
          height: 226,
          borderRadius: "50%",
          background: `radial-gradient(circle at 48% ${42 + moisture * 28}%, ${palette.water} 0 14%, rgba(77,167,200,0.24) 15% 38%, transparent 39%)`,
          border: `4px solid ${palette.water}`,
          display: "grid",
          placeItems: "center",
          color: palette.water,
          fontSize: 34,
          fontWeight: 950,
          opacity: appear(frame, 76),
        }}
      >
        moist
      </div>
      <div
        style={{
          position: "absolute",
          right: 26,
          bottom: 118,
          width: 226,
          borderRadius: 8,
          background: palette.white,
          border: `4px solid ${palette.sun}`,
          padding: "22px 24px",
          boxShadow: softShadow,
          opacity: appear(frame, 96),
          transform: `translateY(${rise(frame, 96, 24)}px)`,
        }}
      >
        <div
          style={{
            color: palette.sun,
            fontSize: 42,
            fontWeight: 950,
            lineHeight: 1,
          }}
        >
          sun
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 780,
            lineHeight: 1.18,
            marginTop: 10,
          }}
        >
          bright balcony first, container choice second
        </div>
      </div>
    </div>
  );

  return (
    <SceneShell slide={slide} accent={accent} visual={visual}>
      {slide.facts.map((fact) => (
        <FactPill key={fact.value} fact={fact} accent={accent} />
      ))}
    </SceneShell>
  );
};

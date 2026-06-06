import { useCurrentFrame } from "remotion";
import { appear, draw, loopWave, rise } from "../deck/animation";
import { palette, softShadow } from "../deck/theme";
import { FactPill } from "../components/FactPill";
import { BulbOnion, OnionPlant } from "../components/OnionPlant";
import { SceneShell } from "../components/SceneShell";
import type { SlideSceneProps } from "./types";

const structureCards = [
  {
    label: "wicking trough",
    detail: "reservoir + capillary lift",
    color: palette.water,
  },
  {
    label: "rail guild",
    detail: "greens, chives, herbs",
    color: palette.leaf,
  },
  {
    label: "pollinator spill",
    detail: "edge habitat and shade",
    color: palette.tomato,
  },
  {
    label: "worm-casting loop",
    detail: "slow nutrient return",
    color: palette.soil,
  },
] as const;

export const PermacultureStructuresSlide = ({ slide }: SlideSceneProps) => {
  const frame = useCurrentFrame();
  const accent = palette.water;
  const waterLevel = draw(frame, 26, 68);
  const nutrientPulse = draw(frame, 58, 74);

  const visual = (
    <div
      style={{
        position: "absolute",
        inset: "4px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 48,
          top: 34,
          width: 760,
          height: 520,
          borderRadius: 10,
          background: palette.white,
          border: `5px solid ${palette.ink}`,
          boxShadow: softShadow,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "42px 56px 76px",
            borderRadius: "12px 12px 42px 42px",
            background: "#8b6a4c",
            boxShadow: "inset 0 -28px rgba(24,33,27,0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 92,
            right: 92,
            bottom: 118,
            height: 94,
            borderRadius: 14,
            background: palette.soil,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 92,
            right: 92,
            bottom: 76,
            height: 36 + waterLevel * 94,
            borderRadius: "0 0 28px 28px",
            background: `linear-gradient(180deg, rgba(77,167,200,0.34), ${palette.water})`,
            boxShadow: "inset 0 14px rgba(255,255,255,0.3)",
          }}
        />
        {[0, 1, 2, 3, 4].map((wick) => (
          <div
            key={wick}
            style={{
              position: "absolute",
              left: 150 + wick * 106,
              bottom: 82,
              width: 24,
              height: 150,
              borderRadius: 12,
              background:
                "linear-gradient(180deg, rgba(255,253,246,0.78), rgba(238,229,208,0.68))",
              opacity: appear(frame, 34 + wick * 4),
            }}
          />
        ))}
        <BulbOnion x={126} y={136} scale={0.52} delay={46} />
        <BulbOnion x={302} y={126} scale={0.58} delay={54} />
        <BulbOnion x={486} y={138} scale={0.52} delay={62} />
        <div
          style={{
            position: "absolute",
            left: 82,
            top: 38,
            width: 270,
            height: 54,
            borderRadius: 8,
            background: palette.water,
            color: palette.white,
            display: "grid",
            placeItems: "center",
            fontSize: 24,
            fontWeight: 900,
            opacity: appear(frame, 22),
          }}
        >
          self-watering bulb bed
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 36,
          top: 68,
          width: 328,
          height: 510,
          borderRadius: 10,
          border: `4px solid ${palette.leaf}`,
          background: "rgba(255,253,246,0.92)",
          boxShadow: softShadow,
          opacity: appear(frame, 36),
          transform: `translateY(${rise(frame, 36, 34)}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 48,
            right: 42,
            height: 74,
            borderRadius: "12px 12px 30px 30px",
            background: palette.terracotta,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 52,
            top: 38,
            right: 52,
            height: 22,
            borderRadius: 12,
            background: palette.soil,
          }}
        />
        <OnionPlant x={42} y={-78} scale={0.45} delay={48} />
        <OnionPlant x={106} y={-84} scale={0.5} delay={54} />
        <OnionPlant x={176} y={-80} scale={0.46} delay={60} />
        <div
          style={{
            position: "absolute",
            left: 58,
            right: 58,
            top: 184,
            height: 140,
          }}
        >
          {[0, 1, 2, 3, 4].map((petal) => (
            <div
              key={petal}
              style={{
                position: "absolute",
                left: 96 + Math.cos((petal / 5) * Math.PI * 2) * 48,
                top:
                  48 +
                  Math.sin((petal / 5) * Math.PI * 2) * 38 +
                  loopWave(frame + petal * 9, 80, 3),
                width: 52,
                height: 26,
                borderRadius: "50%",
                background: palette.tomato,
                transform: `rotate(${petal * 72}deg)`,
                opacity: appear(frame, 62 + petal * 3),
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 68,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: palette.sun,
              opacity: appear(frame, 62),
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 52,
            right: 52,
            bottom: 46,
            height: 96,
            borderRadius: 12,
            border: `3px dashed ${palette.soil}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 82,
            bottom: 76,
            width: 164 * nutrientPulse,
            height: 10,
            borderRadius: 5,
            background: palette.soil,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 36,
          bottom: 36,
          right: 36,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
        }}
      >
        {structureCards.map((card, index) => (
          <div
            key={card.label}
            style={{
              borderRadius: 8,
              background: palette.white,
              border: `3px solid ${card.color}`,
              padding: "18px 18px 20px",
              opacity: appear(frame, 72 + index * 5),
              transform: `translateY(${rise(frame, 72 + index * 5, 18)}px)`,
            }}
          >
            <div
              style={{
                color: card.color,
                fontSize: 23,
                fontWeight: 950,
                lineHeight: 1.05,
              }}
            >
              {card.label}
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 750,
                lineHeight: 1.2,
                marginTop: 8,
              }}
            >
              {card.detail}
            </div>
          </div>
        ))}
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

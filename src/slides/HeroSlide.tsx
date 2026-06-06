import { useCurrentFrame } from "remotion";
import { appear, draw, loopWave, rise } from "../deck/animation";
import { palette, softShadow } from "../deck/theme";
import { FactPill } from "../components/FactPill";
import { BulbOnion, OnionPlant } from "../components/OnionPlant";
import { SceneShell } from "../components/SceneShell";
import type { SlideSceneProps } from "./types";

export const HeroSlide = ({ slide }: SlideSceneProps) => {
  const frame = useCurrentFrame();
  const accent = palette.leaf;
  const sunSweep = draw(frame, 30, 72);

  const visual = (
    <div
      style={{
        position: "absolute",
        inset: "20px 0 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 40,
          top: 0,
          width: 190,
          height: 190,
          borderRadius: "50%",
          background: palette.sun,
          boxShadow: "0 0 80px rgba(242,184,75,0.48)",
          transform: `translateX(${80 - sunSweep * 80}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 78,
          top: 92,
          width: 780,
          height: 520,
          border: `5px solid ${palette.ink}`,
          borderRadius: 10,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.32), rgba(255,255,255,0.08))",
          boxShadow: softShadow,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 126,
            background: `linear-gradient(180deg, ${palette.paperDark}, #c7b58e)`,
          }}
        />
        {[0, 1, 2, 3].map((rail) => (
          <div
            key={rail}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 86 + rail * 72,
              height: 3,
              background: "rgba(24,33,27,0.28)",
            }}
          />
        ))}
        {[0, 1, 2, 3, 4].map((rail) => (
          <div
            key={rail}
            style={{
              position: "absolute",
              top: 44,
              bottom: 116,
              left: 94 + rail * 132,
              width: 3,
              background: "rgba(24,33,27,0.18)",
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: 78,
            bottom: 64,
            width: 296,
            height: 118,
            borderRadius: "10px 10px 34px 34px",
            background: palette.terracotta,
            boxShadow: "inset 0 -20px rgba(91,58,41,0.22)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 84,
            bottom: 162,
            width: 284,
            height: 28,
            borderRadius: 14,
            background: palette.soil,
          }}
        />
        <OnionPlant x={96} y={188} scale={0.88} delay={12} />
        <OnionPlant x={178} y={184} scale={0.95} delay={20} />
        <OnionPlant x={260} y={194} scale={0.82} delay={28} />
        <div
          style={{
            position: "absolute",
            right: 72,
            bottom: 50,
            width: 278,
            height: 150,
            borderRadius: "12px 12px 42px 42px",
            background: "#8f7355",
            boxShadow: "inset 0 -22px rgba(91,58,41,0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 82,
            bottom: 182,
            width: 258,
            height: 30,
            borderRadius: 15,
            background: palette.soil,
          }}
        />
        <BulbOnion x={482} y={220} scale={0.78} delay={32} />
        <BulbOnion x={598} y={222} scale={0.72} delay={42} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 42,
          bottom: 44,
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 18,
          width: 840,
          opacity: appear(frame, 54),
          transform: `translateY(${rise(frame, 54, 28)}px)`,
        }}
      >
        {[
          ["green onion loop", "fast garnish crop"],
          ["brown onion bed", "seasonal storage crop"],
        ].map(([title, label], index) => (
          <div
            key={title}
            style={{
              borderRadius: 8,
              border: `3px solid ${index === 0 ? palette.leaf : palette.bulb}`,
              background: palette.white,
              padding: "20px 24px",
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: index === 0 ? palette.leaf : palette.soil,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                marginTop: 6,
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 30 + loopWave(frame, 88, 12),
          color: "rgba(24,33,27,0.18)",
          fontSize: 220,
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        01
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

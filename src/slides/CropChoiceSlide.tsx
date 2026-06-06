import { useCurrentFrame } from "remotion";
import { appear, draw, rise } from "../deck/animation";
import { palette, softShadow } from "../deck/theme";
import { FactPill } from "../components/FactPill";
import { BulbOnion, OnionPlant } from "../components/OnionPlant";
import { SceneShell } from "../components/SceneShell";
import type { SlideSceneProps } from "./types";

export const CropChoiceSlide = ({ slide }: SlideSceneProps) => {
  const frame = useCurrentFrame();
  const accent = palette.bulb;
  const dial = draw(frame, 24, 70);
  const handRotation = -116 + dial * 212;

  const visual = (
    <div
      style={{
        position: "absolute",
        inset: "20px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 34,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: `conic-gradient(from 220deg, ${palette.sky} 0deg, ${palette.sun} ${dial * 250}deg, rgba(255,255,255,0.72) ${dial * 250}deg 360deg)`,
          boxShadow: softShadow,
          border: `8px solid ${palette.white}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 184,
          top: 138,
          width: 492,
          height: 492,
          borderRadius: "50%",
          background: palette.paper,
          border: `4px solid rgba(24,33,27,0.2)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 424,
          top: 190,
          width: 14,
          height: 214,
          borderRadius: 7,
          background: palette.ink,
          transform: `rotate(${handRotation}deg)`,
          transformOrigin: "bottom center",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 394,
          top: 372,
          width: 74,
          height: 74,
          borderRadius: "50%",
          background: palette.ink,
          border: `8px solid ${palette.sun}`,
        }}
      />
      {[
        ["10h", 258, 544],
        ["13-14h", 366, 116],
        ["15h+", 562, 536],
      ].map(([label, left, top]) => (
        <div
          key={label}
          style={{
            position: "absolute",
            left,
            top,
            color: palette.ink,
            fontSize: 34,
            fontWeight: 900,
          }}
        >
          {label}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          right: 44,
          top: 68,
          width: 350,
          height: 268,
          borderRadius: 8,
          background: palette.white,
          border: `4px solid ${palette.leaf}`,
          boxShadow: softShadow,
          opacity: appear(frame, 28),
          transform: `translateY(${rise(frame, 28, 26)}px)`,
        }}
      >
        <OnionPlant x={82} y={-4} scale={0.62} delay={34} />
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 24,
            fontSize: 28,
            fontWeight: 900,
            color: palette.leaf,
          }}
        >
          green onion
        </div>
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 62,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          leaf and stem harvest
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 44,
          bottom: 70,
          width: 350,
          height: 310,
          borderRadius: 8,
          background: palette.white,
          border: `4px solid ${palette.bulb}`,
          boxShadow: softShadow,
          opacity: appear(frame, 46),
          transform: `translateY(${rise(frame, 46, 30)}px)`,
        }}
      >
        <BulbOnion x={70} y={12} scale={0.72} delay={50} />
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 24,
            fontSize: 28,
            fontWeight: 900,
            color: palette.soil,
          }}
        >
          brown onion
        </div>
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 62,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          bulb crop with a clock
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

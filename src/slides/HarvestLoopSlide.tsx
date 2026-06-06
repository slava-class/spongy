import { useCurrentFrame } from "remotion";
import { appear, draw, loopWave, rise } from "../deck/animation";
import { palette, softShadow } from "../deck/theme";
import { FactPill } from "../components/FactPill";
import { BulbOnion, OnionPlant } from "../components/OnionPlant";
import { SceneShell } from "../components/SceneShell";
import type { SlideSceneProps } from "./types";

const loopRows = [
  {
    label: "greens",
    clock: "weekly",
    detail: "snip leaves; regrowth keeps the demo moving",
    color: palette.leaf,
  },
  {
    label: "brown bulbs",
    clock: "seasonal",
    detail: "grow leaves first; harvest and cure once bulbs finish",
    color: palette.bulb,
  },
] as const;

export const HarvestLoopSlide = ({ slide }: SlideSceneProps) => {
  const frame = useCurrentFrame();
  const accent = palette.plum;
  const exportProgress = draw(frame, 86, 70);

  const visual = (
    <div
      style={{
        position: "absolute",
        inset: "12px 0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 26,
          right: 34,
          height: 330,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {loopRows.map((row, index) => {
          const startFrame = 20 + index * 22;
          const loop = draw(frame, startFrame, 82);

          return (
            <div
              key={row.label}
              style={{
                position: "relative",
                borderRadius: 10,
                background: palette.white,
                border: `4px solid ${row.color}`,
                boxShadow: softShadow,
                opacity: appear(frame, startFrame),
                transform: `translateY(${rise(frame, startFrame, 30)}px)`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  top: 28,
                  width: 192,
                  height: 192,
                  borderRadius: "50%",
                  border: `18px solid rgba(24,33,27,0.08)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  top: 28,
                  width: 192,
                  height: 192,
                  borderRadius: "50%",
                  background: `conic-gradient(${row.color} ${loop * 360}deg, transparent 0deg)`,
                  maskImage:
                    "radial-gradient(circle, transparent 0 62px, black 63px)",
                  WebkitMaskImage:
                    "radial-gradient(circle, transparent 0 62px, black 63px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 78,
                  top: 92,
                  width: 108,
                  textAlign: "center",
                  color: row.color,
                  fontSize: 28,
                  fontWeight: 950,
                  lineHeight: 1,
                }}
              >
                {row.clock}
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 28,
                  top: 42,
                  width: 256,
                  fontSize: 34,
                  fontWeight: 950,
                  color: row.color,
                  lineHeight: 1,
                }}
              >
                {row.label}
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 28,
                  top: 102,
                  width: 276,
                  fontSize: 22,
                  lineHeight: 1.2,
                  fontWeight: 760,
                }}
              >
                {row.detail}
              </div>
              {index === 0 ? (
                <OnionPlant x={262} y={94} scale={0.48} delay={startFrame + 20} />
              ) : (
                <BulbOnion x={262} y={72} scale={0.46} delay={startFrame + 20} />
              )}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 62,
          right: 62,
          bottom: 78,
          height: 342,
          borderRadius: 10,
          border: `5px solid ${palette.plum}`,
          background: palette.white,
          boxShadow: softShadow,
          overflow: "hidden",
          opacity: appear(frame, 70),
          transform: `translateY(${rise(frame, 70, 32)}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 38,
            top: 38,
            width: 330,
            fontSize: 38,
            fontWeight: 950,
            lineHeight: 1.04,
            color: palette.plum,
          }}
        >
          one typed deck, two outputs
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            bottom: 48,
            width: 380,
            height: 42,
            borderRadius: 21,
            background: "rgba(91,58,41,0.12)",
          }}
        >
          <div
            style={{
              width: `${Math.max(12, exportProgress * 100)}%`,
              height: "100%",
              borderRadius: 21,
              background: `linear-gradient(90deg, ${palette.leaf}, ${palette.plum})`,
            }}
          />
        </div>
        {[
          ["Remotion", palette.ink],
          ["live pitch", palette.leaf],
          ["MP4 export", palette.plum],
        ].map(([label, color], index) => (
          <div
            key={label}
            style={{
              position: "absolute",
              left: 492 + index * 236,
              top: 82 + loopWave(frame + index * 12, 120, 5),
              width: 188,
              height: 188,
              borderRadius: index === 0 ? "50%" : 10,
              background: color,
              color: palette.white,
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              padding: 20,
              fontSize: 27,
              fontWeight: 950,
              lineHeight: 1,
              opacity: appear(frame, 92 + index * 12),
              transform: `scale(${0.88 + appear(frame, 92 + index * 12) * 0.12})`,
            }}
          >
            {label}
          </div>
        ))}
        {[0, 1].map((arrow) => (
          <div
            key={arrow}
            style={{
              position: "absolute",
              left: 690 + arrow * 236,
              top: 168,
              width: 84,
              height: 8,
              borderRadius: 4,
              background: palette.ink,
              opacity: appear(frame, 106 + arrow * 12),
            }}
          />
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

import { useCurrentFrame } from "remotion";
import { appear, loopWave } from "../deck/animation";
import { palette } from "../deck/theme";

type OnionPlantProps = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly delay?: number;
  readonly cut?: boolean;
};

export const OnionPlant = ({
  x,
  y,
  scale = 1,
  delay = 0,
  cut = false,
}: OnionPlantProps) => {
  const frame = useCurrentFrame();
  const growth = appear(frame, delay, 42);
  const cutScale = cut ? 0.54 : 1;
  const leafHeight = 220 * growth * cutScale;
  const wave = loopWave(frame + delay, 78, 6);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 120 * scale,
        height: 300 * scale,
        transform: `scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 44,
          bottom: 0,
          width: 40,
          height: 82,
          borderRadius: "20px 20px 16px 16px",
          background: `linear-gradient(180deg, ${palette.onion}, #d9e6aa)`,
          boxShadow: "inset -9px 0 rgba(91,58,41,0.12)",
        }}
      />
      {[0, 1, 2, 3].map((leafIndex) => {
        const rotation = [-20, -7, 9, 21][leafIndex] ?? 0;
        const offset = [-16, 0, 15, 28][leafIndex] ?? 0;
        const color = leafIndex % 2 === 0 ? palette.leaf : palette.leafBright;

        return (
          <div
            key={leafIndex}
            style={{
              position: "absolute",
              left: 51 + offset,
              bottom: 62,
              width: 18,
              height: leafHeight * (0.82 + leafIndex * 0.07),
              borderRadius: "16px 16px 6px 6px",
              background: `linear-gradient(180deg, ${color}, ${palette.moss})`,
              transform: `rotate(${rotation + wave * 0.24}deg)`,
              transformOrigin: "bottom center",
              boxShadow: "inset -5px 0 rgba(255,255,255,0.22)",
            }}
          />
        );
      })}
    </div>
  );
};

type BulbOnionProps = {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly delay?: number;
};

export const BulbOnion = ({
  x,
  y,
  scale = 1,
  delay = 0,
}: BulbOnionProps) => {
  const frame = useCurrentFrame();
  const growth = appear(frame, delay, 48);
  const bulbScale = 0.42 + growth * 0.58;
  const wave = loopWave(frame + delay, 92, 5);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 210 * scale,
        height: 330 * scale,
        transform: `scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      {[0, 1, 2, 3, 4].map((leafIndex) => {
        const rotation = [-28, -12, 0, 14, 27][leafIndex] ?? 0;
        const left = [74, 86, 96, 108, 120][leafIndex] ?? 96;

        return (
          <div
            key={leafIndex}
            style={{
              position: "absolute",
              left,
              bottom: 108,
              width: 18,
              height: 178 * growth * (0.78 + leafIndex * 0.06),
              borderRadius: "16px 16px 5px 5px",
              background: `linear-gradient(180deg, ${palette.leafBright}, ${palette.moss})`,
              transform: `rotate(${rotation + wave * 0.2}deg)`,
              transformOrigin: "bottom center",
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 42,
          bottom: 0,
          width: 132,
          height: 142,
          borderRadius: "58% 58% 48% 48%",
          background: `radial-gradient(circle at 42% 24%, #f0c982 0 22%, ${palette.bulb} 54%, #8f613b 100%)`,
          boxShadow: "inset -20px -10px rgba(91,58,41,0.24), 0 22px 32px rgba(91,58,41,0.26)",
          transform: `scale(${bulbScale})`,
          transformOrigin: "bottom center",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 88,
          bottom: -18,
          width: 44,
          height: 42,
          borderRadius: "0 0 50% 50%",
          borderBottom: `4px solid ${palette.soil}`,
          opacity: growth,
        }}
      />
    </div>
  );
};

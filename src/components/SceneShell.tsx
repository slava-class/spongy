import type { PropsWithChildren, ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { appear, rise } from "../deck/animation";
import { deckBackground, fontStack, palette } from "../deck/theme";
import type { PitchSlide } from "../data/slides";
import { SourceRail } from "./SourceRail";

type SceneShellProps = PropsWithChildren<{
  readonly slide: PitchSlide;
  readonly accent: string;
  readonly visual: ReactNode;
}>;

export const SceneShell = ({
  slide,
  accent,
  visual,
  children,
}: SceneShellProps) => {
  const frame = useCurrentFrame();
  const titleOpacity = appear(frame, 6);
  const titleY = rise(frame, 6, 48);
  const bodyOpacity = appear(frame, 20);
  const bodyY = rise(frame, 20, 26);

  return (
    <AbsoluteFill
      style={{
        background: deckBackground,
        color: palette.ink,
        fontFamily: fontStack,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 18% 16%, rgba(255,255,255,0.7) 0 16%, transparent 34%), radial-gradient(circle at 82% 20%, rgba(242,184,75,0.24) 0 12%, transparent 30%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 34,
          background: accent,
        }}
      />
      <main
        style={{
          position: "absolute",
          inset: "86px 94px 72px 116px",
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          columnGap: 66,
          alignItems: "center",
        }}
      >
        <section>
          <div
            style={{
              color: accent,
              fontSize: 30,
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: 28,
              opacity: appear(frame, 0),
              transform: `translateY(${rise(frame, 0, 20)}px)`,
            }}
          >
            {slide.kicker}
          </div>
          <h1
            style={{
              fontSize: 91,
              lineHeight: 0.95,
              margin: 0,
              maxWidth: 820,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            {slide.title}
          </h1>
          <p
            style={{
              fontSize: 34,
              lineHeight: 1.34,
              margin: "34px 0 0",
              maxWidth: 760,
              opacity: bodyOpacity,
              transform: `translateY(${bodyY}px)`,
            }}
          >
            {slide.body}
          </p>
          <div
            style={{
              display: "flex",
              gap: 18,
              marginTop: 42,
              opacity: appear(frame, 34),
              transform: `translateY(${rise(frame, 34, 22)}px)`,
            }}
          >
            {children}
          </div>
        </section>
        <section
          style={{
            position: "relative",
            minHeight: 760,
          }}
        >
          {visual}
        </section>
      </main>
      <SourceRail sourceIds={slide.sourceIds} />
    </AbsoluteFill>
  );
};

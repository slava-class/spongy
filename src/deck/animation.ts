import { Easing, interpolate } from "remotion";

export const appear = (
  frame: number,
  startFrame: number,
  durationFrames = 18,
): number =>
  interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const rise = (
  frame: number,
  startFrame: number,
  amount = 36,
): number =>
  interpolate(frame, [startFrame, startFrame + 20], [amount, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const draw = (
  frame: number,
  startFrame: number,
  durationFrames = 40,
): number =>
  interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const loopWave = (
  frame: number,
  periodFrames: number,
  amplitude: number,
): number => Math.sin((frame / periodFrames) * Math.PI * 2) * amplitude;

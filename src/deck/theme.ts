export const palette = {
  ink: "#18211b",
  paper: "#f8f3e6",
  paperDark: "#eee5d0",
  moss: "#284f36",
  leaf: "#2f8f4e",
  leafBright: "#64c36f",
  onion: "#f3f7dd",
  bulb: "#c99a5b",
  soil: "#5b3a29",
  terracotta: "#be6245",
  water: "#4da7c8",
  sky: "#99c8df",
  sun: "#f2b84b",
  plum: "#5b3b6f",
  tomato: "#d45d4c",
  white: "#fffdf6",
} as const;

export const fontStack =
  'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

export const monoStack =
  '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace';

export const deckBackground = `linear-gradient(135deg, ${palette.paper} 0%, #edf4df 44%, #dcebf2 100%)`;

export const softShadow = "0 28px 90px rgba(24, 33, 27, 0.16)";

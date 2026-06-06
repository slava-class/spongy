import { palette, softShadow } from "../deck/theme";
import type { SlideFact } from "../data/slides";

type FactPillProps = {
  readonly fact: SlideFact;
  readonly accent: string;
};

export const FactPill = ({ fact, accent }: FactPillProps) => {
  return (
    <div
      style={{
        minWidth: 184,
        border: `2px solid ${accent}`,
        borderRadius: 8,
        background: "rgba(255, 253, 246, 0.82)",
        boxShadow: softShadow,
        padding: "18px 20px 20px",
      }}
    >
      <div
        style={{
          color: accent,
          fontSize: 44,
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        {fact.value}
      </div>
      <div
        style={{
          color: palette.ink,
          fontSize: 18,
          fontWeight: 700,
          lineHeight: 1.2,
          marginTop: 10,
          maxWidth: 220,
        }}
      >
        {fact.label}
      </div>
    </div>
  );
};

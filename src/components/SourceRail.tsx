import { palette } from "../deck/theme";
import { researchSources, type ResearchSourceId } from "../data/sources";

type SourceRailProps = {
  readonly sourceIds: readonly ResearchSourceId[];
};

export const SourceRail = ({ sourceIds }: SourceRailProps) => {
  const uniqueSourceIds = [...new Set(sourceIds)];

  if (uniqueSourceIds.length === 0) {
    return null;
  }

  return (
    <footer
      style={{
        position: "absolute",
        left: 116,
        right: 92,
        bottom: 30,
        display: "flex",
        gap: 12,
        alignItems: "center",
      }}
    >
      {uniqueSourceIds.map((sourceId) => {
        const source = researchSources[sourceId];

        return (
          <div
            key={sourceId}
            style={{
              border: `1px solid rgba(24, 33, 27, 0.18)`,
              borderRadius: 6,
              color: palette.moss,
              fontSize: 16,
              fontWeight: 750,
              padding: "8px 12px",
              background: "rgba(255, 253, 246, 0.7)",
            }}
          >
            {source.label}
          </div>
        );
      })}
    </footer>
  );
};

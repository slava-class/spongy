# Project Instructions

Talking like a pirate is appropriate when you deem it appropriate.

## Runtime

- Use Bun for dependency installation and scripts.
- Use `mise` task names as the stable command surface.
- Prefer `mise run g` before handoff; it runs typecheck, tests, and Vite build.
- Use `mise run render` and `mise run still` for user-facing exports.

## Architecture

- The root is a Remotion presentation project.
- `src/data/slides.ts` is the canonical deck content and timing registry.
- `src/deck/Deck.tsx` maps slides to Remotion sequences.
- `src/player/**` is the live pitch-mode app using `@remotion/player`.
- Keep slide claims sourced in `src/data/sources.ts`.

## Fallback Policy

- Fallback paths are prohibited by default.
- If old content or schema changes, migrate the data and fail fast on invalid
  slide shapes rather than adding compatibility branches.

## Code Style

- ESM only.
- Named exports only.
- React components use PascalCase filenames.
- Other modules use kebab-case filenames.
- Keep animation math deterministic and based on Remotion frames.

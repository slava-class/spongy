# Solar Sponge Slidev Deck

Standalone 9-slide Slidev pitch deck for the Solar Sponge hackathon pitch. This
version is condensed for a 3-minute room pitch and uses the 9.7/10 adversarial
iteration: narrower NSW partner-backed beachhead, explicit "not just a VPP"
framing, useful-demand-only shifting, and the Storage Balance flywheel.

## Files

- `slides.md` - complete Slidev deck with presenter notes.
- `style.css` - self-contained theme overrides.
- `speaker-script.md` - rehearsal script included as an appendix in the deck.

## Run

From this directory:

```sh
bun install
bun run dev
```

Open `http://localhost:3030/presenter/1` for native Slidev presenter mode with notes.

## Export

PDF export usually needs Playwright browsers available:

```sh
bun run export:pdf
```

Screenshots can be exported similarly when the local Slidev CLI and browser
runtime are available:

```sh
bun run export:png
```

The deck is intentionally separate from the Remotion video deck. Use Remotion
for rendered video, and this Slidev deck for fast live pitch iteration.

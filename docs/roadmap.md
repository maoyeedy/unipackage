# Roadmap

Planning doc for UniPackage.

## Now

2.0.1: renamed from Unpackage to UniPackage, and the command line on npm as `unipackage`. Release steps are in
`CLAUDE.md`.

## Decisions

Locked; settled means settled.

- **Zero runtime dependencies** across all packages; parsers and zip writers are hand-rolled on purpose.
- **Streaming-first parse:** one pass, small members in memory (capped), assets lazy via `readAsset` / `streamAssets`.
- **Files never leave the machine:** fully client-side page, no uploads.
- **Modern browsers only** (`DecompressionStream`, `file.stream()`); no polyfills by design.
- **npm carries the command line only** (`unipackage`); the page stays on GitHub Pages and the `@upi/*` packages stay private.

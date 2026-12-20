# Changelog

User-facing changes of the planner at automotel.eu / auratir.com. Newest first.

## December 2026 — public code showcase & v0.2.36
- Five production modules of the site are now public in [showcase/](showcase/) (MIT): QR generator, event delegation for a strict CSP, HTML escaping, request queue and report form. They come with tests, a SHA-256 manifest matching the live files, and a live demo.
- New engineering notes: [docs/architecture.md](docs/architecture.md).
- New **AutoMotel EU brand emblem**: favicon, PWA app icons (`192×192`, `512×512`) and social link preview image (`og:image`).

## December 2026 — v0.2.35
- **Report / Idea** button in the footer and in the Contact window: report a bug, suggest an idea or flag wrong data via GitHub or e-mail. Technical context is optional and visible before sending.
- The **Contact** window is now translated into all six languages and shows the real support address.
- **Search engines** now get the correct page language, title and description for each of the six languages. Shared route links are no longer indexed.
- A short **About the service** block.

## December 2026 — data update
- Truck-parking and corridor-hotel data rebuilt from OpenStreetMap. **23 countries** are now published: Portugal, the UK, Denmark, Sweden, Romania, Croatia, Bulgaria, Hungary, Slovakia, Slovenia, Lithuania, Latvia, Estonia and Luxembourg were added, and France, Belgium, the Netherlands, Spain and Italy were refreshed.

## December 2026
- More reliable place search: if the main OpenStreetMap search server is busy, the planner switches to a backup server.
- Live fuel prices for the UK and Norway.
- The printable route sheet now works with the site's stricter browser security settings.
- Help now describes coverage of all 24 countries in all six languages.

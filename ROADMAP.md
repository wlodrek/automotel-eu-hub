# Roadmap

These are plans, not promises. Priorities change with your feedback, so vote with a 👍 on issues that matter to you.

## Completed recently (December 2026)
- **Serbia (`RS`) pipeline ready (`v0.2.64`):** added to Group C with **Serbian Cyrillic → Latin** transliteration (`name:sr-Latn` preferred), capped reference fuel prices (`1.92 / 1.59 €/l`), `CEE` Booking targeting, Kosovo excluded (`XK`), honest low-coverage flag (`~0.17 / 1,000 km²`), and updated 6-language help examples (`NO, MK`). First GitHub Actions data build queued (`~318` exit hotels expected).
- **German federal-state borders (`v0.2.63`):** lazy-loaded `15.7 KB` gzip borders for all 16 states so regional holidays (*Fronleichnam*, *Reformationstag*, *Allerheiligen*) warn only on routes entering those states.
- **All 24 / 24 planned European countries live (PR #5, `31 Dec 2026`):** **Switzerland (`CH`)** added (`111` TIR, `50` Safe Pair, `1,863` exit hotels) plus fresh `DE, AT, CZ, PL` rebuild (`64,346` exit hotels, `9,929` TIR parkings, `2,314` Safe Pair hotels, `3,381,140` open lots).
- **One-tap *"Depart at … — no bans"* button (`v0.2.61`):** finds the earliest ban-free departure within `72 h` beside driving-ban warnings, shifts the full EC 561 plan cleanly, and stays strictly honest on unpublished/regional/unmapped countries.
- **8-country truck driving-ban calendar + permitted weight (`v0.2.55`, `v0.2.57`, `v0.2.60`):** offline `2026–2027` rules for **`DE`, `AT`, `CH`, `FR`, `IT`, `CZ`, `PL`, and `HU`** tied to shift hours, breaks, **permitted vehicle weight (`GVW`)**, and country-specific trailer rules (incl. Germany's commercial `3.5 t` van + trailer and Switzerland's `3.5 t` threshold + nightly `22:00–05:00` ban).
- **Direct in-app `/api/feedback` form (`v0.2.56`):** privacy-first reporting with **No parking** flags and optional opt-in map-centre coordinates (never sent to GitHub), rate-limited without storing IP addresses, with **Copy** / `mailto:` / GitHub fallbacks.
- **54 % lighter first screen (`v0.2.58`):** `584 → 266 KB` gzip via per-language dictionary loading (`js/i18n/*`), deferred hotel catalogue (`78 KB` gzip), and zero-dependency AST-verified deploy minification.
- **8 static PL/DE SEO pages & clean Search Console (`v0.2.59`):** `/pl/`, `/de/`, plus 3 topics × 2 languages built from live data (2.5–3.5 t van tachograph, DE/FR TIR parkings, 8-country truck bans), clean `sitemap.xml` (`9` self-canonical URLs), `robots.txt` (`Disallow: /cdn-cgi/`), offline app-shell fix, and strict `404` responses (no soft 404s).
- **Full-route hotel dots (`6,000` cap + `±50 km` focus window) & 14× faster labels (`v0.2.54–v0.2.55`).**
- **Self-hosted frontend (`v0.2.44–v0.2.45`):** local Leaflet `1.9.4`, trimmed `AM Icons`, local `Inter`, strict CSP with zero font/style/script CDNs beyond privacy-friendly analytics.
- **Modular UI (`⚙ View`), pinned stays (`📌`), and worked scenarios** ([docs/scenarios.md](docs/scenarios.md)).

## Now
- **Publish Serbia (`RS`) first OSM build (`countries: RS`)** — automatically switches all 6 languages, guides, landing pages, `llms.txt`, and `README.md` from `24 → 25` countries.
- **Unconfirmed motorway rest areas (`v0.2.65` candidate):** surface `rest_area` / `services` without an explicit `hgv` tag under a distinct *"truck access not confirmed"* icon — huge win in sparse countries (in `RS` alone: **`~155`** motorway rest areas vs **`13`** tagged TIR parkings; also helps `RO`, `ES`, `BG`).
- **Gather Google Search Console & real-world usage metrics** (2–4 weeks after launching the 8 PL/DE pages).

## Next
- More mapped truck parkings in **Italy and Spain** (the countries with the thinnest data), working with OpenStreetMap mappers.
- **Additional countries** beyond the initial 24 (`RS`, `NO`, `GR`, `IE`, `FI`, `BA`, `TR`) and **Spain (`ES`)** as the next UI language pilot.
- Clearer **data-quality hints** on stop cards, for example "last checked" and "reported closed".
- Better **3.5 t van** guidance per country.

## Later / ideas under discussion
- **Hitchhiking trip mode** — reusing our road-route engine with intermediate pickup points to help travellers find budget stays along the way (planned after the mobile app launch).
- More countries beyond the current 24.
- Optional notes from drivers on parkings (safety, showers), moderated and without personal data.
- More print and export options for dispatchers.
- Dedicated truck routing engine (with height, weight and truck restrictions) if traffic grows.

Have an idea? [Open an Idea issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=feature_request.yml).

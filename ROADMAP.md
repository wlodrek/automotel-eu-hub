# Roadmap

These are plans, not promises. Priorities change with your feedback, so vote with a 👍 on issues that matter to you.

## Completed recently (December 2026 – January 2027)
- **29 countries live — all 3 rotation groups cleaned (`PR #10`, `2 Jan 2027`):** published **Ireland (`IE`: `15` TIR, `7` Safe Pair, `60` rest areas, `864` hotels incl. `265` trunk)** via single cached `422 MB` download with `UK`, plus Group B WC/showers & locked-yard cleanup (`FR 3,195 → 3,043` / `2,111` WC / `231` RA, `NL 219` RA, `UK 141` WC / `101` showers / `62` RA, `BE 56` RA, `LU 4` RA). Totals: **`10,354` TIR · `2,269` Safe Pair · `67,436` exit/trunk hotels · `5,060` rest areas (`27` countries)**!
- **Finland (`FI`) pipeline ready (`v0.2.75`, `2 Jan 2027`):** Group A (`0.78 GB` incl. Åland, `trunk` hotels/rest areas + `FI` `primary` rest areas `+237`, FI/SV Booking town lookup — `~93` TIR, `~906` rest areas, `~677` hotels, `16` Safe Pair expected!), plus `Test 56` / `sos_point` `corridorBbox` fix unblocking Group B + `IE` (`simulate_countries.js` now drops edge objects!). **`114/114` smoke · `1,176/1,176` full.**
- **Mobile UX polish (`v0.2.74`, `1 Jan 2027`):** SOS circle, route line, night zone, shifted window & Safe Pair lines no longer eat taps (`0/6 → 6/6`, `0/8 → 8/8`, `0/3 → 3/3`); collapsible **`48 px`** Help header on phones expands `🔍` panel over text (**`312 → 760 px` / `90 %`**, landscape `40 → 324 px`); `1,500 → 6,000` guide hint fixed ×6; `showcase/src/dom_actions.js` synced (`toggleHelpNav`).
- **Ireland (`IE`) pipeline ready (`v0.2.73`):** Group B alongside `UK` (`422 MB` shared `ireland-and-northern-ireland` extract fetched once, zero `GB-NIR`/`IE` duplicates, `trunk` hotels & rest areas ON — `~15` TIR, `~61` rest areas, `~864` hotels, `7` Safe Pair expected), plus Europe-wide removal of closed-by-title & bare unnamed hotels (`-24` on rebuild). **`112/112` smoke · `1,174/1,174` full.**
- **28 countries live — crossed `10,000` TIR parkings (`PR #9`, `1 Jan 2027`):** published **Norway (`NO`: `1,075` TIR, `193` snow-closure flags, `97` Safe Pair, `792` hotels, `280` rest areas)**, **Greece (`GR`: `19` TIR, `873` exit hotels, `368` rest areas)**, and **North Macedonia (`MK`: `14` TIR, `136` exit hotels, `9` *Trucks only*)** plus `v0.2.67–v0.2.72` toilets/showers & locked-yard cleanup across Group C (**`10,564` TIR · `2,334` Safe Pair · `66,532` exit/trunk hotels · `4,428` rest areas in `21` countries**). Also fixed `rebuild-osm-data.yml` `add-paths` (`pl/*.html`, `de/*.html`).
- **Norway (`NO`) pipeline ready & `PR #8` cleanup (`v0.2.72`):** Group C (`5` extracts, `1.38 GB`, `trunk` hotels/rest areas ON), new ***"May close in snow"*** badge (`bit 512`), `name:no` multilingual towns. **`PR #8`** live removed **`407` locked yards** across Group A.
- **Greece (`GR`) pipeline ready (`v0.2.71`, `110/110` smoke milestone):** Group C (`greece` `344 MB`, whole country + `trunk` rest areas on A1 border stretch, ELOT 743 transliteration, refugee camps/nursing homes excluded from hotels; `~17` TIR, `~367` rest areas, `~873` exit hotels expected) — completes the **`HU → RS → MK → GR`** pipeline!
- **Closed & private TIR parkings removed (`v0.2.70`):** shared `truckParkingAccess` rule removes `private`/`permit`/`delivery`/`destination` factory yards (`DE -284`, `PL -68`, `FR -158`, `IT -28`, `ES -10`, `RS -3` expected on rebuild) and closed sites; explicitly labels **Customers only** and **Trucks only** in popups, legend & *Safe Pair*.
- **North Macedonia (`MK`) pipeline ready & `hgv=only` fix (`v0.2.69`):** Group C (`macedonia` extract, `1.42 / 1.39 €/l`, `CEE` Booking, `name:mk-Latn → name:en → int_name →` translit; `~13` TIR, `~136` exit hotels expected) plus Europe-wide `hgv=only` fix (excluding `private`/`permit` yards; `MK 4 → 13`).
- **25 countries live (PR #6) & enclosing rest-area amenities (`v0.2.68`):** **Serbia (`RS`)** live (`15` TIR, `12` Safe Pair, `318` exit hotels, `128` rest areas) + **`3,088` unconfirmed rest areas** across `13` Group C countries (`RO 529`, `ES 889`, `IT 758`…); legend ×6 clarifies *"on site or within 150 m"*, and TIR parkings inherit WC/shower/`toilets=no` from enclosing `rest_area` / `services` outlines (`DE` WC `1,459 → 1,728`, shower `328 → 414` in samples).
- **Standalone toilets & showers `≤ 150 m` (`v0.2.67`):** builder links nearby public OSM toilets/showers (excluding closed/private/seasonal and opposite-carriageway motorway objects) — in samples: **`PL` TIR WC `4 → 292 / 782`**, **shower `1 → 77`**, **`ES` `2 → 14`**, **`RO` `0 → 7`**.
- **Honest popup badges, icon legend, `RO` `trunk` rest areas & driver reporting (`v0.2.66`):** distinguishes **WC**, **No toilet**, **Toilet not marked**, and **Amenities not marked** on white popups (live immediately for `7,338 / 9,929` TIR parkings), adds a **What do the icons mean?** modal, enables **`RO` `trunk` rest areas** (`101 → ~518`, repair shops filtered), and adds ***"Trucks park here? Report"*** via `/api/feedback`.
- **Unconfirmed motorway rest areas (`v0.2.65`):** white-circle / grey-ring layer for `highway=rest_area` / `services` without an `hgv` tag — strictly separate from TIR counts, density warnings, and *Safe Pair*; auto-on in low-data corridors, toggleable elsewhere (`ES ~885`, `IT ~762`, `BG ~149`, `RS ~127`, `RO ~101` in OSM samples; `+1.4…+15 KB` gzip).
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
- **Run Group A (`FI → 30` countries!)** — brings Finland (`~93` TIR, `~906` rest areas, `~677` hotels, `16` Safe Pair).
- **Test `v0.2.74` on real iPhone & Android devices** (SOS circle taps, route-line taps, `🔍` Help drawer).
- **Next data upgrade (`v0.2.76`):** enable `trunk`-road rest areas in **`SE`, `EE`, `LV`, `LT`** (`SE` has `761` mapped rest areas, only `44` shown; `EE` & `LV` currently show `0`!).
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

# Architecture notes

How automotel.eu is built, and why. The five infrastructure modules described here are published in [showcase/](../showcase/) with tests and a [live demo](https://wlodrek.github.io/automotel-eu-hub/demo/). The planning core and the data pipeline stay private (see section 12).

## 1. Why the project exists (July 2026)
On **1 July 2026** the Mobility Package extended the EU driving and rest rules to light commercial vehicles, under Regulation (EU) 2020/1054, which amends Regulation (EC) No 561/2006 and Regulation (EU) No 165/2014:
- **Which vehicles:** vans over 2.5 t and up to 3.5 t used in **international transport or cabotage for hire or reward**.
- **What they need:** a second-generation smart tachograph and compliance with the EC 561/2006 driving and rest rules.

Overnight, many van operators and drivers needed answers that heavy-truck drivers had learned over years: where the shift ends, where it is legal and safe to stop, and where to sleep. Existing tools were built for 40-tonne trucks or for tourists.

| When | Milestone |
|---|---|
| July 2026 | Idea and first local builds, right after the rules took effect |
| 13 August 2026 | Domain registered, first public prototype online |
| November 2026 | Structured release history starts (v0.2.1) |
| December 2026 | **24 / 24 countries live (CH included)**, **6 languages**, **8-country driving bans (incl. CH night ban + GVW)**, **266 KB gzip first screen**, **8 static PL/DE SEO pages**, live **`/api/feedback`**, public hub |

## 2. Constraints that shaped everything
- **Zero backend.** The site is static files. Route state lives in the browser, and there is no account and no database of users. Running costs stay near zero, and there is nothing personal on a server to leak.
- **Privacy by design.** Location is used only in the browser. Shared links carry only the route. Analytics are cookie-free (Plausible). The report form sends nothing by itself.
- **Works on a phone in a truck cab.** Slow mobile networks, small screens and gloves all matter. The planner keeps working when the connection drops.

## 3. Front end: plain ES2015+, no framework, `266 KB` gzip first screen
- **Zero third-party front-end CDNs.** Leaflet `1.9.4`, the variable `Inter` font (`400–700`) and a trimmed icon font (`AM Icons`, 89 icons, ~9.5 KB) are all self-hosted in `assets/vendor/`.
- **Split languages & deferred catalogue (`v0.2.58`):** six separate dictionaries (`js/i18n/{en,pl,de,ru,ua,be}.js`, only the active `~12–15 KB` gzip loads at startup; all 6 remain cached offline by the service worker). The static hotel catalogue (`78 KB` gzip) loads after the first screen. First-screen own assets dropped **`584 → 266 KB` gzip (`−54 %`)**.
- **Zero-dependency deploy minification:** a small build script strips only comments, indentation, and blank lines while verifying AST equivalence — full JSDoc stays in source, stack traces stay readable, and only allow-listed files are published.
- **27+ modules** under `js/modules/` (including the 8-country driving-ban engine + `data/driving_bans.json`) plus a small orchestrator.
- **Static SEO guides (`v0.2.59–v0.2.60`):** 8 Polish & German HTML pages generated directly from the live datasets (`/pl/`, `/de/`, plus 3 topics × 2 languages) with self-canonical URLs, `hreflang`, and `BreadcrumbList`, kept separate from the offline app shell in `sw.js`.
- **Leaflet 1.9.4** draws the map, **OSRM** calculates the route, and **OpenStreetMap** services provide geocoding and points of interest.

## 4. Security model: strict CSP without inline code
- The page contains **no inline executable script, no `on*=` handler and no `style=` attribute**. The Content Security Policy allows scripts, styles and fonts strictly from `'self'` (plus privacy-friendly analytics `script-src` for Plausible) — zero external font, style or JS CDNs.
- **Event delegation** ([`dom_actions.js`](../showcase/src/dom_actions.js)) makes this possible:
  - one listener per event type sits on `document`;
  - elements name an action from a **frozen white list** (`data-click="switchMapLayer" data-arg="satellite"`);
  - arguments are typed (string, number, boolean, value, latitude/longitude), and invalid values are refused rather than passed on;
  - prototype keys such as `constructor` can never be called.
- **Escaping** ([`html_utils.js`](../showcase/src/html_utils.js)): every string from OpenStreetMap, shared links or user input passes `escapeHtml()` before it reaches markup.
- **No secrets in the client.** API keys never reach the browser. Data that needs a key is prepared server-side into static JSON.
- The printable route sheet uses a separate stylesheet. The tightened CSP Level 3 directives therefore need no `'unsafe-inline'`.

## 5. PWA and offline
- A **service worker** pre-caches the application shell. Every release changes one cache version, and a release tool updates every `?v=` reference consistently.
- **Seamless updates:** a new version is detected in the background and offered with an unobtrusive banner, so a driver never loses what they were typing.
- **Offline route copy:** the last route polyline is simplified with **Douglas–Peucker** down to a fixed number of vertices, always keeping start and finish, before it is stored locally. The planner can then still show the route after the connection drops.

## 6. Maps: thousands of points without thousands of DOM nodes
- Truck parkings, Safe Pair markers and "all corridor hotels" are drawn on **one shared `L.canvas` renderer** instead of one DOM marker each. Panning stays smooth on mid-range phones.
- On touch screens the canvas hit tolerance is widened, so a finger can hit a small dot.
- **Country borders** come from Natural Earth data, simplified at build time. The planner uses them to tell which country a point on the route is in.

## 7. Open-data pipeline (private repository)
The truck-parking and hotel layers are **not** queried live. They are built offline from raw OpenStreetMap extracts.
- **Source:** Geofabrik PBF extracts per country, filtered with `osmium-tool`. The output is a compact JSON file per country: parkings with capacity and access classification, hotels within walking distance, and hotels near motorway junctions.
- **Rotation:** 30 live countries (including `RS`, `MK`, `GR` with Serbian/Macedonian/ELOT 743 Greek → Latin transliteration, `NO` with `name:no` multilingual towns and winter-closure flags, `IE` sharing Geofabrik's `ireland-and-northern-ireland` extract with `UK` once, and `FI` with FI/SV Booking town lookup) in three groups (A, B, C), rebuilt in turn on a schedule (Monday and Thursday). Every country is refreshed roughly every ten days, without one giant job.
- **Robust downloads:** parallel downloads with HTTP range resume and checksum verification. A probe mode tests the sources in two minutes before a multi-hour run (the job limit is 4 hours).
- **Size budget:** every country file must stay within 1.5 MB gzip, and the whole motorway-hotel layer within 4 MB. The check runs before anything is written. A country over budget fails instead of shipping, so phones never download too much.
- **Review:** the result arrives as a pull request with a per-country summary: objects added and removed, file sizes and build time. The published index also records density per 1000 km² and a coverage flag for each country. Data never reaches production without review.

## 8. Live lookups that respect public services
- **Nominatim** (place search) is called through one page-wide FIFO queue ([`rate_limiter.js`](../showcase/src/rate_limiter.js)):
  - at most one request per second, as the usage policy asks;
  - a newer request cancels only older requests of its own **abort group**. A hotel search is superseded by the next tab switch, while geocoding the route's waypoints is never cancelled.
  - Requests carry only CORS-safelisted headers, so there are no preflight round-trips.
- **Overpass** (live hotel search):
  - On rate limiting, server errors, timeouts or network failures, the primary server is paused for three minutes and the same search step continues on a mirror at once. The pause is per host.
  - If every mirror fails, the result of the last successful step is kept.
  - Each pause sends an anonymous analytics event with only the host and the reason — never coordinates.

## 9. QR codes generated locally (ISO/IEC 18004)
Printed route sheets carry a QR code for the driver's link and one per overnight stop. [`qr_code.js`](../showcase/src/qr_code.js) generates them **in the browser**, so no third-party QR service ever sees a route:
- byte mode with UTF-8, versions 1–20, all four error-correction levels;
- Reed–Solomon over GF(256) with interleaved blocks;
- BCH-coded format and version information;
- all eight masks scored by the standard penalty rules.

The tests read every code back with an **independent decoder** that checks finder and timing patterns, both format copies, the version information and the Reed–Solomon syndromes of every block.

## 10. Driver waybill without a server
- A dispatcher sends a link like `https://automotel.eu/#waybill=v1:…`. The plan is carried in the URL **fragment**, which browsers never send to a server.
- On load, the fragment is read and **removed from the address bar** before analytics run.
- The link contains no names or plates unless the dispatcher typed them, and nothing is stored centrally.

## 11. Quality: tests that try to break the tests
- **Isolated parallel zones:** the private suite runs as 11 zones in separate processes, in parallel — **102 fast smoke tests** (run against both source **and** the minified deploy copy) and a regression suite of **1,164+ checks**.
- **Strict DOM:** UI tests run against a DOM built from the real `index.html`. Every `getElementById` or selector in the code must match an element that exists, so dead lookups fail the build.
- **Mutation testing on every release:** a small in-house tool applies 5–15 targeted code mutations (for example "accept a 4000-character line" or "forget the abort group"). Each mutation must make a named test fail; a surviving mutation means a missing assertion.
- **Six languages at 100 % key parity:** English, Polish, German, Russian, Ukrainian and Belarusian. A missing translation fails the build.
- **Version consistency:** one release number across HTML, service worker and docs, checked by a tool and a test.

## 12. What we deliberately do not publish
- **The planning core:** tachograph shift calculation (single driver and crew), selection of legal stopping points, TIR Safe Pair matching, corridor hotel selection and the fuel advisor.
- **Partner configuration and price tuning.**
- **The data pipeline and the generated data.**
- **Infrastructure and operations details.**

All client code is technically visible in a browser. The value of the product lies in the data pipeline, the tuning, the tests and the speed of iteration, and those stay private. The modules in [showcase/](../showcase/) are byte-identical to production, and you can verify that with the commands in [MANIFEST.md](../showcase/MANIFEST.md).

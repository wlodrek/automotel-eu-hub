<p align="center">
  <a href="https://automotel.eu/">
    <img src="assets/og-image.jpg" alt="AutoMotel EU — Hotels, parking and rest stops along your route across Europe" width="100%">
  </a>
</p>

<h1 align="center">
  <img src="assets/logo.svg" alt="" width="34" align="absmiddle">&nbsp; AutoMotel EU · AuraTIR
</h1>

<p align="center">
  <strong>Find hotels, parking and rest stops along your actual road route in Europe.</strong><br>
  Built for everyone — <b>car, motorbike, camper, 3.5 t van &amp; truck</b> — with pro <b>EC 561/2006</b> tachograph &amp; TIR tools.<br>
  Free · No sign-up · 7 languages · Offline-ready PWA · 100 % self-hosted frontend
</p>

<p align="center">
  <a href="https://automotel.eu/"><img src="https://img.shields.io/badge/Live-automotel.eu-6d28d9?style=flat-square" alt="Live site"></a>
  <a href="https://auratir.com/"><img src="https://img.shields.io/badge/Alias-auratir.com-f59e0b?style=flat-square" alt="AuraTIR alias"></a>
  <a href="https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml"><img src="https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml/badge.svg?style=flat-square" alt="showcase-ci"></a>
  <a href="https://github.com/wlodrek/automotel-eu-hub/actions/workflows/leak-guard.yml"><img src="https://github.com/wlodrek/automotel-eu-hub/actions/workflows/leak-guard.yml/badge.svg?style=flat-square" alt="Leak guard"></a>
  <img src="https://img.shields.io/badge/Countries-34%20live-2563eb?style=flat-square" alt="34 countries live">
  <img src="https://img.shields.io/badge/Languages-EN%20%C2%B7%20PL%20%C2%B7%20DE%20%C2%B7%20RU%20%C2%B7%20UK%20%C2%B7%20BE%20%C2%B7%20ES-0f766e?style=flat-square" alt="7 languages">
  <img src="https://img.shields.io/badge/Tests-1%2C360%2B%20checks%20(121%20smoke)-16a34a?style=flat-square" alt="Tests">
</p>

<p align="center">
  <a href="https://automotel.eu/"><b>Open planner</b></a> ·
  <a href="docs/scenarios.md"><b>Worked scenarios</b></a> ·
  <a href="docs/countries.md"><b>Country coverage</b></a> ·
  <a href="docs/architecture.md"><b>Architecture</b></a> ·
  <a href="showcase/"><b>Public code showcase</b></a> ·
  <a href="https://wlodrek.github.io/automotel-eu-hub/demo/"><b>Live showcase demo</b></a>
</p>

---

## Latest highlights (`v0.2.54 → v0.2.82`, December 2026 – January 2027)

| Release | Highlight |
|---|---|
| **`PR #14`** | **34 European countries live (`ME` & `AL`!):** **`ME` (Montenegro):** `3` TIR, `14` rest areas, `161` hotels (`160` trunk); **`AL` (Albania):** `3` TIR, `29` rest areas, `1` *Safe Pair*, `428` hotels (`254` trunk). Fast **`90 MB`** build (`3m 15s`, green in CI)! Totals: **`10,586` TIR · `2,307` Safe Pair · `72,259` exit/trunk hotels · `6,951` rest areas (`34 / 34` countries, `0` outside `bbox`!)**. Exit-hotel gzip: `2,129 / 4,096 KB` (`52.0 %`). |
| **`v0.2.82`** | **Español — the 7th language:** the entire interface, PDF route sheet, 20 help scenarios, and glossary in Spanish (also offline), with accent-free help search (*tacografo* finds *tacógrafo*). Try **[automotel.eu/?lang=es](https://automotel.eu/?lang=es)**! Also rejects unknown/comma-separated build arguments (`ME,AL` → `ME AL`) before downloads. `showcase/src/feedback_report.js` synced. **`121/121` smoke · `1,360/1,360` full!** |
| **`v0.2.81` + `PR #13`** | **32 European countries live (`TR` + `SE/EE/LV/LT` upgrade!) + `ME` & `AL` prepared:** **`TR`** published (**`51` TIR, `385` rest areas, `7` Safe Pair, `2,477` hotels** incl. `1,207` trunk!); **`SE` RA `44 → 445`**, **`LT` `18 → 93`**, **`LV` `0 → 43`**, **`EE` `0 → 14` (+ TIR `27 → 40`, hotels `13 → 104`)**! Crossed **`70,000` hotels (`71,670`)**: **`10,580` TIR · `2,306` Safe Pair · `6,908` rest areas (`32 / 32` countries, `0` outside `bbox`!)**. **`v0.2.81`** prepares **`ME` & `AL`** (`~588` hotels, `~43` RA, `1`/`3` TIR — live next fast `90 MB` build!) + drops `"Airbnb"` & closed rest areas. **`120/120` smoke · `1,182/1,182` full!** |
| **`v0.2.80`** | **Booking reminder for Turkey:** hotel cards, map popups, *TIR Safe Pair*, empty lists, zone search, and direct routes tell you to book Turkish hotels on Booking.com before you enter the country (6 languages, `BG`/`GR` clean). **`119/119` smoke · `1,181/1,181` full!** |
| **`v0.2.79` + `PR #12`** | **31 European countries live (`BA`!) + `401` rest areas restored + Turkey (`TR`) prepared:** **`BA`** published (**`4` TIR, `50` rest areas, `420` hotels** incl. `319` trunk); **`index.json` `bbox` fix confirmed (`0 / 6,017` rest areas outside!)**. Totals: **`10,481` TIR · `2,290` Safe Pair · `68,537` exit/trunk hotels · `6,017` rest areas (`29` countries)**! **`v0.2.79`** prepares **`TR`** (whole country, Group C, `~49` TIR, `~386` RA, `~2,470` hotels) + Help reminder to book Turkish hotels on Booking.com before crossing the border. **`118/118` smoke · `1,180/1,180` full!** |
| **`v0.2.78`** | **Help search shows its active filter:** the query, the number of matching sections, and a **Reset** button stay above the text on phones and desktops — no more blank-looking tabs when the mobile search bar is folded away. A tab without matches names itself and links to tabs that have them (plus *Quick answers* on phones); desktop results no longer squeeze the guide out on shorter laptop screens. `showcase/src/dom_actions.js` synced (`resetHelpSearch`). **`117/117` smoke · `1,179/1,179` full!** |
| **`v0.2.77`** | **Bosnia and Herzegovina (`BA`) prepared, missing rest areas fixed:** about `410` hotels and `50` rest areas expected with the first build (`Group B`, `164 MB`); `30` countries stay live until then. **`401` published rest areas** far from truck parkings return to the map with the next data build (`GR`, `RO`, `IT`, `FI`, `HR`). Border crossings and private flats are left out. **`116/116` smoke · `1,178/1,178` full!** |
| **`v0.2.76` + `PR #11`** | **30 European countries live (Finland `FI`!) + Nordics/Baltics main-road upgrade:** **`FI`** published (**`103` TIR**, **`909` rest areas — `#1` in Europe!**, `16` Safe Pair, **`689` hotels** incl. `280` trunk!). **`v0.2.76`** enables `trunk` (+ `primary` in `SE`, `LV`, `LT`) rest areas & `trunk` hotels in **`SE, EE, LV, LT`** (samples: **`SE` RA `43 → 422`**, **`LT` `16 → 90`**, **`LV` `0 → 42`**, **`EE` `0 → 14`**, **`EE` hotels `13 → 102`**!) and reads `truck=*` like `hgv=*` (`EE` TIR `26 → 39`!). Totals: **`10,458` TIR · `2,284` Safe Pair · `68,119` exit/trunk hotels · `5,969` rest areas (`28` countries)**! **`115/115` smoke · `1,177/1,177` full!** |
| **`PR #10` (Group B live!)** | **29 countries live — ALL 3 rotation groups cleaned & upgraded (`5,060` rest areas!)**: publishes **Ireland (`IE`: `15` TIR, `7` Safe Pair, `60` rest areas, `864` hotels incl. `265` trunk)** via shared `422 MB` download with `UK` (zero dupes, `cached`!), plus **`v0.2.67–v0.2.73` WC/showers & locked-yard cleanup across Group B**: `FR 3,195 → 3,043` (`2,111` WC, `279` showers, `231` rest areas), `NL 253 → 217` (`219` RA), `BE 252 → 240` (`56` RA), `UK 232 → 211` (`141` WC, `101` showers, `62` RA), `LU 22 → 18` (`4` RA). Totals: **`10,354` TIR · `2,269` Safe Pair · `67,436` exit/trunk hotels · `5,060` rest areas (`27` countries)**! |
| **`v0.2.75`** | **Finland (`FI`) pipeline ready (`30` countries queued!) + `Test 56` corridor-bbox fix:** Group A (`0.78 GB` incl. Åland — balanced `A 10.2 / B 10.0 / C 10.1 GB`), **`trunk` hotels & rest areas + `primary` rest areas ON** (`+237`, `91` north of `65°`!), smart **FI/SV Booking town lookup** (`Pargas`, `Mariehamn` vs `Pietarsaari`, `Tammisaari`), live EU fuel + `2.42 / 2.08 €/l` fallback (`~93` TIR, `~906` rest areas, `~677` hotels, `16` Safe Pair expected!). Also fixes `Test 56` / `sos_point` to compare against `corridorBbox` (unblocking Group B + `IE`) and upgrades `simulate_countries.js` to drop extreme edge objects! **`114/114` smoke · `1,176/1,176` full!** |
| **`v0.2.74`** | **3 mobile UX fixes (real phone testing!):** **SOS red circle, route line, night zone & shifted corridor line no longer steal taps** (`0/6 → 6/6` under SOS circle, `0/8 → 8/8` on route/window, `0/3 → 3/3` on rest areas over the line — empty route still moves slider!); **collapsible `48 px` Help header on phones (`≤ 768px`)** expands tabs, search, chips & articles over the text via `🔍` (**`312 → 760 px` reading height, `90 %`!**, landscape `40 → 324 px`, active-filter dot, desktop unchanged); stale `1,500 → 6,000` hotel-dot hint fixed ×6. `showcase/src/dom_actions.js` synced (`toggleHelpNav`) |
| **`v0.2.73`** | **Ireland (`IE`) pipeline ready (`29` countries queued!) + closed/unnamed hotel cleanup:** Group B alongside `UK` — **zero duplicates** (`GB-NIR` vs `ISO3166-1=IE`), **single shared Geofabrik download** (`422 MB` fetched once, deleted after both countries finish!), `trunk` hotels & rest areas ON (`+265` / `+22` for Kerry, Mayo & Donegal), `UK` Booking targeting, live EU fuel + `1.84 / 1.67 €/l` fallback (`~15` TIR, `~61` rest areas, `~864` hotels, `7` Safe Pair expected!). Also drops closed-by-title & generic unnamed hotels (`-24` in current DB). **`112/112` smoke · `1,174/1,174` full!** |
| **`PR #9` (Group C live!)** | **28 countries live — crossed `10,000` TIR parkings!** Publishes **Norway (`NO`: `1,075` TIR, `193` snow-closure flags, `97` Safe Pair, `792` hotels, `280` rest areas)**, **Greece (`GR`: `19` TIR, `873` exit hotels, `368` rest areas)**, and **North Macedonia (`MK`: `14` TIR, `136` exit hotels, `9` *Trucks only*)** + `v0.2.67–v0.2.72` toilets, showers & locked-yard cleanup across Group C (`IT 502 → 479`, `ES 125 → 117`, `HU 139 → 117`, `SK 116 → 104`, `SE 204 → 195`…). Totals: **`10,564` TIR · `2,334` Safe Pair · `66,532` exit/trunk hotels · `4,428` rest areas (`21` countries)**! |
| **`v0.2.72` + PR #8** | **Norway (`NO`) pipeline ready + `PR #8` cleans `407` locked Group A yards:** `NO` in Group C (`5` extracts, `1.38 GB`, excl. Svalbard, `trunk` hotels & rest areas ON), **new *"May close in snow"* badge**, `name:no` multilingual towns (`Karasjok`), live SSB fuel (`2.50 / 2.21 €/l`). **`PR #8`** live: `DE 2,943 → 2,673`, `PL 804 → 734`, `AT 358 → 324`, `CZ 184 → 159`, `CH 111 → 103` |
| **`v0.2.71`** | **Greece (`GR`) ready — completes the `HU → RS → MK → GR` corridor (`27` countries queued!):** Group C (`greece` `344 MB`, whole country incl. islands, `trunk` rest areas ON for the 45 km A1 border stretch, `CEE` Booking, fallback fuel `1.79 / 1.89 €/l` alongside live EU prices), **ELOT 743** Greek → Latin transliteration (`name:el-Latn → name:en → int_name →` translit; towns `Athina`/`Patra`), refugee camps & nursing homes excluded from hotels, **`110/110` smoke tests milestone!** (`~17` TIR, `~367` rest areas, `~873` exit hotels, `2` Safe Pair expected) |
| **`v0.2.70`** | **No more locked company gates in TIR parkings:** single `truckParkingAccess` rule shared between builder & client removes `private` / `permit` / `delivery` / `destination` yards (`DE 2,941 → 2,657`, `PL 804 → 736`, `FR 3,195 → 3,037`, `IT 502 → 474`, `ES 125 → 115`, `RS 15 → 12` — only `3 %` of `private` lots sit on motorway rest areas!) and closed sites; explicitly labels **Customers only** and **Trucks only** (`access=no` + `hgv=yes|designated|only`) in popups, legend & *Safe Pair*. Private yards no longer hide nearby rest areas |
| **`v0.2.69`** | **North Macedonia (`MK`) pipeline ready + `hgv=only` fix:** adds `MK` to Group C (`macedonia` extract, `1.42 / 1.39 €/l` ref fuel, `CEE` Booking, `name:mk-Latn → name:en → int_name →` translit with `ѓ→gj, ќ→kj, ѕ→dz`; `~13` TIR, `~136` exit hotels expected) and fixes `hgv=only` classification across Europe (excluding `private`/`permit` yards — `MK` jumped `4 → 13`, `DE +21`, `PL +5`, `RS +2`, `ES +2`!). Help examples → `NO, GR` |
| **`v0.2.68` + PR #6** | **25 countries live (`RS`!) + `3,088` unconfirmed rest areas + enclosing rest-area toilets/showers:** Serbia (`RS`: `15` TIR, `12` Safe Pair, `318` exit hotels, `128` rest areas) & `RO` `529` rest areas live! Icon legend ×6 clarifies *"on site or within 150 m"*, and TIR parkings inside `rest_area` / `services` outlines inherit WC/shower (and `toilets=no` — `DE` WC **`1,459 → 1,728`**, shower `328 → 414` in samples!) |
| **`v0.2.67`** | **Nearby standalone toilets & showers (`≤ 150 m`):** links separate OpenStreetMap `amenity=toilets` / `amenity=shower` objects to TIR parkings & rest areas — excluding closed/private/seasonal spots and skipping objects across a motorway! Sample jumps on TIR parkings: **`PL` WC `4 → 292 / 782` (shower `1 → 77`)**, **`ES` `2 → 14 / 126`**, **`RO` `0 → 7 / 50`**; rest-area WC up too (`ES 186 → 234`, `PL 127 → 169`, `RO 81 → 86`) |
| **`v0.2.66`** | **Honest parking popup badges, icon legend, `RO` `trunk` rest areas & *"Trucks park here?"* reporting:** distinguishes **WC**, **No toilet**, **Toilet not marked**, and **Amenities not marked** on white popups (now live for `7,338 / 9,929` unannotated TIR parkings!), adds a **What do the icons mean?** modal, enables Romania `trunk`-road rest areas (`101 → ~518`, repair shops filtered), and adds ***"Trucks park here? Report"*** via `/api/feedback` (syncs `dom_actions.js` & `feedback_report.js` in `showcase/`) |
| **`v0.2.65`** | **Unconfirmed motorway rest areas (white circle, grey ring):** surfaces `highway=rest_area` / `services` without any `hgv` tag separately from TIR parkings, density counts, and *Safe Pair* — auto-on in low-data corridors, toggle button elsewhere (`ES ~885`, `IT ~762`, `DE ~309`, `FR ~228`, `PL ~223`, `BG ~149`, `RS ~127`, `RO ~101` in OSM samples; `+1.4…+15 KB` gzip, first screen `271 KB` gzip). `showcase/src/dom_actions.js` synced |
| **`v0.2.64`** | **Serbia (`RS`) pipeline ready (Group C, `HU → BG / GR` corridor):** automated **Serbian Cyrillic → Latin** transliteration (prefers `name:sr-Latn`, preserves non-Serbian Cyrillic untouched), capped reference fuel prices (`1.92 / 1.59 €/l`), `CEE` Booking targeting, honest low-coverage warning (`~0.17 / 1,000 km²`), Kosovo excluded (`XK`), and updated help examples (`NO, MK`). First GitHub Actions data build queued (`~318` exit hotels expected) |
| **`v0.2.63`** | **German federal-state regional holiday precision:** lazy `15.7 KB` gzip borders for all **16 German states** — regional holidays (*Fronleichnam*, *Reformationstag*, *Allerheiligen*) warn only when your route actually enters that state (e.g. *Berlin → Leipzig* clear, *Berlin → Munich* warns entering Bavaria!) |
| **`v0.2.62` + PR #5** | **All `24 / 24` planned European countries live!** Added Switzerland (`CH`: `111` TIR, `50` Safe Pair, `1,863` exit hotels) + fresh Group A rebuild (`64,346` exit hotels, `9,929` TIR) + automated country-count sync in data PRs |
| **`v0.2.61`** | **One-tap *"Depart at … — no bans"* button** beside driving-ban warnings (`≤ 72 h` search, shifts the full EC 561 plan cleanly, stricter checks on `FR` pending / regional / `CH` conditional dates, names checked countries; **`100/100` smoke tests milestone!**) |
| **`v0.2.60`** | **Switzerland (`CH`) driving bans** (`3.5 t`, Sundays/holidays `00:00–24:00`, **every night `22:00–05:00`**) + **permitted weight (`GVW`) selector** in B2B Fleet (`PL 12 t`, `DE/AT/FR/IT/CZ/HU 7.5 t`) |
| **`v0.2.59`** | **8 static PL & DE SEO pages** built from live datasets (`/pl/`, `/de/`, 3 guides × 2 languages), clean `sitemap.xml` (`9` URLs, zero `?lang=` duplicates), offline app-shell fix & strict `404` |
| **`v0.2.58`** | **54 % lighter first screen (`584 → 266 KB` gzip):** single-language loading (`js/i18n/*`), deferred `hotels_data.js` (`78 KB`), AST-verified deploy minification |
| **`v0.2.57`** | **7-country driving-ban calendar (format 2):** added `FR`, `IT`, `CZ`, `PL`, `HU` with seasonal/eve windows & honest *"check"* flags for unpublished `FR` `2027` Saturdays |
| **`v0.2.56`** | **In-app `/api/feedback` reporting** (no GitHub/mail app needed), **No parking** type with opt-in coordinates, zero IP logs, **Copy** / `mailto:` / GitHub fallbacks |
| **`v0.2.55`** | **DE & AT driving bans** (incl. Germany's commercial `3.5 t` van + trailer rule) + **`±50 km` full-density hotel window** around the selected overnight stop |
| **`v0.2.54`** | **`6,000` full-route hotel dots** (evenly sampled end-to-end on mega-routes) + **14× faster** viewport-placed route labels |

See the full user-facing history in **[CHANGELOG.md](CHANGELOG.md)** and upcoming plans in **[ROADMAP.md](ROADMAP.md)**.

---

## Why this project exists (July 2026)

On **1 July 2026**, the EU Mobility Package (Regulation (EU) 2020/1054) extended Regulation (EC) No 561/2006 driving and rest rules to **light commercial vehicles over 2.5 t and up to 3.5 t** used in international transport or cabotage for hire or reward (requiring a second-generation smart tachograph). Domestic runs and own-account transport are outside that rule; heavy trucks over 3.5 t were already covered.

Existing tools were split between 40-tonne fleet software and tourist hotel maps — leaving everyday drivers, van operators, campers, bikers and dispatchers juggling half a dozen tabs just to pick one sensible stop near the motorway.

| When | Milestone |
|---|---|
| **July 2026** | Idea and first local prototypes right after the 1 July 2026 EU rules took effect |
| **13 August 2026** | Domain registered and first public prototype online |
| **November 2026** | Structured releases (`v0.2.1`), modular JS architecture, multi-country OSM data |
| **December 2026** | **All 24 / 24 planned European countries live**, **8-country bans + `GVW`**, **6 languages**, **`266 KB` gzip first screen**, **8 PL/DE SEO pages**, live **`/api/feedback`**, honest popup badges |
| **January 2027** | **34 countries live (`RS`, `MK`, `GR`, `NO`, `IE`, `FI`, `BA`, `TR`, `ME`, `AL`!)**, **`10,586` TIR parkings**, **`6,951` unconfirmed rest areas (`34 / 34` countries, `0` outside `bbox`!)**, **`72,259` exit/trunk hotels**, **7 languages (incl. `ES`)**; French (`FR`) prepared next! |

> **One brand, one symbol:** The sunset-to-night teardrop pin combines **location on your route** (pin), **overnight rest** (sleeping figure), and **driving from dusk into night** (gradient).

---

## Live OpenStreetMap coverage at a glance

Built offline from OpenStreetMap (© OpenStreetMap contributors, ODbL 1.0) — **not** guessed or hardcoded, and refreshed continuously:

| Dataset (January 2027) | Live total | Notes |
|---|---:|---|
| **Published European countries** | **34** | **All 34 prepared countries live (`ME` & `AL` added in `PR #14`!)** |
| **TIR truck parkings** | **10,586** | Split dataset — cars, bikes & campers never download it (all 3 groups cleaned of locked yards!) |
| **Walkable hotels near TIR parkings** | **2,307** | Matched into **TIR Safe Pair** (parking + hotel on foot) |
| **Unconfirmed motorway rest areas** | **6,951** | Live across **`34 / 34` countries** (**`0` outside `bbox`!**); separate from TIR counts |
| **Motorway-exit & trunk-road hotels** | **72,259** | Along **65,889** analyzed motorway junctions (+ **`4,427` trunk/primary** hotels) |
| **Open surface parking lots checked** | **3,597,601** | Used to verify `VAN` / camper surface parking (excludes underground / low-height lots) |

See the full per-country breakdown and coverage warnings in **[docs/countries.md](docs/countries.md)**.

---

## How it works (user flow)

```mermaid
flowchart LR
    Start["Open automotel.eu\n(no account, works offline)"] --> Mode{"Choose mode"}

    Mode --> Trip["Road Trip\n(Car · Motorbike · Camper)"]
    Mode --> Fleet["B2B Fleet\n(Truck · 3.5 t Van)"]

    Trip --> TSub["Full Route  |  Hotels Near Me (GPS / Map)"]
    Fleet --> FSub["Full Route  |  Shift in Progress  |  SOS Tacho"]

    TSub --> Plan["Calculate route\n& interactive corridor map"]
    FSub --> Plan

    Plan --> Stops["Explore rest window\n• Overnight slider & density strip\n• Exit hotels / TIR parkings / Safe Pair\n• Night-arrival (< 05:00) smart date\n• Cross-border fuel advice"]

    Stops --> Act{"Next action"}
    Act --> Book["Check live prices\non Booking.com"]
    Act --> Pin["📌 Pin chosen stays\n→ Google Maps route"]
    Act --> Dispatch["#waybill=v1: link\n+ Printable PDF & local QR"]
    Act --> Offline["Offline route copy\n(available without signal)"]
```

---

## Dual modes & complete feature guide

### 1. For every road traveller (**Road Trip** mode)
- **Vehicles:** Car, Motorbike, Camper / RV — each uses matching filters (e.g. open surface parking / height awareness for campers, *Moto Safe Parking* highlight for motorbikes).
- **Route-first hotel discovery:** Real hotels, motels, and guesthouses directly along your route corridor and near motorway exits — **64,346** mapped exit/trunk-road properties across **24** countries, plus on-demand live OpenStreetMap search.
- **Direct same-day routes:** Short trips show *"Direct Route — no overnight rest required"* with a destination search option.
- **Overnight slider + density strip:** Drag along the entire route to preview where hotels cluster and spot empty stretches before committing to a stop.
- **Hotels Near Me (GPS or Map point):** Pick your device GPS or click any point on the map (one-shot pick mode — after placing the pin, you can click hotels and parkings normally), pick a **10–60 min** radius, and see the nearest verified options.
- **📌 Pinned stays → Google Maps:** Pin one hotel per night from cards, popups, or the slider, then export your multi-stop route or today's leg straight to Google Maps.
- **Night-arrival protection (`00:00–04:59`):** If your ETA falls after midnight, Booking.com check-in automatically shifts to the **previous night** with a clear explanation note.
- **Transparent country estimates (opt-in):** Off by default inside **⚙ View**. When enabled, clearly labelled as **indicative country-level ranges** — never fake live prices. Live availability and final prices are always on Booking.com.

### 2. For professional drivers & dispatchers (**B2B Fleet** mode)
- **EC 561/2006 shift engine:**
  - Standard single-driver shifts (`4.5 h → 45 min break → 4.5 h`, `9 h` daily driving; optional `10 h` quota max **2×/week**, automatically reverting to `9 h` on shift #3+).
  - Short `4.5 h` shifts for express runs.
  - **Two-driver crew mode (Art. 8.5):** `30 h` window, `9 h` daily rest per driver, `18–20 h` driving.
  - **45 h weekly rest outside the cab** warning after 6 consecutive daily shifts.
  - **Shift-in-progress spread warning (`13 / 15 / 21 h`):** warns if a long pause pushes the shift past legal spread limits without silently altering the stop calculation.
  - **8-country truck driving-ban warnings + permitted weight + clean departure (`v0.2.60–v0.2.61`, format 3):** Checks your actual route countries, shift hours, breaks, **and permitted vehicle weight (`GVW`)** against an offline `2026–2027` calendar for **`DE`, `AT`, `CH`, `FR`, `IT`, `CZ`, `PL`, and `HU`**:
    - **One-tap *"Depart at … — no bans"*:** Finds the earliest ban-free departure within **`72 h`**, shifts the entire EC 561 schedule cleanly, and recalculates the route. Stricter than the warning banner (`FR` unpublished Saturdays are blocked end-to-end; regional & conditional bans count as banned); lists the exact checked countries if transit countries lack a calendar; hidden in *Shift in Progress*, *Road Trip*, *SOS*, and offline copies.
    - **Per-country weight thresholds:** **`CH` `3.5 t`** (plus **nightly `22:00–05:00` ban**), **`PL` `12 t`**, **`DE / AT / FR / IT / CZ / HU` `7.5 t`**. Trailer rules match each country's law (e.g. `DE` commercial goods vehicle + any trailer; `CH` notes articulated/heavy trailer conditions).
    - **Exact German state borders (`v0.2.63`):** lazy-loaded **`15.7 KB` gzip** Natural Earth borders for all 16 German states ensure *Fronleichnam*, *Reformationstag*, and *Allerheiligen* trigger only on routes entering those states at that hour (with graceful fallback if borders fail to load).
    - **Honest scope:** cantonal (`CH`) and regional (`FR`) holidays are tagged; unpublished `FR` `2027` Saturdays show *"check"*; dates outside `validFrom–validTo` show *"no calendar data"*. Private **Road Trip** mode is untouched.
  - **Overnight focus window (`±50 km`):** On mega-routes with more than `6,000` mapped exit hotels, the planner draws **100 % of hotels within `±50 km`** around your selected overnight slider stop and evenly samples the rest of the corridor.
  - **3.5 t Van rules:** distinguishes domestic runs vs international / cabotage EC 561 scope (including Germany's FPersV note) and highlights **open surface parking (`VAN`)**.
- **Split TIR parking layer & Safe Pair:**
  - Truck routes load **9,929** classified TIR parkings (`designated` / `allowed`, capacity where mapped) along the corridor — including across country borders in SOS mode.
  - **TIR Safe Pair** links truck parkings with hotels within walking distance (**Class A ≤ 150 m**, **Class B ≤ 700 m**) — both along route stops and around SOS points.
  - Sparse or unmapped countries (`CH`, `IT`, `ES`, or outside the 23 published countries) display **honest coverage notices** rather than inventing results.
- **Dispatcher / Driver roles:** Switch interface density with one click — dispatchers see planning controls, drivers get a focused cab-ready view.
- **Serverless `#waybill=v1:` links & offline PDF with QR:** Share a route plan in the URL fragment (never sent to any server). Generate printable A4 PDF route sheets with **locally generated ISO/IEC 18004 QR codes** for both the full waybill and every individual overnight GPS stop.
- **Cross-border fuel savings advisor:** Compares diesel (`ON`) and petrol (`Pb95`) prices across countries along the route (using realistic bounds and comparable sources) and highlights worthwhile border refuel stops.
- **Honest vehicle-profile note:** Explicitly reminds truck and camper drivers that car routing does not cover height, weight, or truck-ban restrictions — always verify with road signs and a truck sat-nav.

### How cross-border fuel savings are calculated
1. **Route country detection:** As your route crosses European borders, the planner identifies each consecutive country using simplified border polygons.
2. **Comparable price check:** It compares **diesel (`ON`)** or **petrol (`Pb95`)** reference prices between neighbouring countries — only when sources are comparable and prices fall within realistic European plausibility bounds (outliers are discarded, never guessed).
3. **Estimated savings & border marker:** When the price difference between two consecutive countries is significant, the planner estimates savings for a standard tank size matching your vehicle class (car, camper, van, or heavy truck), places an interactive **⛽ border marker** on the map, shows a savings card in the sidebar, and includes the advice in the printable PDF route sheet.
4. **Honesty note:** Shown figures are country-level reference prices refreshed regularly — actual station prices (especially on motorways) vary locally, so always check the price board before refuelling.

### 3. Map, mobile UX, privacy & offline reliability
- **Three map layers:** Roads (OpenStreetMap), Dark Logistics (night cab mode to reduce glare), and Satellite — plus a layer legend (**ⓘ**) and **26 px** compact zoom buttons with **44 px** touch targets.
- **Modular **⚙ View** panel (Flightradar-style):** Toggle **15 widgets** with logical dependency rules, **Simple / Pro / Custom** presets, and chips showing hidden active settings.
- **Mobile-first map control:** Draggable map/panel divider (**25 / 40 / 60 %**) with a **🔒 lock toggle**, auto-fit route framing, floating Full Map button, and **Back** button support.
- **Shared Canvas rendering:** Thousands of parking and exit-hotel dots render smoothly on mid-range phones with expanded touch hitboxes.
- **Offline-first PWA:** Service worker caches the app shell; country data lives in a separate persistent cache across releases with retry + **Retry** button on flaky mobile networks; the last route is preserved locally (Douglas–Peucker simplified copy).
- **100 % self-hosted frontend & strict CSP:** Leaflet `1.9.4`, variable `Inter` (`400–700`), and trimmed `AM Icons` (`89` icons, `~9.5 KB`) are all self-hosted — zero third-party font/style/JS CDNs, no inline scripts, cookie-free analytics.
- **7 languages at 100 % key parity:** English, Polish, German, Russian, Ukrainian, Belarusian (*Мапа*), Spanish, with **12 B2B + 8 Road Trip** built-in help scenarios, live search (accent-insensitive for Spanish), and **21 glossary entries**.
- **Fast first load (`584 → 266 KB` gzip, `−54 %`):** only the active language dictionary (`~12–15 KB` gzip) loads at startup (all 7 cached for offline), the static hotel catalogue (`78 KB` gzip) loads after the first screen, and deployments strip comments/whitespace with AST-verified parity while keeping full readable source code and JSDoc intact.
- **Clean landing URLs, static SEO pages & Search Console hygiene:** Clean `https://automotel.eu/` plus **8 static Polish & German pages** (`/pl/`, `/de/`, plus 3 topics × 2 languages built from live datasets: 2.5–3.5 t van tachograph, DE/FR TIR parkings, 8-country truck bans), clean `sitemap.xml` (`9` self-canonical URLs, zero `?lang=` duplicates), `robots.txt` (`Disallow: /cdn-cgi/`), `hreflang`, `BreadcrumbList`, and `noindex` on shared route links.

---

## Automated map-data rebuild pipeline (high-level overview)

Rather than hammering public APIs on every search, the planner runs on **pre-built, per-country datasets** refreshed continuously by an automated pipeline. *(The build scripts and tuning parameters stay in the private repository; the process itself is transparent:)*

```mermaid
flowchart LR
    Sched["Scheduled rotation\nMon & Thu (A → B → C)"] --> Fetch["Fresh OpenStreetMap\ncountry extracts\n(verified downloads)"]
    Fetch --> Split["Split per country:\n• TIR parkings + Safe Pair\n• Exit & trunk-road hotels\n• Open surface lots (VAN)"]
    Split --> Guard["Quality & size budget\n(carry-over unchanged files,\nper-country diff summary)"]
    Guard --> PR["Automated review PR\n+ regression tests"]
    PR --> Live["Published to planner\n(~10-day cycle per country)"]
```

- **Why split files?** Trucks fetch compact parking data (`~627 KB` gzip for all 23 countries combined); cars, motorbikes and campers fetch only exit/trunk-road hotels without truck-parking overhead.
- **Why carry-over?** If a country has no OpenStreetMap changes, its file keeps the exact same bytes and cache version — returning users re-download **nothing**.
- **Ongoing work:** all **24** initially planned European countries are now live (`CH` published `31 Dec 2026`); expansion to additional European countries continues next (`RS`, `NO`, `GR`, `IE`, `FI`, `BA`, `TR`), followed by a separate North America stage on AuraTIR.

---

## Public vs private repositories

| Component | Where | Why |
|---|---|---|
| **Product docs, scenarios, roadmap & changelog** | **This public hub** (`CC BY-NC-ND 4.0`) | Transparent product handbook, issue tracker, and public history |
| **5 verified production JS modules + tests + live demo** | **[showcase/](showcase/)** (`MIT`) | Byte-identical to production (`SHA-256` checked in [MANIFEST.md](showcase/MANIFEST.md)) |
| **Planning core** (tachograph shifts, Safe Pair, fuel advisor, corridor selection, monetization) | Private repository | Core product logic & partner integration |
| **Data pipeline & generated country files** | Private repository | Download automation, classification tuning, and build budgets |
| **Server / operations config** | Private | Security & infrastructure hygiene |

### Try the open-source showcase modules live
Five self-contained production modules are MIT-licensed with unit tests and a **[live demo](https://wlodrek.github.io/automotel-eu-hub/demo/)**:
- `qr_code.js` — pure JS ISO/IEC 18004 QR generator (UTF-8, versions 1–20, Reed–Solomon, independent test decoder)
- `dom_actions.js` — CSP-strict typed event delegation with a frozen action allow-list
- `html_utils.js` — context-safe HTML escaping for OSM / link / user strings
- `rate_limiter.js` — 1 req/s FIFO queue with abort groups for polite public API access
- `feedback_report.js` — transparent, user-reviewed bug/idea report builder

---

## Documentation map

| Document | What it covers |
|---|---|
| **[docs/scenarios.md](docs/scenarios.md)** | Six worked step-by-step walkthroughs (car/bike, night arrival, 3.5 t van, crew + SOS, waybill PDF, direct route) |
| **[docs/site-map.md](docs/site-map.md)** | Every screen, tab, toggle and button of the planner in one page |
| **[docs/countries.md](docs/countries.md)** | Live 23-country dataset totals, rotation groups, coverage flags & expansion notes |
| **[docs/architecture.md](docs/architecture.md)** | Engineering deep-dive: zero-framework JS, CSP, Canvas maps, offline PWA, testing & mutation checks |
| **[docs/eli5.md](docs/eli5.md)** | EU driving & rest rules (EC 561/2006) explained simply |
| **[docs/privacy.md](docs/privacy.md)** | What stays in your browser, what is never collected, analytics & affiliate transparency |
| **[docs/faq.md](docs/faq.md)** | Frequently asked questions |
| **[ROADMAP.md](ROADMAP.md)** | Planned improvements (lazy loading, Google Play app, hitchhiking mode, routing server, North America) |
| **[CHANGELOG.md](CHANGELOG.md)** | User-facing release history |
| **[SECURITY.md](SECURITY.md)** | Private vulnerability reporting |

---

## Report a bug, suggest an idea, or fix map data

- **In the planner:** tap **Report / Idea** in the footer or Contact window — send directly via the privacy-first `/api/feedback` endpoint (with **No parking** reports and optional opt-in map-centre coordinates at zoom `≥ 11`, never sent to GitHub), or fall back to **Copy**, e-mail, or a quiet link to this hub.
- **Here on GitHub:** **[open an issue](https://github.com/wlodrek/automotel-eu-hub/issues/new/choose)** (*Bug report*, *Idea*, or *Data issue*) in any of the 7 supported languages.
- **Privately:** **support@automotel.eu** (for personal data or security topics — please never post names, phone numbers, plates, home addresses, or private GPS coordinates in public issues).

## Licence

Documentation in this hub is licensed under [CC BY-NC-ND 4.0](LICENSE). Code in [showcase/](showcase/) is licensed under [MIT](showcase/LICENSE). "AutoMotel EU" and "AuraTIR" are project names; the licence does not cover the brand names, website, or private application code.

---

Copyright © 2026 AutoMotel EU & AuraTIR COM. All rights reserved.  
Proprietary software. Unauthorized reproduction, distribution, or reverse engineering is strictly prohibited.

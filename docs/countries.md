# Country coverage

Truck-parking and corridor-hotel data is built from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0) in three rotating country groups (Monday & Thursday). Each country is refreshed roughly every 10 days.

## Live totals (31 December 2026 — **24 / 24 countries live**)

| Metric | Live count |
|---|---:|
| Published European countries | **24 / 24** *(Switzerland `CH` live!)* |
| TIR truck parkings (split payload, never downloaded by cars/bikes) | **9,929** |
| Walkable hotels near TIR parkings (*Safe Pair* candidates) | **2,314** |
| Motorway-exit & trunk-road corridor hotels | **64,346** |
| Motorway junctions analyzed | **58,502** |
| Open surface parking lots checked (VAN / camper verification) | **3,381,140** |

## Rotation groups

| Group | Countries |
|---|---|
| **A** | Germany (`DE`), Austria (`AT`), Switzerland (`CH`), Czechia (`CZ`), Poland (`PL`) |
| **B** | France (`FR`), Belgium (`BE`), Netherlands (`NL`), Luxembourg (`LU`), United Kingdom (`UK`) |
| **C** | Spain (`ES`), Portugal (`PT`), Italy (`IT`), Hungary (`HU`), Slovakia (`SK`), Slovenia (`SI`), Croatia (`HR`), Romania (`RO`), Bulgaria (`BG`), **Serbia (`RS`, queued)**, Lithuania (`LT`), Latvia (`LV`), Estonia (`EE`), Denmark (`DK`), Sweden (`SE`) |

## Per-country published dataset

| Country | Group | TIR parkings | Walkable hotels (Safe Pair) | Exit / trunk hotels | Parking coverage flag |
|---|---|---:|---:|---:|---|
| `DE` Germany | A | 2,941 | 553 | 14,201 | `ok` |
| `AT` Austria | A | 358 | 125 | 2,228 | `ok` |
| `PL` Poland | A | 804 | 177 | 2,232 | `low` |
| `CZ` Czechia | A | 184 | 54 | 1,584 | `low` |
| `CH` Switzerland | A | 111 | 50 | 1,863 | `low` *(new — 31 Dec 2026!)* |
| `FR` France | B | 3,195 | 607 | 8,376 | `ok` |
| `BE` Belgium | B | 252 | 35 | 1,359 | `ok` |
| `NL` Netherlands | B | 253 | 82 | 2,415 | `ok` |
| `LU` Luxembourg | B | 22 | 1 | 101 | `ok` |
| `UK` United Kingdom | B | 232 | 166 | 5,545 | `low` |
| `IT` Italy | C | 502 | 133 | 10,070 | `low` *(warning shown)* |
| `ES` Spain | C | 125 | 64 | 6,868 | `low` *(warning shown)* |
| `PT` Portugal | C | 137 | 97 | 1,741 | `low` |
| `SE` Sweden | C | 204 | 45 | 1,143 | `low` |
| `HU` Hungary | C | 139 | 19 | 883 | `low` |
| `SK` Slovakia | C | 116 | 46 | 653 | `low` |
| `DK` Denmark | C | 104 | 17 | 399 | `low` |
| `HR` Croatia | C | 54 | 3 | 475 | `low` |
| `BG` Bulgaria | C | 53 | 9 | 298 | `low` *(+ trunk roads)* |
| `RO` Romania | C | 53 | 19 | 1,249 | `low` *(+ trunk roads)* |
| `SI` Slovenia | C | 23 | 4 | 384 | `low` |
| `LV` Latvia | C | 22 | 1 | 41 | `low` |
| `LT` Lithuania | C | 18 | 2 | 225 | `low` |
| `EE` Estonia | C | 27 | 5 | 13 | `low` |

## Current notes
- **Switzerland (`CH`) is now live** (`111` TIR parkings, `50` walkable Safe Pair hotels, `1,863` exit hotels, `2.69/1000 km²` → honest low-coverage warning displayed just like `PL` and `CZ`).
- **Italy and Spain** still have sparse mapped TIR truck parkings in OSM, so truck routes through them display a separate caution notice.
- **Romania and Bulgaria:** for every vehicle except heavy trucks, the hotel corridor also includes main (`trunk`) roads (≤ 2 km), labelled *km from the main road*.
- **UK:** clipped to the OSM boundary (Great Britain + Northern Ireland; Republic of Ireland excluded). **PT:** mainland only.
- **Serbia (`RS`) queued (first build pending, `v0.2.64`):** added to Group C (excludes Kosovo, separate `XK` extract; names automatically converted from Serbian Cyrillic to Latin, preferring `name:sr-Latn`; exit hotels only — `trunk` roads add only `4.5` hotels / `100 km`). Expected from the `31 Dec 2026` Overpass sample: **`~13`** TIR parkings (`0.17/1000 km²`, triggers the honest low-coverage notice), **`~12`** Safe Pair hotels, **`~318`** exit hotels (`~11 KB` gzip). Once merged, `tools/sync_countries.js` automatically updates the live count from `24 → 25`.
- **Unconfirmed motorway rest areas (`v0.2.65–v0.2.66`):** `highway=rest_area` / `services` without an `hgv` tag appear as a separate layer (white circle with grey ring, excluded from density counts and *Safe Pair*) as each group rebuilds. Sample counts: `ES ~885`, `IT ~762`, `DE ~309`, `FR ~228`, `PL ~223`, `BG ~149`, `RS ~127`, **`RO ~518`** (`101` motorway + `417` `trunk`, `4` repair shops filtered; `toilets`: `95` yes, `44` explicitly `no`, `~380` unmarked). Popups explicitly distinguish **WC**, **No toilet**, **Toilet not marked**, and **Amenities not marked**, and include a ***"Trucks park here? Report"*** button.
- **Outside these countries:** routes can still be planned (e.g. Norway, North Macedonia) — the app clearly flags missing truck-parking coverage and advises following road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best added directly in OpenStreetMap — the next scheduled rotation picks them up automatically for everyone.

Distances to hotels are measured in a straight line. Always verify walking access (no fences or motorways in between) and road signs on site.

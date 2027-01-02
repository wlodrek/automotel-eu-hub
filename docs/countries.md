# Country coverage

Truck-parking and corridor-hotel data is built from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0) in three rotating country groups (Monday & Thursday). Each country is refreshed roughly every 10 days.

## Live totals (2 January 2027 — **30 countries live**)

| Metric | Live count |
|---|---:|
| Published European countries | **30** *(`RS`, `MK`, `GR`, `NO`, `IE`, `FI` live!)* |
| TIR truck parkings (split payload, never downloaded by cars/bikes) | **10,458** |
| Walkable hotels near TIR parkings (*Safe Pair* candidates) | **2,284** |
| Unconfirmed rest areas (separate layer, excluded from density / *Safe Pair*) | **5,969** *(28 countries live; **`FI 909`** #1 in Europe!)* |
| Motorway-exit & trunk-road corridor hotels | **68,119** *(`1,810` on `trunk` in `RO`, `NO`, `FI`, `IE`, `BG`)* |
| Motorway junctions analyzed | **62,477** |
| Open surface parking lots checked (VAN / camper verification) | **3,561,879** |

## Rotation groups

| Group | Countries |
|---|---|
| **A** | Germany (`DE`), Austria (`AT`), Switzerland (`CH`), Czechia (`CZ`), Poland (`PL`), **Finland (`FI`)** |
| **B** | France (`FR`), Belgium (`BE`), Netherlands (`NL`), Luxembourg (`LU`), United Kingdom (`UK`), **Ireland (`IE`)**, **Bosnia and Herzegovina (`BA`, first build pending)** |
| **C** | Spain (`ES`), Portugal (`PT`), Italy (`IT`), Hungary (`HU`), Slovakia (`SK`), Slovenia (`SI`), Croatia (`HR`), Romania (`RO`), Bulgaria (`BG`), **Serbia (`RS`)**, **North Macedonia (`MK`)**, **Greece (`GR`)**, **Norway (`NO`)**, Lithuania (`LT`), Latvia (`LV`), Estonia (`EE`), Denmark (`DK`), Sweden (`SE`) |

## Per-country published dataset

| Country | Group | TIR parkings | Walkable hotels (Safe Pair) | Exit / trunk hotels | Unconfirmed rest areas | Parking coverage flag |
|---|---|---:|---:|---:|---:|---|
| `DE` Germany | A | 2,674 | 509 | 14,231 | 301 | `ok` |
| `AT` Austria | A | 324 | 117 | 2,234 | 51 | `low` |
| `PL` Poland | A | 734 | 175 | 2,234 | 218 | `low` |
| `CZ` Czechia | A | 159 | 52 | 1,584 | 27 | `low` |
| `CH` Switzerland | A | 103 | 43 | 1,868 | 93 | `low` |
| `FI` Finland | A | **103** | **16** | **689** | **909** | `low` *(new — `+ trunk`, `+ primary` RA)* |
| `FR` France | B | 3,043 | 552 | 8,409 | 231 | `ok` |
| `BE` Belgium | B | 240 | 34 | 1,362 | 56 | `ok` |
| `NL` Netherlands | B | 217 | 74 | 2,424 | 219 | `ok` |
| `LU` Luxembourg | B | 18 | 1 | 100 | 4 | `ok` |
| `UK` United Kingdom | B | 211 | 158 | 5,541 | 62 | `low` |
| `IE` Ireland | B | **15** | **7** | **864** | **60** | `low` *(new — `+ trunk`)* |
| `NO` Norway | C | **1,075** | **97** | **792** | **280** | `low` *(new — `193` snow flags, `+ trunk`)* |
| `IT` Italy | C | 479 | 124 | 10,077 | 758 | `low` *(warning shown)* |
| `ES` Spain | C | 117 | 55 | 6,874 | 889 | `low` *(warning shown)* |
| `PT` Portugal | C | 136 | 98 | 1,742 | 59 | `low` |
| `SE` Sweden | C | 195 | 43 | 1,143 | 44 | `low` |
| `HU` Hungary | C | 117 | 13 | 885 | 171 | `low` |
| `SK` Slovakia | C | 104 | 46 | 653 | 48 | `low` |
| `DK` Denmark | C | 103 | 16 | 401 | 57 | `low` |
| `HR` Croatia | C | 52 | 3 | 475 | 145 | `low` |
| `BG` Bulgaria | C | 51 | 9 | 298 | 169 | `low` *(+ trunk roads)* |
| `RO` Romania | C | 53 | 19 | 1,249 | **529** | `low` *(+ trunk hotels & rest areas)* |
| `GR` Greece | C | **19** | **2** | **873** | **368** | `low` *(new — `+ trunk` rest areas)* |
| `RS` Serbia | C | 14 | 9 | 318 | 128 | `low` |
| `MK` North Macedonia | C | **14** | **0** | **136** | **2** | `low` *(new — `9` Trucks only)* |
| `SI` Slovenia | C | 22 | 4 | 384 | 73 | `low` |
| `LV` Latvia | C | 21 | 1 | 41 | 0 | `low` |
| `LT` Lithuania | C | 18 | 2 | 225 | 18 | `low` |
| `EE` Estonia | C | 27 | 5 | 13 | 0 | `low` |

## Current notes
- **Switzerland (`CH`) is now live** (`111` TIR parkings, `50` walkable Safe Pair hotels, `1,863` exit hotels, `2.69/1000 km²` → honest low-coverage warning displayed just like `PL` and `CZ`).
- **Italy and Spain** still have sparse mapped TIR truck parkings in OSM, so truck routes through them display a separate caution notice.
- **Romania and Bulgaria:** for every vehicle except heavy trucks, the hotel corridor also includes main (`trunk`) roads (≤ 2 km), labelled *km from the main road*.
- **UK:** clipped to the OSM boundary (Great Britain + Northern Ireland; Republic of Ireland excluded). **PT:** mainland only.
- **Serbia (`RS`) is now live (1 Jan 2027, PR #6):** `15` TIR parkings (`0.19/1000 km²`, honest low-coverage notice), `12` walkable Safe Pair hotels, `318` exit hotels, and `128` unconfirmed motorway rest areas (Kosovo excluded as `XK`; names converted from Serbian Cyrillic to Latin).
- **Unconfirmed motorway rest areas (`v0.2.65–v0.2.75`):** **`5,060`** sites live across `27` countries in all 3 rotation groups (`ES 889`, `IT 758`, `RO 529` incl. `trunk`, `GR 368`, `DE 301`, `NO 280`, `FR 231`, `NL 219`, `PL 218`, `HU 171`, `BG 169`, `HR 145`, `RS 128`, `CH 93`…); only `EE` and `LV` currently have `0`. Popups explicitly distinguish **WC**, **No toilet**, **Toilet not marked**, **Amenities not marked** (*"on site or within 150 m"*), **Customers only**, **Trucks only**, and **May close in snow**, and include ***"Trucks park here? Report"***. Locked `private`/`permit`/`delivery`/`destination` factory yards are now removed across **all 29 countries**.
- **North Macedonia (`MK`), Greece (`GR`), and Norway (`NO`) are now live (1 Jan 2027, PR #9):**
  - **`NO`:** `1,075` TIR (`639` with space counts, `394` WC, `37` showers, `143` no toilet, **`193` snow-closure flags**, `3` *Customers only*, `2` *Trucks only*), `97` *Safe Pair*, `792` hotels (`488` trunk), `280` rest areas (`23` snow-closure), live SSB fuel `2.50 / 2.21 €/l` (`2026-11`).
  - **`GR`:** `19` TIR (`12` WC, `3` *Customers only*), `2` *Safe Pair*, `873` exit hotels, `368` rest areas (`168` WC, `5` showers, `83` no toilet), live EU fuel `1.79 / 1.89 €/l`.
  - **`MK`:** `14` TIR (`2` WC, **`9` *Trucks only***), `0` *Safe Pair*, `136` exit hotels, `2` rest areas, ERC ref fuel `1.42 / 1.39 €/l`.
- **Ireland (`IE`) is now live (2 Jan 2027, PR #10):** `15` TIR (`11` WC, `6` showers, `4` *Customers only*, `5` *Trucks only*), `7` *Safe Pair*, `60` rest areas (`20` WC, `4` showers), `864` hotels (`265` trunk), shared `422 MB` download with `UK` cached once (`GB-NIR` vs `IE`, zero duplicates).
- **Finland (`FI`) is now live (2 Jan 2027, PR #11):** `103` TIR (`28` WC, `3` showers, `3` *Customers only*, **`27` *Trucks only***), **`909` rest areas (`#1` in Europe!**; `99` WC, `1` shower, `351` no toilet), `16` *Safe Pair*, `689` hotels (`280` trunk), live EU fuel + `2.42 / 2.08 €/l` fallback.
- **Sweden & Baltic states main-road upgrade (`v0.2.76`, pending next Group C rebuild):** enables `trunk` hotels & rest areas in `SE, EE, LV, LT` (+ `primary` rest areas in `SE, LV, LT`) and treats `truck=*` like `hgv=*` (`SE 43 → ~422`, `LT 16 → ~90`, `LV 0 → ~42`, `EE 0 → ~14` RA; `EE` hotels `13 → ~102`, `EE` TIR `26 → ~39`).
- **Bosnia and Herzegovina (`BA`) — first build pending (`v0.2.77`, Group B):** expected about `413` hotels (`trunk` + `primary`), `50` rest areas (`services` on motorways only), and `1` truck parking. Main roads are included because the country has only about `280 km` of motorway. Border crossings and private flats mapped as guest houses are filtered out; the country bounding-box fix also restores **`401` published rest areas** across `GR`, `RO`, `IT`, `FI`, and `HR` on the next data build.
- **Outside these countries:** routes can still be planned (e.g. Albania) — the app clearly flags missing truck-parking coverage and advises following road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best added directly in OpenStreetMap — the next scheduled rotation picks them up automatically for everyone.

Distances to hotels are measured in a straight line. Always verify walking access (no fences or motorways in between) and road signs on site.

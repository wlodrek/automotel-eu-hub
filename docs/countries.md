# Country coverage

Truck-parking and corridor-hotel data is built from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0) in three rotating country groups (Monday & Thursday). Each country is refreshed roughly every 10 days.

## Live totals (1 January 2027 — **28 countries live**)

| Metric | Live count |
|---|---:|
| Published European countries | **28** *(`RS`, `MK`, `GR`, `NO` live!)* |
| TIR truck parkings (split payload, never downloaded by cars/bikes) | **10,564** |
| Walkable hotels near TIR parkings (*Safe Pair* candidates) | **2,334** |
| Unconfirmed rest areas (separate layer, excluded from density / *Safe Pair*) | **4,428** *(21 Group A & C countries live)* |
| Motorway-exit & trunk-road corridor hotels | **66,532** *(`1,265` on `trunk` in `RO`, `NO`, `BG`)* |
| Motorway junctions analyzed | **60,844** |
| Open surface parking lots checked (VAN / camper verification) | **3,457,271** |

## Rotation groups

| Group | Countries |
|---|---|
| **A** | Germany (`DE`), Austria (`AT`), Switzerland (`CH`), Czechia (`CZ`), Poland (`PL`), **Finland (`FI`, queued)** |
| **B** | France (`FR`), Belgium (`BE`), Netherlands (`NL`), Luxembourg (`LU`), United Kingdom (`UK`), **Ireland (`IE`, queued)** |
| **C** | Spain (`ES`), Portugal (`PT`), Italy (`IT`), Hungary (`HU`), Slovakia (`SK`), Slovenia (`SI`), Croatia (`HR`), Romania (`RO`), Bulgaria (`BG`), **Serbia (`RS`)**, **North Macedonia (`MK`)**, **Greece (`GR`)**, **Norway (`NO`)**, Lithuania (`LT`), Latvia (`LV`), Estonia (`EE`), Denmark (`DK`), Sweden (`SE`) |

## Per-country published dataset

| Country | Group | TIR parkings | Walkable hotels (Safe Pair) | Exit / trunk hotels | Unconfirmed rest areas | Parking coverage flag |
|---|---|---:|---:|---:|---:|---|
| `DE` Germany | A | 2,673 | 510 | 14,234 | 301 | `ok` |
| `AT` Austria | A | 324 | 117 | 2,234 | 51 | `low` |
| `PL` Poland | A | 734 | 175 | 2,234 | 218 | `low` |
| `CZ` Czechia | A | 159 | 52 | 1,585 | 27 | `low` |
| `CH` Switzerland | A | 103 | 43 | 1,870 | 93 | `low` |
| `FR` France | B | 3,195 | 607 | 8,376 | — | `ok` |
| `BE` Belgium | B | 252 | 35 | 1,359 | — | `ok` |
| `NL` Netherlands | B | 253 | 82 | 2,415 | — | `ok` |
| `LU` Luxembourg | B | 22 | 1 | 101 | — | `ok` |
| `UK` United Kingdom | B | 232 | 166 | 5,545 | — | `low` |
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
- **Unconfirmed motorway rest areas (`v0.2.65–v0.2.72`):** **`4,428`** sites live across `21` Group A & C countries (`ES 889`, `IT 758`, `RO 529` incl. `trunk`, `GR 368`, `DE 301`, `NO 280`, `PL 218`, `HU 171`, `BG 169`, `HR 145`, `RS 128`, `CH 93`…); Group B populates automatically `04 Jan` (`—` above). Popups explicitly distinguish **WC**, **No toilet**, **Toilet not marked**, **Amenities not marked** (*"on site or within 150 m"*), **Customers only**, **Trucks only**, and **May close in snow**, and include ***"Trucks park here? Report"***. Locked `private`/`permit`/`delivery`/`destination` factory yards are now removed across Groups A & C (`FR` et al. follow `04 Jan`).
- **North Macedonia (`MK`), Greece (`GR`), and Norway (`NO`) are now live (1 Jan 2027, PR #9):**
  - **`NO`:** `1,075` TIR (`639` with space counts, `394` WC, `37` showers, `143` no toilet, **`193` snow-closure flags**, `3` *Customers only*, `2` *Trucks only*), `97` *Safe Pair*, `792` hotels (`488` trunk), `280` rest areas (`23` snow-closure), live SSB fuel `2.50 / 2.21 €/l` (`2026-11`).
  - **`GR`:** `19` TIR (`12` WC, `3` *Customers only*), `2` *Safe Pair*, `873` exit hotels, `368` rest areas (`168` WC, `5` showers, `83` no toilet), live EU fuel `1.79 / 1.89 €/l`.
  - **`MK`:** `14` TIR (`2` WC, **`9` *Trucks only***), `0` *Safe Pair*, `136` exit hotels, `2` rest areas, ERC ref fuel `1.42 / 1.39 €/l`.
- **Ireland (`IE`) queued (`v0.2.73`, first build pending):** added to Group B sharing Geofabrik's `ireland-and-northern-ireland` (`422 MB`) extract with `UK` (zero duplicates between `GB-NIR` and `IE`, fetched once), `trunk` hotels & rest areas ON (`+265` / `+22`), `UK` Booking targeting, live EU fuel + `1.84 / 1.67 €/l` fallback. Expected from `01 Jan 2027` Overpass sample (`2 + 24 KB` gzip): **`~15`** TIR (`1` private yard dropped, `4` *Customers only*, `5` *Trucks only*), **`~61`** rest areas, **`~864`** hotels (`599` exit + `265` trunk), **`7`** *Safe Pair*.
- **Finland (`FI`) queued (`v0.2.75`, first build pending):** added to Group A (`0.78 GB` incl. Åland, `trunk` hotels & rest areas + `FI` `primary` rest areas `+237`, FI/SV Booking town lookup, `CEE` Booking, live EU fuel + `2.42 / 2.08 €/l` fallback). Expected from `02 Jan 2027` Overpass sample (`16 + 21 KB` gzip): **`~93`** TIR (`low` coverage), **`~906`** rest areas, **`~677`** hotels (`409` exit + `268` trunk), **`16`** *Safe Pair*.
- **Outside these countries:** routes can still be planned (e.g. Albania, Bosnia and Herzegovina) — the app clearly flags missing truck-parking coverage and advises following road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best added directly in OpenStreetMap — the next scheduled rotation picks them up automatically for everyone.

Distances to hotels are measured in a straight line. Always verify walking access (no fences or motorways in between) and road signs on site.

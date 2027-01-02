# Country coverage

Truck-parking and corridor-hotel data is built from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0) in three rotating country groups (Monday & Thursday). Each country is refreshed roughly every 10 days.

## Live totals (2 January 2027 — **34 countries live**)

| Metric | Live count |
|---|---:|
| Published European countries | **34** *(`RS`, `MK`, `GR`, `NO`, `IE`, `FI`, `BA`, `TR`, `ME`, `AL` live!)* |
| TIR truck parkings (split payload, never downloaded by cars/bikes) | **10,586** |
| Walkable hotels near TIR parkings (*Safe Pair* candidates) | **2,307** |
| Unconfirmed rest areas (separate layer, excluded from density / *Safe Pair*) | **6,951** *(**`34 / 34` countries**, **`0` outside `bbox`!**)* |
| Motorway-exit & trunk-road corridor hotels | **72,259** *(`4,427` on `trunk`/`primary`)* |
| Motorway junctions analyzed | **65,889** |
| Open surface parking lots checked (VAN / camper verification) | **3,597,601** |

## Rotation groups

| Group | Countries |
|---|---|
| **A** | Germany (`DE`), Austria (`AT`), Switzerland (`CH`), Czechia (`CZ`), Poland (`PL`), **Finland (`FI`)** |
| **B** | France (`FR`), Belgium (`BE`), Netherlands (`NL`), Luxembourg (`LU`), United Kingdom (`UK`), **Ireland (`IE`)**, **Bosnia and Herzegovina (`BA`)**, **Montenegro (`ME`)**, **Albania (`AL`)** |
| **C** | Spain (`ES`), Portugal (`PT`), Italy (`IT`), Hungary (`HU`), Slovakia (`SK`), Slovenia (`SI`), Croatia (`HR`), Romania (`RO`), Bulgaria (`BG`), **Serbia (`RS`)**, **North Macedonia (`MK`)**, **Greece (`GR`)**, **Norway (`NO`)**, **Turkey (`TR`)**, Lithuania (`LT`), Latvia (`LV`), Estonia (`EE`), Denmark (`DK`), Sweden (`SE`) |

## Per-country published dataset

| Country | Group | TIR parkings | Walkable hotels (Safe Pair) | Exit / trunk hotels | Unconfirmed rest areas | Parking coverage flag |
|---|---|---:|---:|---:|---:|---|
| `DE` Germany | A | 2,674 | 509 | 14,231 | 301 | `ok` |
| `AT` Austria | A | 324 | 117 | 2,234 | 51 | `low` |
| `PL` Poland | A | 734 | 175 | 2,234 | 218 | `low` |
| `CZ` Czechia | A | 159 | 52 | 1,584 | 27 | `low` |
| `CH` Switzerland | A | 103 | 43 | 1,868 | 93 | `low` |
| `FI` Finland | A | **103** | **16** | **689** | **909** | `low` *(new — `+ trunk`, `+ primary` RA)* |
| `FR` France | B | 3,056 | 558 | 8,406 | 229 | `ok` |
| `BE` Belgium | B | 241 | 34 | 1,362 | 56 | `ok` |
| `NL` Netherlands | B | 221 | 74 | 2,425 | 219 | `ok` |
| `LU` Luxembourg | B | 18 | 1 | 100 | 4 | `ok` |
| `UK` United Kingdom | B | 212 | 158 | 5,541 | 62 | `low` |
| `IE` Ireland | B | 15 | 7 | 864 | 60 | `low` *(`+ trunk`)* |
| `BA` Bosnia and Herzegovina | B | **4** | **0** | **420** | **50** | `low` *(new — `+ trunk/primary`)* |
| `ME` Montenegro | B | **3** | **0** | **161** | **14** | `low` *(new — `+ trunk/primary`)* |
| `AL` Albania | B | **3** | **1** | **428** | **29** | `low` *(new — `+ trunk/primary`)* |
| `NO` Norway | C | 1,076 | 97 | 791 | 279 | `low` *(`193` snow flags, `+ trunk`)* |
| `IT` Italy | C | 487 | 124 | 10,075 | 755 | `low` *(warning shown)* |
| `ES` Spain | C | 123 | 55 | 6,872 | 889 | `low` *(warning shown)* |
| `PT` Portugal | C | 137 | 98 | 1,742 | 59 | `low` |
| `SE` Sweden | C | 196 | 43 | **1,432** | **445** | `low` *(`+ trunk/primary` RA)* |
| `HU` Hungary | C | 121 | 13 | 885 | 168 | `low` |
| `SK` Slovakia | C | 107 | 46 | 653 | 47 | `low` |
| `DK` Denmark | C | 103 | 16 | 401 | 57 | `low` |
| `HR` Croatia | C | 59 | 4 | 473 | 137 | `low` |
| `BG` Bulgaria | C | 53 | 10 | 297 | 167 | `low` *(+ trunk roads)* |
| `RO` Romania | C | 54 | 19 | 1,249 | **529** | `low` *(+ trunk hotels & rest areas)* |
| `GR` Greece | C | 19 | 2 | 872 | 368 | `low` *(+ trunk RA)* |
| `RS` Serbia | C | 14 | 9 | 317 | 122 | `low` |
| `MK` North Macedonia | C | 14 | 0 | 136 | 2 | `low` *(`9` Trucks only)* |
| `TR` Turkey | C | **51** | **7** | **2,477** | **385** | `low` *(new — `+ trunk`, whole country)* |
| `SI` Slovenia | C | 23 | 7 | 381 | 70 | `low` |
| `LV` Latvia | C | 21 | 1 | **217** | **43** | `low` *(`+ trunk/primary` RA)* |
| `LT` Lithuania | C | 18 | 2 | **338** | **93** | `low` *(`+ trunk/primary` RA)* |
| `EE` Estonia | C | **40** | **9** | **104** | **14** | `low` *(`truck=*` + `trunk`)* |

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
- **Turkey (`TR`) is now live (`PR #13`, Group C):** whole country (`659 MB`), **`51` TIR parkings** (`21` WC, `4` *Customers only*, `4` *Trucks only*), **`385` rest areas** (`61` WC), **`7` *Safe Pair***, and **`2,477` hotels** (`1,207` on `trunk`). Reference fuel prices (`1.55 / 1.42 €/l`, `02 Jan 2027`). Reminder: Booking.com does not offer Turkish hotels to users inside Turkey (2017 ruling) — book before crossing the border.
- **Sweden & Baltic states main-road upgrade is now live (`PR #13`):** **`SE` `44 → 445` RA (`1,143 → 1,432` hotels)**, **`LT` `18 → 93` RA (`225 → 338` hotels)**, **`LV` `0 → 43` RA (`41 → 217` hotels)**, **`EE` `0 → 14` RA, TIR `27 → 40`, hotels `13 → 104`**. All **`32 / 32`** countries now include rest areas (**`6,908`** total, **`0` outside `bbox`**).
- **Montenegro (`ME`) and Albania (`AL`) are now live (2 Jan 2027, `PR #14`, Group B, `90 MB` fast build, `3m 15s`):**
  - **`ME`:** **`3` TIR parkings** (`3` designated), **`14` rest areas**, **`0` *Safe Pair***, and **`161` hotels** (`160` on `trunk`/`primary`; `2 + 12 KB`, `5.2 KB` gz).
  - **`AL`:** **`3` TIR parkings** (`2` designated, `1` allowed), **`29` rest areas**, **`1` *Safe Pair***, and **`428` hotels** (`254` on `trunk`/`primary`; `3 + 31 KB`, `12.5 KB` gz).
  - Mainly useful for cars, vans, campers & motorbikes until more truck parkings are added in OSM. All **`34 / 34`** countries now include rest areas (**`6,951`** total, **`0` outside `bbox`**); exit-hotel gzip budget **`2,129 / 4,096 KB` (`52.0 %`)**.
- **Outside these countries:** routes can still be planned (e.g. Moldova, Ukraine) — the app clearly flags missing truck-parking coverage and advises following road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best added directly in OpenStreetMap — the next scheduled rotation picks them up automatically for everyone.

Distances to hotels are measured in a straight line. Always verify walking access (no fences or motorways in between) and road signs on site.

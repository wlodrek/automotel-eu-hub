# Country coverage

Truck-parking and corridor-hotel data is built from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0) in three rotating country groups (Monday & Thursday). Each country is refreshed roughly every 10 days.

## Live totals (1 January 2027 — **25 countries live**)

| Metric | Live count |
|---|---:|
| Published European countries | **25** *(Serbia `RS` live!)* |
| TIR truck parkings (split payload, never downloaded by cars/bikes) | **9,539** |
| Walkable hotels near TIR parkings (*Safe Pair* candidates) | **2,264** |
| Unconfirmed rest areas (separate layer, excluded from density / *Safe Pair*) | **3,778** *(18 Group A & C countries live)* |
| Motorway-exit & trunk-road corridor hotels | **64,719** |
| Motorway junctions analyzed | **58,960** |
| Open surface parking lots checked (VAN / camper verification) | **3,393,628** |

## Rotation groups

| Group | Countries |
|---|---|
| **A** | Germany (`DE`), Austria (`AT`), Switzerland (`CH`), Czechia (`CZ`), Poland (`PL`) |
| **B** | France (`FR`), Belgium (`BE`), Netherlands (`NL`), Luxembourg (`LU`), United Kingdom (`UK`) |
| **C** | Spain (`ES`), Portugal (`PT`), Italy (`IT`), Hungary (`HU`), Slovakia (`SK`), Slovenia (`SI`), Croatia (`HR`), Romania (`RO`), Bulgaria (`BG`), **Serbia (`RS`)**, **North Macedonia (`MK`, queued)**, **Greece (`GR`, queued)**, **Norway (`NO`, queued)**, Lithuania (`LT`), Latvia (`LV`), Estonia (`EE`), Denmark (`DK`), Sweden (`SE`) |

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
| `IT` Italy | C | 502 | 133 | 10,070 | 758 | `low` *(warning shown)* |
| `ES` Spain | C | 125 | 64 | 6,872 | 889 | `low` *(warning shown)* |
| `PT` Portugal | C | 137 | 97 | 1,742 | 59 | `low` |
| `SE` Sweden | C | 204 | 45 | 1,143 | 44 | `low` |
| `HU` Hungary | C | 139 | 19 | 883 | 171 | `low` |
| `SK` Slovakia | C | 116 | 46 | 653 | 48 | `low` |
| `DK` Denmark | C | 104 | 17 | 400 | 57 | `low` |
| `HR` Croatia | C | 54 | 3 | 475 | 145 | `low` |
| `BG` Bulgaria | C | 53 | 9 | 298 | 169 | `low` *(+ trunk roads)* |
| `RO` Romania | C | 53 | 19 | 1,249 | **529** | `low` *(+ trunk hotels & rest areas)* |
| `RS` Serbia | C | **15** | **12** | **318** | **128** | `low` *(new — 1 Jan 2027!)* |
| `SI` Slovenia | C | 23 | 4 | 384 | 73 | `low` |
| `LV` Latvia | C | 22 | 1 | 41 | 0 | `low` |
| `LT` Lithuania | C | 18 | 2 | 225 | 18 | `low` |
| `EE` Estonia | C | 27 | 5 | 13 | 0 | `low` |

## Current notes
- **Switzerland (`CH`) is now live** (`111` TIR parkings, `50` walkable Safe Pair hotels, `1,863` exit hotels, `2.69/1000 km²` → honest low-coverage warning displayed just like `PL` and `CZ`).
- **Italy and Spain** still have sparse mapped TIR truck parkings in OSM, so truck routes through them display a separate caution notice.
- **Romania and Bulgaria:** for every vehicle except heavy trucks, the hotel corridor also includes main (`trunk`) roads (≤ 2 km), labelled *km from the main road*.
- **UK:** clipped to the OSM boundary (Great Britain + Northern Ireland; Republic of Ireland excluded). **PT:** mainland only.
- **Serbia (`RS`) is now live (1 Jan 2027, PR #6):** `15` TIR parkings (`0.19/1000 km²`, honest low-coverage notice), `12` walkable Safe Pair hotels, `318` exit hotels, and `128` unconfirmed motorway rest areas (Kosovo excluded as `XK`; names converted from Serbian Cyrillic to Latin).
- **Unconfirmed motorway rest areas (`v0.2.65–v0.2.70`):** `3,777` sites live across `18` Group A & C countries (`ES 889`, `IT 758`, `RO 529` incl. `trunk`, `DE 300`, `PL 218`, `HU 171`, `BG 169`, `HR 145`, `RS 128`, `CH 93`…); Group B populates automatically `04 Jan` (`—` above). Popups explicitly distinguish **WC**, **No toilet**, **Toilet not marked**, **Amenities not marked** (*"on site or within 150 m"*), **Customers only**, and **Trucks only**, and include ***"Trucks park here? Report"***. Locked `private`/`permit`/`delivery`/`destination` factory yards are excluded starting `v0.2.70` (`DE -284`, `PL -68`, `FR -158` expected on rebuild).
- **North Macedonia (`MK`) queued (`v0.2.69`, first build pending):** added to Group C (`macedonia` extract; `name:mk-Latn → name:en → int_name →` translit with `ѓ, ќ, ѕ`; exit hotels only). Expected from the `01 Jan 2027` Overpass sample: **`~13`** TIR parkings (`low` coverage notice), **`~1`** rest area, **`~136`** exit hotels.
- **Greece (`GR`) queued (`v0.2.71`, first build pending):** added to Group C (`greece` `344 MB`, whole country incl. islands, `trunk` rest areas ON for the 45 km A1 border stretch, ELOT 743 transliteration, `CEE` Booking, live EU fuel prices + `1.79 / 1.89 €/l` fallback). Expected from the `01 Jan 2027` Overpass sample: **`~17`** TIR parkings (`low` coverage, `2` private yards dropped + `3` *Customers only*), **`~367`** rest areas, **`~873`** exit hotels, **`2`** *Safe Pair* matches (`~32 KB` gzip).
- **Norway (`NO`) queued (`v0.2.72`, first build pending):** added to Group C (`5` extracts, `1.38 GB`, excl. Svalbard; `trunk` hotels & rest areas ON; `CEE` Booking; live SSB fuel + `2.50 / 2.21 €/l` ref; `name:no` multilingual towns). Expected from `01 Jan 2027` Overpass sample: **`~1,071`** TIR parkings (`940` official rest areas; `405` fit `1–2` trucks, `116` fit `5+`; **`193` flagged *"May close in snow"***), **`~278`** rest areas (`23` seasonal), **`~790`** hotels, **`97`** *Safe Pair* (`28 + 23 KB` gzip).
- **Outside these countries:** routes can still be planned (e.g. Albania, Finland) — the app clearly flags missing truck-parking coverage and advises following road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best added directly in OpenStreetMap — the next scheduled rotation picks them up automatically for everyone.

Distances to hotels are measured in a straight line. Always verify walking access (no fences or motorways in between) and road signs on site.

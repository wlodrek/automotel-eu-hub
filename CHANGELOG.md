# Changelog

User-facing changes of the planner at automotel.eu / auratir.com. Newest first.

## 2 January 2027 — **PR #14** (**34 countries live — Montenegro `ME` & Albania `AL`!**)
- **Montenegro (`ME`) published — 33rd country (`PR #14`, `07b576d`, fast `90 MB` build in `3m 15s`):** **`3` TIR parkings** (`3` designated), **`14` unconfirmed rest areas**, **`0` *Safe Pair***, and **`161` hotels** (`160` on `trunk`/`primary`; `2 + 12 KB`, `5.2 KB` gz).
- **Albania (`AL`) published — 34th country (`PR #14`):** **`3` TIR parkings** (`2` designated, `1` allowed), **`29` unconfirmed rest areas**, **`1` *Safe Pair***, and **`428` hotels** (`254` on `trunk`/`primary`; `3 + 31 KB`, `12.5 KB` gz).
- **New 34-country live totals:** **`10,586` TIR parkings** · **`2,307` *Safe Pair*** · **`72,259` exit/trunk hotels** (`4,427` trunk/primary, `65,889` junctions) · **`6,951` rest areas (`34 / 34` countries, `0` outside `bbox`!)** · **`3,597,601` open surface lots**. Exit-hotel gzip budget: `2,129 / 4,096 KB` (`52.0 %`).
- Mainly useful for cars, vans, campers & motorbikes in `ME` and `AL` until more truck parkings are added in OpenStreetMap. `4` TIR WC, `2` RA WC & `1` RA shower attached; `1` *Customers only*, `2` *Trucks only*. All country-count texts across all 7 languages & `llms.txt` synced automatically.

## 2 January 2027 — v0.2.82 (Español — 7th language)
- **AutoMotel now speaks Spanish.** The whole planner is available in Spanish (`ES`): the interface, the PDF route sheet, all `20` help scenarios, and the `21`-entry glossary. Choose **ES** in the language menu or open [automotel.eu/?lang=es](https://automotel.eu/?lang=es). That makes **7 languages**, and all of them work offline.
- **Written for drivers in Spain:** *tacógrafo*, *doble tripulación*, *gálibo*, *MMA*, *Gasóleo A*, *TIR Safe Pair*. The tachograph rules in the Spanish help match the full depth of the other languages.
- **Help search does not need accents:** *tacografo* finds *tacógrafo* (and understands *45 horas*, *3,5 toneladas*).
- **Spot an odd phrase?** Spanish-speaking drivers are welcome to [open an issue](https://github.com/wlodrek/automotel-eu-hub/issues/new/choose). `showcase/src/feedback_report.js` synced (**`26/26` hub tests**). **`121/121` smoke · `1,360/1,360` full.**

## 2 January 2027 — v0.2.81 + **PR #13** (**32 countries live — `TR` + `SE/EE/LV/LT` upgrade!** + **`ME` & `AL` prepared**)
- **Turkey (`TR`) published — 32nd country (`PR #13`, `2061e0a`, `48 min`, `3.75 MB/s`):** **`51` TIR parkings** (`21` WC, `4` *Customers only*, `4` *Trucks only*), **`385` unconfirmed rest areas** (`61` WC), **`7` *Safe Pair***, and **`2,477` hotels** (`1,207` on `trunk`; `25 + 183 KB`).
- **Sweden & Baltic states main-road upgrade live (`v0.2.76`):**
  - `SE`: rest areas **`44 → 445` (`+401`!)**, hotels **`1,143 → 1,432` (`+297`)**.
  - `LT`: rest areas **`18 → 93` (`+75`!)**, hotels **`225 → 338` (`+115`)**.
  - `LV`: rest areas **`0 → 43` (`+43`!)**, hotels **`41 → 217` (`+176`)**.
  - `EE`: TIR **`27 → 40` (`+13`!)**, rest areas **`0 → 14` (`+14`!)**, *Safe Pair* **`5 → 9`**, hotels **`13 → 104` (`+91`!)**.
- **New 32-country live totals (crossed `70,000` hotels!):** **`10,580` TIR parkings** · **`2,306` *Safe Pair*** · **`71,670` exit/trunk hotels** (`4,013` trunk, `65,749` junctions) · **`6,908` rest areas (`32 / 32` countries, `0` outside `bbox`!)** · **`3,593,087` open surface lots**. Exit-hotel gzip budget: `2,112 / 4,096 KB` (`51.6 %`).
- **Montenegro (`ME`) and Albania (`AL`) are ready for their first data build (`v0.2.81`, Group B, `35 + 55 MB`):** not live yet (`32` countries stay published until that build is merged). Sample of 2 January 2027 gives about **`161` hotels / `14` rest areas / `1` TIR** in `ME` and **`427` hotels / `29` rest areas / `3` TIR / `1` *Safe Pair*** in `AL` (mainly useful for cars, vans, campers & motorbikes until more truck parkings are added in OSM).
- **Cleaner lists in every country:** closed rest areas (`closed=yes`), children's camps, and places with *"Airbnb"* in the name (`16` entries across `9` countries) are left out. Petrol stations mapped as rest areas on ordinary roads are excluded in `ME` and `AL`. **`120/120` smoke · `1,182/1,182` full.**

## 2 January 2027 — v0.2.80 (Booking reminder for Turkey)
- **Book Turkish hotels before you enter Turkey.** Booking.com does not offer hotels in Turkey to people who are in the country, because of a 2017 court ruling. The reminder now appears right above the Booking.com button: on hotel cards, in map popups, in *TIR Safe Pair*, in empty lists, zone search, and direct-route summaries.
- **Only where it applies.** Hotels across the border in Bulgaria (`BG`) and Greece (`GR`) do not show it (checked at Edirne / Svilengrad / Orestiada). Available in all 6 languages; high-contrast styling (≥ 7:1) without inline styles. **`119/119` smoke · `1,181/1,181` full.**

## 2 January 2027 — v0.2.79 + **PR #12** (**31 countries live — `BA`!** + **`401`** rest areas restored + **Turkey `TR` prepared**)
- **Bosnia and Herzegovina (`BA`) published — 31st European country (`PR #12`, `a6a5eb9`):** **`4`** TIR parkings, **`50`** unconfirmed rest areas (`1` WC, `1` no toilet), **`0`** *Safe Pair*, and **`420`** exit/trunk hotels (`319` on `trunk`/`primary`; `4 + 31 KB`). Group B refreshed (`FR 3,056` / `2,116` WC / `229` RA, `BE 241`, `NL 221`, `UK 212`, `IE 15` / `422 MB` cached once, `LU 18`).
- **`401` missing rest areas restored:** verified **`0` of `6,017`** published rest areas now lie outside `index.json` country bounding boxes (previously `401` across `GR 110`, `RO 87`, `IT 83`, `FI 28`, `HR 27`).
- **New 31-country live totals:** **`10,481` TIR parkings** · **`2,290` *Safe Pair*** · **`68,537` exit/trunk hotels** (`2,129` trunk, `62,570` junctions) · **`6,017` unconfirmed rest areas (`29` countries)** · **`3,568,118` open surface lots**. Exit-hotel gzip budget: `2,021 / 4,096 KB` (`49.3 %`).
- **Turkey (`TR`) is ready for its first data build (`v0.2.79`, Group C, `659 MB`, whole country):** not live yet (`31` countries stay published until Group C merges). A sample of 2 January 2027 gives **`49` truck parkings**, about **`386` rest areas**, **`2,470` hotels** along motorways and `trunk` roads, and **`8` *Safe Pair*** (`9 + 73 KB` gzip; reference fuel `1.55 / 1.42 €/l`, `02 Jan 2027`).
- **Book before you cross the border:** Booking.com does not offer hotels in Turkey to people who are in Turkey, because of a 2017 court ruling. The in-app help now says so.
- **You can add truck parkings yourself:** at least `57` parkings in Turkey are called *"TIR Parkı"* or similar in OpenStreetMap but have no truck tag, so we do not show them. Add `hgv=yes` or `hgv=designated` and the next rebuild will pick them up.
- **Cleaner lists:** student dormitories, police guest houses, road depots, and petrol stations mapped as hotels or rest areas are left out (plus border posts in `BG` and `HU`). **`118/118` smoke · `1,180/1,180` full.**

## 2 January 2027 — v0.2.78 (Help search shows its active filter)
- **You can see when the help is filtered.** A compact status bar above the text shows your search query, how many sections match on the current tab, and a **Reset** button — on phones and desktops alike. Previously, when the mobile search panel collapsed, a tab with zero matches looked empty.
- **No more blank tabs.** A tab without matches says so and links directly to the tabs that have them (with match counts). On phones it also links to **Quick answers**. Switching tabs keeps the filter active; resetting keeps your reading position.
- **More room for the text on laptops:** search results are capped so they no longer squeeze the guide text out of shorter screens (≥ 25 % of viewport reserved). Public showcase synced (`dom_actions.js`: `resetHelpSearch`, **`26/26` hub tests**). **`117/117` smoke · `1,179/1,179` full.**

## 2 January 2027 — v0.2.77 (Bosnia and Herzegovina prepared, missing rest areas fixed)
- **Bosnia and Herzegovina (`BA`) is ready for its first data build.** It is not live yet: **30 countries** stay published until that build is merged. A sample of 2 January 2027 gives about **`413` hotels** and **`50` rest areas** along motorways and main roads (`trunk` + `primary`, `services` only on motorways; reference fuel `1.73 / 1.42 €/l`, `CijeneGoriva.ba`, `01 Jan 2027`).
- **Truck parking there is barely mapped.** OpenStreetMap has **`1`** public truck parking for the whole country, so the planner will show its *"few parkings known"* notice. If you know one, please add it to OpenStreetMap.
- **Fixed: some rest areas did not appear on the map.** **`401` of `5,969`** published rest areas lie far from any truck parking — mostly in Greece (`110`), Romania (`87`), Italy (`83`), Finland (`28`), and Croatia (`27`) — and were skipped on some routes because the country bounding box covered only truck parkings. They return with the next data build.
- **Cleaner lists:** border crossings are no longer shown as rest areas (also cleans `HR`, `RS`, `SI`). Private flats with personal names (`45` in `BA`), care homes, and student residences mapped as guest houses are left out. **`116/116` smoke · `1,178/1,178` full.**

## 2 January 2027 — v0.2.76 + **PR #11** (**30 countries live — Finland `FI`!** + `SE, EE, LV, LT` main-road upgrade)
- **Finland (`FI`) published — 30th European country (`PR #11`, `41dcbf0`):** **`103`** TIR parkings (`28` WC, `3` showers, `3` *Customers only*, **`27` *Trucks only***), **`909`** unconfirmed rest areas (**`#1` in Europe**, ahead of `ES 889` and `IT 758`; `99` WC, `1` shower, `351` no toilet), **`16`** *Safe Pair*, and **`689`** exit/trunk hotels (`280` on `trunk`; `46 + 52 KB`).
- **New 30-country live totals:** **`10,458` TIR parkings** · **`2,284` *Safe Pair*** · **`68,119` exit/trunk hotels** (`1,810` trunk, `62,477` junctions) · **`5,969` unconfirmed rest areas (`28` countries)** · **`3,561,879` open surface lots**. Exit-hotel gzip budget: `2,008 / 4,096 KB` (`49.0 %`). Static PL/DE pages updated automatically.
- **Sweden & Baltic states main-road upgrade (`v0.2.76`, takes effect on next Group C rebuild):** enables `trunk` rest areas and `trunk` hotels in **`SE, EE, LV, LT`**, plus `primary` rest areas in **`SE` (`+107`), `LV` (`+18`), and `LT` (`+33`)** (excluded in `EE` — would only add `5` Tallinn stations). Overpass sample jumps (`02 Jan 2027`):
  - **Rest areas:** `SE` **`43 → 422`**, `LT` **`16 → 90`**, `LV` **`0 → 42`**, `EE` **`0 → 14`**.
  - **Hotels:** `SE` `1,142 → 1,419`, `LT` `224 → 335`, `LV` `41 → 210`, **`EE` `13 → 102`**.
  - Also treats OSM `truck=*` like `hgv=*` (when `hgv` is unset — rescues a third of Estonia's TIR parkings: **`26 → 39`**!) and filters local car washes, tyre shops, forest picnic spots (`LT/LV/EE`), shelters, and hostels. First screen stays **`276 KB` gzip**; **`115/115` smoke · `1,177/1,177` full**.

## 2 January 2027 — **PR #10** (**29 countries live — Ireland `IE`!** All 3 groups cleaned, **`5,060`** rest areas!)
- **Ireland (`IE`) published (29th European country!):** **`15`** TIR parkings (`11` WC, `6` showers, `4` *Customers only*, `5` *Trucks only*), **`7`** *Safe Pair*, **`60`** rest areas (`20` WC, `4` showers, `10` no toilet), and **`864`** exit/trunk hotels (`265` on `trunk`; `5 + 63 KB`). Shared Geofabrik `ireland-and-northern-ireland` (`422 MB`) download cached once with zero `GB-NIR`/`IE` duplicates!
- **Group B upgraded to `v0.2.67–v0.2.73` (`+643` TIR WC, `+225` TIR showers, `268` locked yards removed):**
  - `FR`: `3,195 → 3,043` TIR (**`2,111` WC**, `279` showers, `146` *Customers only*, `93` *Trucks only*), `552` *Safe Pair*, **`231` rest areas** (`167` WC), `8,409` exit hotels.
  - `BE`: `252 → 240` TIR (`92` WC, `23` showers, `25` *Trucks only*), `34` *Safe Pair*, **`56` rest areas**, `1,362` exit hotels.
  - `NL`: `253 → 217` TIR (`87` WC, `9` showers), `74` *Safe Pair*, **`219` rest areas** (`70` WC), `2,424` exit hotels.
  - `UK`: `232 → 211` TIR (**`141` WC**, **`101` showers**, `29` *Trucks only*), `158` *Safe Pair*, **`62` rest areas** (`30` WC, `17` showers), `5,541` exit hotels.
  - `LU`: `22 → 18` TIR (`9` WC, `3` showers), `1` *Safe Pair*, **`4` rest areas**, `100` exit hotels.
- **New 29-country live totals (all 3 groups refreshed!):** **`10,354` TIR parkings** · **`2,269` *Safe Pair*** · **`67,436` exit/trunk hotels** (`1,530` trunk, `61,362` junctions) · **`5,060` unconfirmed rest areas (`27` countries)** · **`3,494,547` open surface lots**. Exit-hotel gzip budget: `1,987 KB` of `4,096 KB` (`48.5 %`). Static PL/DE parking pages automatically updated too.

## 2 January 2027 — v0.2.75 (Finland `FI` ready — `30` countries queued, corridor-bbox test fix)
- **Finland (`FI`) added to Group A (`0.78 GB`, `338,500 km²` incl. Åland — balanced groups `A 10.2 / B 10.0 / C 10.1 GB`):** `CEE` Booking targeting, live EU fuel prices + `2.42 / 2.08 €/l` fallback. Includes **`trunk` hotels & rest areas** (`952 km` motorway vs `7,833 km` trunk) plus **`primary` rest areas** in `FI` only (`+237`, `91` north of `65°`!; `primary` hotels excluded).
- **Smart Finnish / Swedish (`FI/SV`) town resolution:** checked live against Booking — keeps Finnish names where Booking indexes them (*Pietarsaari*, *Tammisaari*, *Karjaa*) and Swedish names where appropriate (*Pargas*, *Mariehamn*; affects `5` hotels).
- **Expected from `02 Jan 2027` Overpass sample (`16 + 21 KB` gzip):** **`~93`** TIR parkings (honest low-coverage notice), **`~906`** unconfirmed rest areas, **`~677`** hotels (`409` exit + `268` trunk), and **`16`** *Safe Pair*.
- **Unblocks Group B (`FR, BE, NL, LU, UK + IE`):** fixed `Test 56` and `sos_point` tests to match production's `corridorBbox` selection (after `v0.2.70` removed the eastmost French parking on Corsica, parking `bbox` stopped covering Frankfurt while `corridorBbox` still did!). Upgraded `simulate_countries.js` to drop extreme edge objects so simulations catch this automatically. First screen stays **`276 KB` gzip**; **`114/114` smoke · `1,176/1,176` full**.

## 1 January 2027 — v0.2.74 (Taps pass through SOS circle & route lines, 90 % phone Help reader, `6,000` hint)
- **Tapping parking markers under map overlays works reliably:** the SOS red radius circle now renders in its own lower pane with `interactive: false` (**`0/6 → 6/6`** parking popups open inside the circle!). Audited and fixed the same SVG-over-canvas stacking issue on the **route line (`0/8 → 8/8`)**, **night rest zone & shifted cyan window (`0/8 → 8/8`)**, **Safe Pair link lines**, and **rest areas on the route line (`0/3 → 3/3`)** — tapping empty route line still moves the overnight slider cleanly.
- **Collapsible Help header on phones (`≤ 768px`):** only a **`48 px`** top bar (title, **`🔍`**, `×`) stays fixed while reading; tabs, search, chips, and articles drop down **over the text** on tap (`aria-expanded`, `toggleHelpNav`), and collapse again on tapping the text, picking a search result, switching tabs, or pressing `Escape`. Portrait reading area jumps **`312 → 760 px` of `844 px` (`90 %`!)**, landscape **`40 → 324 px` (`8×`!)**. Adds a subtle active-filter dot on `🔍` when filtered while collapsed; desktop stays unchanged.
- **Updated Help limit ×6:** fixed the stale `1,500` exit-hotel dot cap mention to **`6,000`** (matches `v0.2.54`).
- **Public showcase updated:** `showcase/src/dom_actions.js` synced byte-identically (`toggleHelpNav`; `MANIFEST.md` SHA-256 verified). First screen: `276 KB` gzip (`+1 KB`). **`113/113` smoke · `1,175/1,175` full.**

## 1 January 2027 — v0.2.73 (Ireland `IE` ready — `29` countries queued, closed/unnamed hotel cleanup)
- **Ireland (`IE`) added to Group B alongside `UK` (`70,300 km²`, first build queued after running Group B):** `UK` Booking targeting, live EU fuel prices + updated `1.84 / 1.67 €/l` fallback (was `1.96 / 1.77`). Fixes Republic of Ireland bounding-box lookup so Dublin, Cork, and Letterkenny no longer resolve to `UK`.
- **Single shared download & zero duplicates:** `UK` (`GB-NIR`) and `IE` (`ISO3166-1=IE`) share Geofabrik's `ireland-and-northern-ireland` (`422 MB`) extract with zero overlapping objects; the build queue now downloads it **once** and removes it only after both countries finish.
- **`trunk` hotels & rest areas ON (`+265` / `+22`):** essential for Kerry, Mayo, and Donegal where there are no motorways (`primary` rest areas `+4` excluded). Expected from `01 Jan 2027` Overpass sample (`2 + 24 KB` gzip): **`~15`** TIR parkings (`1` private yard dropped, `4` *Customers only*, `5` *Trucks only*), **`~61`** rest areas, **`~864`** hotels (`599` exit + `265` trunk), and **`7`** *Safe Pair*.
- **Closed & generic unnamed hotels removed across Europe:** drops listings explicitly marked closed in their title (e.g. *"(Closed)"*) and bare generic names (*"Bed & Breakfast"*, *"Lodge"*) — removes **`24`** noisy entries (`6` closed, `18` unnamed) on each country's next rebuild. First screen stays **`275 KB` gzip**; **`112/112` smoke · `1,174/1,174` full** (`29`-country simulation green).

## 1 January 2027 — **PR #9** (**28 countries live — `NO`, `GR`, `MK`!** Crossed **`10,000`** TIR parkings!)
- **3 new European countries published in one Group C rebuild (`25 → 28` countries!):**
  - **Norway (`NO`):** **`1,075`** TIR parkings (`639` with space counts, **`394`** WC, **`37`** showers, `143` no toilet, **`193` flagged *"May close in snow"***, `3` *Customers only*, `2` *Trucks only*), **`97`** *Safe Pair*, **`792`** hotels (`488` trunk), and **`280`** rest areas (`71` WC, `4` showers, `56` no toilet, **`23` snow-closure**). Live SSB fuel quote verified (`2.50 €` diesel / `2.21 €` petrol, `NOK 10.593`, safely under `2.60 €` ceiling).
  - **Greece (`GR`):** **`19`** TIR parkings (`12` WC, `3` *Customers only*), **`2`** *Safe Pair*, **`873`** exit hotels, and **`368`** rest areas (`168` WC, `5` showers, `83` no toilet) — completes the **`HU → RS → MK → GR`** transit corridor!
  - **North Macedonia (`MK`):** **`14`** TIR parkings (`2` WC, **`9` *Trucks only*** — saved by the `v0.2.69` `hgv=only` fix!), **`136`** exit hotels, and **`2`** rest areas.
- **Group C `v0.2.67–v0.2.72` upgrades & locked-yard cleanup live:** `IT 502 → 479` TIR (`255` WC, `87` showers, `65` *Trucks only*), `ES 125 → 117` (`236` rest-area WC), `HU 139 → 117` (`60` WC, `123` rest-area WC), `SK 116 → 104`, `SE 204 → 195` (`120` WC), `RS 15 → 14` (`67` rest-area WC), `RO 53` (`118` rest-area WC), `DK 103` (`70` WC, `16` showers), `PT 136` (`98` *Safe Pair*).
- **New 28-country live totals:** **`10,564` TIR parkings** · **`2,334` *Safe Pair* hotels** · **`66,532` exit/trunk hotels** (`60,844` junctions, `1,265` trunk hotels) · **`4,428` unconfirmed rest areas** (`21` countries) · **`3,457,271` open surface lots**.
- **CI fix (`af0c86b`):** added `pl/*.html` and `de/*.html` alongside `pl/**/*.html` and `de/**/*.html` in `rebuild-osm-data.yml` so root `/pl/` and `/de/` landing pages are always committed inside data PRs (preventing `Test 95` drift on future country additions).

## 1 January 2027 — v0.2.72 + **PR #8** (Norway `NO` ready, *"May close in snow"* badge, `407` locked Group A yards removed!)
- **`PR #8` (Group A cleanup live):** removes **`407` locked/private/closed factory yards** across Group A (`DE 2,943 → 2,673`, `PL 804 → 734`, `AT 358 → 324` — coverage honestly flips `ok → low`, `CZ 184 → 159`, `CH 111 → 103`), updating *Safe Pair* (`2,326 → 2,264`), exit hotels (**`64,719`**, `+49`), and rest areas (**`3,778`** in `18` countries).
- **Norway (`NO`) added to Group C (queued with `MK` & `GR` → `28` countries!):** `5` Geofabrik extracts (`1.38 GB`, excl. Svalbard — balanced groups `A 9.4 / B 10.0 / C 10.1 GB`), `CEE` Booking targeting, live SSB fuel prices + `2.50 / 2.21 €/l` reference fallback. Includes **`trunk` hotels & rest areas** (`+484` hotels, `+257` rest areas — Norway has only `666 km` of motorway vs `8,967 km` of `trunk`, so without them there are zero hotels north of `64°`!). Expected from `01 Jan 2027` Overpass sample: **`~1,071`** TIR parkings (`940` official rest areas; `405` fit `1–2` trucks, `116` fit `5+`), **`~278`** unconfirmed rest areas, **`~790`** hotels, and **`97`** *Safe Pair* (`28 + 23 KB` gzip).
- **New *"May close in snow"* badge (`bit 512`, format `4`):** `193` parkings and `23` rest areas in `NO` are marked as closing in snow or outside summer — now surfaced in popups, **What do the icons mean?**, *Safe Pair* cards, and 6 help guides. Multilingual northern town names (`«Kárášjohka - Karasjok»`) use Norwegian `name:no` for Booking; camp schools & hospital hotels are excluded. First screen stays **`275 KB` gzip**.

## 1 January 2027 — PR #7 (Group A live: **DE WC `33 → 1,745`, showers `5 → 407`**, **`3,777` rest areas** across `18` countries)
- **Massive amenity jump from `v0.2.67–v0.2.68`:** live OpenStreetMap data for Germany (`DE`) jumped from **`33 → 1,745` toilets (`53×`!)** and **`5 → 407` showers (`81×`!)** — immediately reflected on the static PL & DE parking guides too.
- **`+689` unconfirmed motorway rest areas across Group A (`3,777` total in `18` countries):** `DE 300`, `PL 218`, `CH 93`, `AT 51`, `CZ 27` (plus `DE` TIR `2,941 → 2,943`, open surface lots `3,393,628`).
- *Note:* PR #7 was built just before `v0.2.70`; the running Group A rebuild cleans out the locked `private`/`permit` company yards next.

## 1 January 2027 — v0.2.71 (Greece `GR` ready — completes `HU → RS → MK → GR`, `110/110` smoke!)
- **Greece (`GR`) added to Group C (first build queued alongside `MK`):** `greece` Geofabrik extract (`344 MB`, `132,000 km²`, whole country incl. islands), `CEE` Booking targeting, live EU fuel prices already active (fallback `1.79 €` diesel / `1.89 €` petrol). Includes `trunk` rest areas (`+23`, covering the 45 km A1 border stretch from `MK` to Thessaloniki incl. SEA Polykastro); excludes `trunk` hotels (`+271`, zero on that corridor).
- **Expected from `01 Jan 2027` Overpass sample (`~32 KB` gzip):** **`~17`** TIR parkings (after `v0.2.70` drops `2` private yards and labels `3` *"Customers only"*), **`~367`** unconfirmed rest areas, **`~873`** exit hotels, and **`2`** *Safe Pair* matches (honest low-coverage notice shown).
- **Greek ELOT 743 transliteration & cleaner hotel filtering:** prefers `name:el-Latn → name:en → int_name` before road-sign-standard ELOT 743 transliteration (handles `Aggeliki → Angeliki`, `Mpali → Bali`, `Efzonoi → Evzonoi`, diaeresis, homoglyph `«Ηotel» → «Hotel»`, `Ξενοδοχείο → Hotel`; towns strictly by letters: `Athina`, `Patra`). Also filters out refugee reception centres and nursing homes mistakenly tagged as `hotel` (`3` removed in Greece; `0` in existing 25 countries). Help examples updated to **`NO, AL`**.
- **QA milestone:** **`110/110` smoke tests** and **`1,172/1,172` full regression checks** (`27`-country simulation green).

## 1 January 2027 — v0.2.70 (Closed & private TIR parkings removed, Customers / Trucks-only labels)
- **Removes locked company gates from TIR parkings:** one shared `truckParkingAccess` rule excludes `access=private`, `permit`, `delivery`, `destination`, `access=no` without an explicit `hgv` tag, and closed/construction/disused lots (*"gesperrt"* with `access=no`). Data check showed only **`3 %`** (`14` of `481`) of `private` lots sit on motorway rest areas (vs `59–76 %` of public ones) — they are mostly BMW, Tesla, and EDEKA factory yards.
- **Honest restricted-access badges (`bits 128 & 256`, format `4`):** keeps real truck stops with clear labels across popups, **What do the icons mean?**, *Safe Pair* cards, and all 6 help guides: **`Customers only`** (`access=customers`) and **`Trucks only`** (`access=no` with `hgv=yes|designated|only`, or `hgv=only`). A private yard next to a motorway no longer hides a legitimate unconfirmed rest area.
- **Expected honest cleanup on rebuild (not a regression — documented in each data PR):**
  - **TIR parkings:** `DE` `2,941 → 2,657`, `PL` `804 → 736`, `FR` `3,195 → 3,037`, `IT` `502 → 474`, `ES` `125 → 115`, `RS` `15 → 12`.
  - ***Safe Pair*:** `DE` `553 → 507`, `FR` `607 → 550`, `IT` `133 → 121`, `ES` `64 → 55`, `RS` `12 → 9`, `PL` `177 → 175`.
  - First screen: `275 KB` gzip (`+1 KB`).

## 1 January 2027 — v0.2.69 (North Macedonia `MK` ready + `hgv=only` truck-parking fix)
- **North Macedonia (`MK`) added to Group C (first build queued):** closes the middle link of the **`HU → RS → MK → GR`** transit corridor (`macedonia` extract, `25,700 km²`, exit hotels & motorway rest areas only — `trunk` off). Expected from the `01 Jan 2027` Overpass sample: **`~13`** TIR truck parkings (honest low-coverage notice), **`~1`** rest area, and **`~136`** exit hotels. Adds regulated reference fuel prices (**`1.42 €` diesel / `1.39 €` petrol**, ERC `29 Dec`, never compared with live EU quotes), `CEE` Booking targeting, fallback bounding box, and updated 6-language help examples (`NO, GR`).
- **Smart Macedonian Cyrillic → Latin names:** prefers `name:mk-Latn → name:en → int_name` before letter-by-letter transliteration (`ѓ→gj, ќ→kj, ѕ→dz`), so *Meriot* / *Siti Palas* stay *Marriott* / *City Palace* while towns stay consistent with hotel addresses. Serbian transliteration is untouched.
- **Europe-wide `hgv=only` bugfix:** previously ignored by the truck-parking classifier (`9` of `13` parkings in `MK` were missing!). Now classified as **TIR parking** except `access=private|permit` company yards (takes effect per country on its next rebuild: `DE +21`, `PL +5`, `RS +2`, `ES +2` in OSM).

## 1 January 2027 — v0.2.68 + **25 countries live** (PR #6: Serbia `RS` & `3,088` unconfirmed rest areas)
- **Serbia (`RS`) is now live — 25 European countries published:** **`15`** TIR truck parkings (`0.19 / 1,000 km²`, honest low-coverage notice), **`12`** walkable *Safe Pair* hotels, **`318`** motorway-exit hotels, and **`128`** unconfirmed motorway rest areas (names in Serbian Latin, Kosovo excluded as `XK`).
- **First live wave of unconfirmed rest areas across Group C (`3,088` sites in `13` countries):** `ES 889`, `IT 758`, **`RO 529`** (motorway + `trunk`), `HU 171`, `BG 169`, `HR 145`, `RS 128`, `SI 73`, `PT 59`, `DK 57`, `SK 48`, `SE 44`, `LT 18` — all strictly excluded from TIR counts, density warnings, and *Safe Pair*, with ***"Trucks park here? Report"*** active.
- **Legend wording & enclosing rest-area amenities (`v0.2.68`):** all 6 languages now clarify ***"on site or within 150 m (straight line)"*** for WC and shower icons inside **What do the icons mean?** and in-app help guides. TIR parkings inside real `rest_area` / `services` outlines (never rough bounding boxes) now inherit WC, shower, and explicit `toilets=no` from the enclosing area (Overpass sample: `DE` WC **`1,459 → 1,728 / 2,915`**, shower `328 → 414`; `PL` WC `292 → 304`, shower `76 → 83`; `ES` WC `14 → 20`, shower `4 → 6`). `DE`/`PL` updates go live on the next **Group A** rebuild.

## 1 January 2027 — v0.2.67 (Nearby standalone toilets & showers within `150 m`)
- **Fewer *"not marked"* badges across Europe:** the offline OpenStreetMap builder now links standalone `amenity=toilets` and `amenity=shower` objects within **`≤ 150 m`** of TIR parkings and unconfirmed rest areas — without changing file format (`4`), row counts, parking density, or *Safe Pair*.
- **Real Overpass sample jumps (`01 Jan 2027`):**
  - **TIR parkings with WC:** `PL` **`4 → 292`** of `782` (**73× more!**), `ES` **`2 → 14`** of `126`, `RO` **`0 → 7`** of `50`.
  - **TIR parkings with shower:** `PL` **`1 → 77`**.
  - **Rest areas with WC:** `ES` `186 → 234` of `884`, `PL` `127 → 169` of `219`, `RO` (motorway) `81 → 86` of `101`.
- **Safety & honesty rules:** excludes closed, private, permit-only, disused, abandoned, construction, locked, and seasonal sites; **never** attaches toilets/showers on the opposite side of a motorway (unwalkable mirror rest areas — blocked `6` false toilets in `ES`); never marks a free parking as paid just because a nearby toilet charges a fee; and overrides an explicit `toilets=no` only for clearly public facilities (`access=yes|public|permissive`). Changes go live per country group as each rebuilds (starting with **Group A** for `PL`).

## 31 December 2026 — v0.2.66 (Honest amenity badges, icon legend, `RO` `trunk` rest areas & driver feedback)
- **Honest white-popup badges (`poi_info.js`, live immediately):** replaces silent gaps and mismatched emoji with crisp self-hosted icons (`AM Icons`, `92` glyphs, `+0.5 KB`) and clear labels that never leave an empty row — explicitly distinguishing **`WC`**, **`No toilet`** (new `FLAG.noToilets = 64`), **`Toilet not marked`**, and **`Amenities not marked`** (immediately helpful for **`7,338` of `9,929`** published TIR parkings that lack amenity tags in OSM).
- ***"What do the icons mean?"* modal:** standalone legend popup accessible from both parking popups and the map legend (fits cleanly on small mobile viewports).
- **Romania (`RO`) main-road (`trunk`) rest areas:** expands `RO`'s `restAreas` layer from `101` motorway sites to **`~518`** (`+417` along `trunk` roads, `6.8 KB` gzip; `4` auto-repair shops filtered out). Strictly excluded from TIR counts, density warnings, and *Safe Pair*.
- ***"Trucks park here? Report"*** button inside rest-area popups: opens the existing `/api/feedback` form pre-filled with the parking type and exact coordinates (opt-in checked, blocks sending an unanswered prompt, never sends coordinates to GitHub; no server/worker changes needed).
- **Public showcase updated:** `showcase/src/dom_actions.js` and `showcase/src/feedback_report.js` synced byte-identically (`MANIFEST.md` SHA-256 verified). First screen: `274 KB` gzip (was `271 KB`).

## 31 December 2026 — v0.2.65 (Unconfirmed motorway rest areas — separate honest layer)
- **Motorway rest areas without a truck tag (`rest_areas.js`):** displays `highway=rest_area` and `services` lacking any `hgv` / `parking:hgv` / `capacity:hgv` tag as a **white circle with a grey ring**, strictly separate from verified TIR parkings, density metrics (`per1000km2`), *"low data"* notices, and *TIR Safe Pair* links.
- **Smart defaults & low weight:** automatically turns on along routes or SOS zones with sparse TIR data (gap `> 100 km`, country `< 2 / 1,000 km²`, empty SOS zone); everywhere else, a summary row offers a **Show / Hide** toggle (preference kept for the session, `1 km` route corridor, drawn beneath TIR pins). Old country files keep working seamlessly until each group rebuilds.
- **Expected impact from OSM samples:** `ES ~885`, `IT ~762`, `DE ~309`, `FR ~228`, `PL ~223`, `BG ~149`, `RS ~127`, `RO ~101` (`+1.4…+15 KB` gzip per country file; first screen `271 KB` gzip vs `269 KB`). Also finishes replacing `Serbia` with `North Macedonia` in all 6 in-app help guides and syncs `showcase/src/dom_actions.js` (`MANIFEST.md` SHA-256 verified).

## 31 December 2026 — v0.2.64 (Serbia `RS` ready in OSM pipeline — `HU → BG / GR` corridor)
- **Serbia (`RS`) added to the Geofabrik rotation (Group C, first data build queued):** closes the main transit gap between Hungary, Bulgaria, and Greece. Based on a live Overpass sample (`31 Dec 2026`), the first build is expected to bring **`~13` TIR truck parkings** (`0.17 / 1,000 km²` — triggers the honest *"low data, follow road signs"* warning), **`~12` walkable *Safe Pair* hotels**, and **`~318` motorway-exit hotels** (`~265` on the main transit corridor, `~11 KB` gzip). Kosovo is excluded (`XK` is a separate extract).
- **Automatic Serbian Cyrillic → Latin names:** prefers explicit `name:sr-Latn` tags and transliterates all 30 Serbian Cyrillic letters (handling `Љ → Lj` / `ЉУБИЋ → LJUBIĆ`) across hotel, brand, city, and place names while leaving non-Serbian Cyrillic untouched. Also filters generic lodging placeholders (*sobe*, *apartmani*, *prenoćište*, *konačište*, *pansion*, *smeštaj*).
- **Honest fuel, Booking & help updates:** replaces the European average with Serbia's capped reference prices (**`1.92 €` diesel / `1.59 €` petrol**, never compared against live quotes from other countries), confirms Booking `CEE` region targeting, adds fallback bounding box coordinates, and updates help examples of countries without data across all 6 languages to **`NO, MK`** (`tools/sync_countries.js` will automatically bump `24 → 25` once the data PR merges). Note: transit through `RS` falls under **AETR** while the planner estimates schedules using **EC 561/2006**.

## 31 December 2026 — v0.2.63 (German 16-state borders for regional truck-ban holidays)
- **Exact regional holiday checks in Germany:** added lazy-loaded **`15.7 KB` gzip** Natural Earth borders for all **16 German federal states** (`data/de_states.json`). Downloaded **only** when a planned route crosses Germany on a regional holiday (*Fronleichnam*, *Reformationstag*, *Allerheiligen*) — first-screen weight stays virtually unchanged (`~269 KB` gzip).
- **Real-world example (`Fronleichnam 27 May 2027`):** *Berlin → Leipzig* shows **no warning**, while *Berlin → Munich* flags the ban starting at entry into Bavaria (`11:29`) and the departure button suggests `18:45`.
- **Honest fallback:** if the border file fails to load, the planner reverts to the previous *"possible ban"* notice listing the affected states (retried on the next calculation). French regional dates stay listed as conditional.

## 31 December 2026 — **24 / 24 countries live** (PR #5: Switzerland `CH` + Group A refresh)
- **Switzerland (`CH`) published — completing all 24 initially planned European countries:** **`111`** TIR truck parkings, **`50`** walkable *Safe Pair* hotels, and **`1,863`** motorway-exit hotels (with honest `low` coverage notice at `2.69 / 1,000 km²`).
- **Fresh Group A rebuild (`DE`, `AT`, `CZ`, `PL`):** added **`+6,632`** exit hotels overall (incl. `DE` `10,973 → 14,201`, `AT` `1,588 → 2,228`, `CZ` `1,167 → 1,584`, `PL` `1,748 → 2,232`), **`+142`** TIR parkings (`9,929` total), **`+50`** *Safe Pair* hotels (`2,314` total), and **`+112,422`** checked open surface lots (`3,381,140` total).
- **Automated country-count sync verified in production:** all 6 language dictionaries, guide packs, landing pages (`/pl/`, `/de/`), `index.html`, `llms.txt`, and `README.md` switched to **`24`** automatically.

## December 2026 — v0.2.62 (Switzerland CH dataset ready — automated 24-country sync)
- **Automated country-count sync in data PRs:** every OpenStreetMap rebuild pull request now automatically updates published country counts across all 6 guide packs, About texts, landing metadata, `llms.txt`, and `README.md` directly from the dataset index — no manual drift when Switzerland (`CH`) goes live.
- **Ready for the 24th country (`CH`):** full Group A (`DE, AT, CH, CZ, PL`) simulation passes **`1,163/1,163`** regression checks and **`101/101`** smoke tests. Honest low-coverage warning threshold (`4.0`) stays enabled for `CH`, and guides now reference `NO` / `RS` as examples of unmapped countries.

## December 2026 — v0.2.61 ("Depart at … — no bans" button, 100/100 smoke tests)
- **One-tap clean departure (`≤ 72 h`):** directly beneath the driving-ban warning, a new button calculates the earliest ban-free departure time, fills the departure date/time fields, and recalculates the route (shifting the whole EC 561 shift, break, and rest plan together).
- **Honest & stricter guardrails:** blocks entire unpublished `FR` Saturdays, treats regional and conditional bans (`CH` van + trailer) as banned, and explicitly names checked countries when a route also crosses countries without a calendar (e.g. `NL`, `SK`). Hidden in *Shift in Progress* (extending an active shift would violate daily spread), *Road Trip*, *SOS*, and offline copies, or when no clean window exists within `72 h`. Notes clearly that nighttime and local bans outside `CH` are not checked.
- **Public showcase & QA milestone:** `showcase/src/dom_actions.js` synced (`MANIFEST.md` SHA-256 verified), private test suite crosses **`100/100` smoke checks** (`1,162+` full regression).

## December 2026 — v0.2.60 (Switzerland CH bans + permitted weight selector in B2B Fleet)
- **Switzerland (`CH`) added — now 8 countries in the offline driving-ban calendar (format 3):** covers Swiss Sundays & holidays (`00:00–24:00`) plus the **nightly ban (`22:00–05:00`)**, noting cantonal holiday scope (`26.12.2026` correctly unbanned; `26.12.2027` banned).
- **Permitted vehicle weight (`GVW`) selector in B2B Fleet:** bans now apply each country's exact legal weight threshold (**`CH` `3.5 t`**, **`PL` `12 t`**, **`DE / AT / FR / IT / CZ / HU` `7.5 t`**) and country-specific trailer rules. Saved in storage and `#waybill=v1:` links (field `g`). Road Trip mode is untouched.
- **Static PL & DE ban guides refreshed** for all 8 countries, and `showcase/src/dom_actions.js` synced (`MANIFEST.md` SHA-256 verified).

## December 2026 — v0.2.59 (8 static PL/DE SEO pages, clean sitemap, offline shell fix)
- **8 static Polish & German pages built from live data:** `/pl/`, `/de/`, plus 3 topics × 2 languages — **2.5–3.5 t van tachograph**, **TIR parkings in DE & FR**, and **7-country truck bans** — each with self-canonical URLs, `hreflang`, `BreadcrumbList`, and deep links into the planner (`?vehicle=`). First-screen app weight stays **`266 KB` gzip**.
- **Clean Search Console setup:** removed `?lang=` duplicates from `sitemap.xml` (`9` real self-canonical URLs), added `Disallow: /cdn-cgi/` to `robots.txt`, and fixed `sw.js` navigation caching so visiting a landing page never overwrites the offline app shell.
- **Deploy polish:** preserved non-breaking spaces in `tools/build_dist.js` so large counts never wrap mid-number, and switched Nginx fallback to true `404` (no soft-404 pages).

## December 2026 — v0.2.58 (54 % lighter first screen: 584 → 266 KB gzip)
- **Single-language startup:** language packs are now split into 6 files (`en`, `pl`, `de`, `ru`, `ua`, `be`), so first visits download only the active language (`~12–15 KB` gzip instead of `~84 KB`). All 6 remain cached offline by the service worker.
- **Deferred hotel catalogue:** `hotels_data.js` (`78 KB` gzip) loads after the first screen without blocking the map or form (first route waits safely if needed).
- **Zero-dependency deploy minification:** strips comments, indentation, and blank lines in the deployed copy with AST-equivalence verification — readable stack traces stay intact and only allow-listed files are published.

## December 2026 — v0.2.57 (truck driving-ban calendar expanded to 7 countries: FR, IT, CZ, PL, HU)
- **Now covering `DE`, `AT`, `FR`, `IT`, `CZ`, `PL`, and `HU` (B2B Fleet only):** upgraded the offline driving-ban calendar to format 2 (seasonal windows, per-day hours, holiday eves, and unpublished-date warnings) across **203 dates** with official legal references.
  - **France (`FR`):** unpublished `2027` summer/winter Saturdays are explicitly flagged *"check"* instead of assuming the road is free.
  - **Poland (`PL`):** regular Sundays are free; restrictions apply to public holidays and designated eves.
  - **Hungary (`HU`):** active from `2026-12-24` (when the current schedule took effect).
  - **Italy (`IT`):** covers `DM 325/2025` (`2026`) and `DM 282/2026` (`2027`, pending *Gazzetta Ufficiale* publication).
  - **Van + trailer toggle:** remains **Germany-only** (`§ 30 Abs. 3 StVO`) because the weight thresholds in the other six countries sit above a `3.5 t` van with trailer. Road Trip mode is untouched.

## December 2026 — v0.2.56 (in-app feedback form, "No parking" reports & strict privacy)
- **Direct in-app report submission (`/api/feedback`):** users can submit bug reports, ideas, and **No parking** flags right inside the planner without needing a GitHub account or a mail app.
- **Opt-in coordinates & strict privacy:** coordinates (map centre, only at zoom `≥ 11`) are sent **only** if explicitly ticked — never sent to GitHub. Request logs are off, IP addresses are never included in emails (rate-limited via a short-lived daily-salted hash: `5/h` per address, `50/day` global), and emails are deleted within `90` days after closing.
- **Resilient fallbacks:** if offline, rate-limited, or before the endpoint is enabled, your message stays in the text box with one-tap **Copy**, `mailto:`, and a quiet GitHub link.
- **Public showcase updated:** `showcase/src/feedback_report.js` and `showcase/src/dom_actions.js` synced byte-identically (`MANIFEST.md` SHA-256 verified).

## December 2026 — v0.2.55 (DE & AT Sunday/holiday driving-ban warnings, ±50 km focus window)
- **Germany & Austria Sunday / holiday truck-ban warnings (B2B Fleet only):** built-in offline `2026–2027` calendar checked against your route's actual shift hours, breaks, and countries (e.g. a New Year's route into Germany flags `Fri 1 Jan 07:00–11:12, ban until 22:00`).
  - **Germany (`§ 30 Abs. 3 StVO`):** covers trucks `> 7.5 t` **and** commercial goods vehicles with any trailer (new **With a trailer** checkbox for **3.5 t vans**, also saved in `#waybill=v1:` links); regional holidays note which federal states observe them.
  - **Austria (`§ 42 StVO`):** covers the weekend ban from **Saturday 15:00** plus Sundays & public holidays until `22:00` (a `3.5 t` van towing a trailer `≤ 3.5 t` is outside `§ 42`, so the trailer checkbox applies to `DE` only).
  - **Explicit disclaimer:** nighttime, summer, local bans, and other countries are not checked yet; dates outside `2026–2027` show *"no data"*, never *"no ban"*. Road Trip mode is unaffected.
- **`±50 km` overnight hotel window on mega-routes:** when a route exceeds `6,000` mapped exit hotels, **100 % of hotels within `±50 km`** around the selected overnight slider position are shown while the rest of the route is evenly sampled.

## December 2026 — v0.2.54 (full-route hotel dots up to 6,000, cleaner map labels)
- **Exit hotels to the very end of long routes:** lifted the map-layer cap from `1,500` to `6,000` with even sampling across the whole route when exceeded (e.g. Kraków → Saint-Tropez now shows all `2,115` exit hotels; extreme `13,883 km` loops sample evenly end-to-end instead of stopping at `1,200 km`).
- **Faster, overlap-free route labels:** dynamic milestone spacing (`250 / 500 / 1,000 km`) and viewport placement cut labels on mega-routes from `1,385` down to `6–16` (`14×` faster on mobile).
- **Cleaner UI:** removed duplicate emoji icons on the **Road Trip** / **B2B Fleet** switch and fixed the mobile cookie-banner button overflow.

## December 2026 — v0.2.52 – v0.2.53 (one-shot "Pick on map", author metadata & cleaner focus)
- **One-shot "Pick on map" (SOS & Hotels Near Me):** after placing the orange search point, the map automatically exits pick mode so you can tap hotels and parkings normally; tap **Pick on map** again (highlighted amber) to move the point.
- **Cleaner map focus & point popup:** clicking the route line no longer draws a bounding rectangle around it (keyboard Tab focus stays visible), and the search-point popup is narrower with generous auto-pan margins.

## December 2026 — v0.2.47 – v0.2.51 (unified sleeper-bed pin brand, −93% PNG size, tooltip fix)
- **Grid-snapped sleeper-bed pin everywhere (v0.2.51):** refined the white bed silhouette to a crisp sleeping-person mark snapped to the `28.5`-unit pixel grid (`74 / 89 / 92%` sharp pixels at `16 / 32 / 64 px`), re-rendered across browser tabs, header emblem, PWA icons, and the `og:image` banner.
- **Unified header logo & link preview (v0.2.50):** the header emblem (`80×80` WebP, `1.8 KB`) and `og:image` banner (`1200×630`) now share the exact same sunset-to-violet vector pin as browser tabs and PWA icons.
- **B2B mode tooltip polish (v0.2.49):** the EC 561/2006 hint now appears only when hovering or focusing the **B2B Fleet** button while in **Road Trip** mode, with the arrow centered under that button.
- **New brand icon across browser tabs & PWA:** pure vector `favicon.svg` combining a **route map pin** (location on the route), a **crisp white bed** (overnight rest), and a **sunset-to-night gradient** (driving into the night) — cropped edge-to-edge for clear legibility at `16 px` and `32 px`.
- **93% lighter PNG icons:** `favicon-32`, `apple-touch-icon`, `192×192`, `512×512` and `maskable-512` re-rendered from the vector source (`~708 KB → ~47.5 KB`).

## December 2026 — v0.2.46 (clean initial URL & honest mode metrics)
- **Clean landing URL:** opening `/` keeps `https://automotel.eu/` clean and indexable instead of rewriting the demo route into `?stops=` query parameters; custom routes write to the URL from the first user action.
- **Honest mode switch metric & cleaner console:** `mode_switch` fires only on actual user clicks, and missing `*.map` files return `404`.

## December 2026 — v0.2.45 (self-hosted fonts, instant demo route & road warnings)
- **Self-hosted icons and fonts:** trimmed icon font (`AM Icons`, 89 icons, ~9.5 KB) and local variable `Inter` (`400–700`), removing all external style and font CDNs.
- **Instant demo route & honest analytics:** the initial Warszawa → Berlin demo loads from a local file with zero requests to the public routing server; route calculation events count only human actions, and route failures are tracked anonymously.
- **Vehicle-profile & shift warnings:** clear note under route summary for trucks (height, weight and truck bans not covered by car routing) and campers, plus an in-shift `13 / 15 / 21 h` spread warning and an updated OpenStreetMap "Fix map" attribution link.
- **New link preview banner (`og:image`)** featuring car, cruiser motorbike, campervan, semi-truck and roadside hotel.

## December 2026 — v0.2.44 (night Booking dates, resilient country loading & local Leaflet)
- **Night arrivals (`00:00–04:59`):** Booking.com links automatically shift check-in to the previous night with a clear note on the card.
- **Reliable offline & data loading:** retries on temporary errors, clear notice with a **Retry** button if a country file fails to load, line-based country selection (fewer downloads on long routes), separate persistent country-data cache, lighter service worker, and **self-hosted Leaflet 1.9.4**.

## December 2026 — v0.2.42 – v0.2.43 (reliability & accuracy wave)
- **Accurate addresses & offline routes:** full addresses stay intact with saved coordinates; offline copies match polyline segments instead of simplified vertices (no missing truck parkings).
- **Safer GPS & sharing:** no fallback city when GPS is unavailable; race-safe switching between routes, SOS and "Near me"; robust URL-safe share links that preserve user settings; raw live OSM cache filtered per vehicle; comma-safe `?stops=`; `45 h` weekly rest warning after 6 shifts; proper in-shift arrival clock.

## December 2026 — v0.2.40 – v0.2.41 (modular UI & route-first positioning)
- **Route-first focus:** hotels, parking and rest stops for every road traveller in 23 published countries, with B2B tachograph tools as a pro mode. Country-level price estimates are **opt-in** (off by default inside **⚙ View**).
- **Modular **⚙ View** panel:** toggle 15 widgets with dependency rules, **Simple / Pro / Custom** presets, hidden-setting chips, compact `26 px` map zoom, **Booking + 📌** buttons directly inside map popups, and mobile **Back** above the zoom buttons.

## December 2026 — v0.2.37 – v0.2.39 (pinned stays & mobile map polish)
- **📌 Pinned stays:** pin one chosen hotel per night from cards, popups or the slider; syncs to **Google Maps** (route or day route), driver waybills and PDF QR codes.
- **Mobile map controls:** auto-fit route framing, draggable map/panel divider with **🔒**, **ⓘ** layer legend, Android **Back** button support, and clearer parking/hotel markers.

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

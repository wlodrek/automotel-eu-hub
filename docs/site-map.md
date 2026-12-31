# Site map — what is where on automotel.eu

A one-page tour of the planner. The same interface is served on automotel.eu and auratir.com.

## 1. Header
- **Language** — EN, PL, DE, RU, UA, BE. The choice is remembered on your device.
- **Theme** — light or dark.
- **⚙ View** — toggle 15 widgets (with dependency rules), pick **Simple / Pro / Custom** presets, toggle opt-in country price estimates (off by default), or enable always-unlocked mobile map resizing.
- **Help** — guides and a glossary with search, in all six languages.

## 2. Mode
- **Trip** — cars, campers and motorbikes: a comfortable daily distance and hotels at motorway exits.
- **Fleet** — trucks and 3.5 t vans: tachograph shifts under EC 561/2006. Fleet mode has two roles:
  - **Dispatcher** — plans the route and sends it to the driver;
  - **Driver** — sees the plan.

## 3. Route form
- **From / To**, plus optional waypoints. Waypoints can be reordered or removed.
- **Vehicle** — truck, 3.5 t van, car, camper or motorbike. Campers can set their height, so low-clearance hotels are filtered out.
- **Permitted weight (`GVW`) & trailer (fleet)** — sets the legal mass class so driving bans match each country's threshold (`CH` `3.5 t`, `PL` `12 t`, `DE/AT/FR/IT/CZ/HU` `7.5 t`), plus **With a trailer** for `3.5 t` vans.
- **Crew** (fleet) — single driver or a two-driver crew.
- **Start time**, and optionally a 10-hour driving day (allowed twice a week).
- **Calculate** builds the route and the rest plan.

## 4. Results
- **Summary** — distance, driving time, number of shifts, tolls and fuel estimate, vehicle-profile note (truck/camper), **8-country driving-ban banner** (incl. Switzerland's nightly `22:00–05:00` ban, regional/pending disclaimers, and a one-tap ***"Depart at … — no bans"*** button within `72 h`), plus warnings for countries with little or failed parking data.
- **Shift tabs** — one tab per driving shift. Each tab has an overnight stop card with:
  - truck parking or hotels nearby (with night-arrival Booking dates shifted to the previous night for `00:00–04:59`);
  - **TIR Safe Pair** (a parking with a hotel within walking distance);
  - **📌** pin-your-stay button (also directly inside map popups next to Booking.com) synced to Google Maps and PDF QR codes;
  - links to book a hotel.
- **Rest-point slider** — move the overnight stop earlier or later along the route.
- **Fuel advisor** — where filling up across a border saves money.

## 5. Map
- **Layers** — roads, dark and satellite.
- **Markers** — the route, overnight stops, truck parkings, **unconfirmed motorway rest areas** (white circle with grey ring, toggleable separately in low-data corridors) and corridor hotels.
- **Legend** — explains the active map layers (auto-hides unused rows; includes the unconfirmed rest-area ring when toggled on) and links to the **What do the icons mean?** popup explaining amenity badges (`WC`, `No toilet`, `Toilet not marked`, `Amenities not marked`, shower, guarded, fee, unconfirmed access).
- **Driver feedback from popups** — rest-area popups include ***"Trucks park here? Report"*** opening the pre-filled `/api/feedback` form (requires an explicit answer and never sends coordinates to GitHub).
- **Mobile view** — switch between the map and the list.

## 6. Sharing and printing
- **Share link** — opens the same plan on another device.
- **Driver waybill** (fleet) — a link the driver opens. It contains no personal data, and the address is cleared from the browser right after it opens.
- **PDF route sheet** — a printable plan with QR codes for every overnight stop. The QR codes are generated in your browser.

## 7. SOS
- **SOS rest stop** — the nearest legal rest point and hotels from your current position. Location is used only on your device.

## 8. Footer
- **Contact** — support and partnership e-mails.
- **Report / Idea** — the report form. See the [README](../README.md#report-a-problem-or-suggest-an-idea).
- **Privacy (GDPR / RODO)** — the privacy notice. See [privacy.md](privacy.md).

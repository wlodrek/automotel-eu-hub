# Worked scenarios — how the planner helps on a real trip

AutoMotel EU (and AuraTIR COM) is built for **everyone travelling by road** — cars, motorbikes, campers, 3.5 t vans and trucks — across Europe. Below are six realistic walkthroughs showing how the features work together.

> **Disclaimer:** examples use realistic European routes for illustration only. Driving times, distances and hotel estimates are advisory — always follow road signs, vehicle height/weight restrictions and your official tachograph record.

---

## 1. Weekend road trip or motorbike tour (no registration)
**Situation:** A couple drives **Kraków → Saint-Tropez** (or rides a touring motorbike) and does not want to sleep inside a random city centre or waste time checking exits.

1. Open [automotel.eu](https://automotel.eu/) in **Road Trip** mode and pick **Car** (or **Motorbike**).
2. Enter `Kraków` → `Saint-Tropez` and press **Calculate**. On mobile, the default **Simple** view keeps only the essentials on screen (tap **⚙ View** any time to reveal extra widgets).
3. Drag the **overnight slider** along the route line: the purple density bar shows where hotels exist near motorway exits, and empty gaps show stretches with few options.
4. Tap a hotel marker on the map to compare its distance from the exit and open **Booking.com** directly for live prices and availability.
5. Tap **📌** to pin your chosen stay for that night (one pin per night), then tap **Google Maps** or **Day route** to open navigation straight to your pinned hotel.

*Why it helps:* you stay right off the highway without scrolling through city-centre traffic, and country-level price estimates are **off by default** (opt-in inside **⚙ View**) so you always judge live prices on Booking.com.

---

## 2. Night arrival after midnight (`00:00–04:59`)
**Situation:** You finish driving at **00:57 on 24 December** and want a room until midday (`11:57`).

- Normal booking tools default to check-in **24 Dec → 25 Dec** (the *next* night), which leaves you standing outside the door at 1 AM.
- When a stop arrives between **00:00 and 04:59**, the planner shifts the Booking link to the **previous night** (`23 Dec → 24 Dec`) and adds a short note right on the card (`Booking: night 23 → 24 Dec`) so you see why.

---

## 3. 3.5 t van on an international run (Mobility Package rules)
**Situation:** Under EU rules (since 1 July 2026), a 2.5–3.5 t van on international transport for hire or reward follows EC 561/2006 driving-time limits and needs a safe place where the van can actually park.

1. Switch to **B2B Fleet** and choose **Van 3.5 t**.
2. The planner calculates legal shifts (4.5 h driving / 45 min break, 9–10 h daily limit) and highlights **open surface parking** (`VAN` badge) rather than underground garages or low barriers.
3. For domestic trips inside countries where EC 561 does not apply to vans, the planner switches automatically to domestic rules (keeping special national rules such as Germany's FPersV in mind).

---

## 4. Two-driver crew + sudden route change or delay
**Situation:** You are driving as a **two-driver crew** (`30 h` shift window, `9 h` rest per driver), you have already driven part of your shift, and dispatch suddenly changes the destination.

1. Switch to **B2B Fleet → In-Shift**, enable **Two-driver crew**, and enter your **shift start time** and **hours already driven**.
2. Add or edit the new destination and press **Calculate** — the planner keeps your GPS position (if allowed) and recalculates arrival from *right now* while tracking the `30 h` window from shift start.
3. If a long delay pushes the shift past the legal spread (`13 / 15 h` single driver, `21 h` crew), a warning banner appears right on screen and on the PDF route sheet.
4. Need to stop immediately? Switch to **SOS rest stop** (GPS or tap a point on the map) to find nearby TIR parkings, **Safe Pairs** (parking + hotel within walking distance) and exit hotels inside your remaining driving time.

---

## 5. Dispatcher → driver handoff (zero accounts, zero server)
**Situation:** A dispatcher plans a multi-day truck route (`Warszawa → Berlin → Paris`), picks the overnight hotels, and sends the plan to the driver's phone.

1. In **B2B Fleet (Dispatcher role)**, calculate the route and pin the chosen hotels (**📌**). For trucks, navigation points to the matched **TIR truck parking** (≤ 700 m) rather than sending a 40-tonne rig into a narrow hotel lane.
2. Click **Waybill** to generate a `#waybill=v1:` link (or print the **PDF route sheet** with **local QR codes** generated right in your browser).
3. The driver opens the link on their phone: the route, shifts and pinned stays load immediately, the `#waybill=` fragment is cleared from the address bar, and the route stays available **offline** (including truck parkings and exit hotels).

---

## 6. Direct route (same-day arrival)
**Situation:** You enter **Warszawa → Berlin** and arrive within one driving day.

- Instead of an empty screen, the card clearly explains that no overnight stop is required (tailored for **Road Trip** vs **Fleet**) and offers a one-tap **Booking.com** search right at your destination.

---

## Looking ahead
The planner focuses strictly on **road travel** today. A lightweight **hitchhiking** mode (building on our road-route engine with intermediate pickup points) is noted on the [roadmap](../ROADMAP.md) as a future idea after the mobile app launch.

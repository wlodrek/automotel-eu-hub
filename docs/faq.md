# FAQ

**Is it free?**
Yes. There is no account and no subscription. The project is supported by affiliate hotel links (see [privacy.md](privacy.md#affiliate-links)).

**Do I need to install anything?**
No. It works in the browser on phones, tablets and computers. You can also "install" it as an app (PWA) from your browser menu. Once loaded, the plan stays available with a weak connection.

**Does it replace my tachograph?**
No. The planner does not read your tachograph or know your real hours. It is a planning aid. The tachograph, road signs and your company's rules always come first.

**Why does the overnight stop come before the end of my shift?**
The planner searches backwards from the end of the shift for a legal place to stop. That way you do not end up on the motorway with no time left. Move the stop with the slider if you know a better place.

**What is "TIR Safe Pair"?**
A truck parking with a hotel within walking distance, so the driver can take a 45-hour weekly rest outside the cab while the truck stays parked.

**Why is there no truck parking in country X?**
Either the country is not covered yet, or OpenStreetMap has few parkings mapped there. See [countries.md](countries.md). You can help by mapping parkings in OpenStreetMap or by opening a [Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml).

**Are the hotel prices real?**
The planner shows typical price ranges per country and hotel class as a guide. The exact price is always on the booking site. The planner never invents a price for a specific hotel.

**Vans (2.5–3.5 t) — do the rules apply to me?**
Since **1 July 2026** they do if your van has a maximum permissible mass **over 2.5 t and up to 3.5 t** and you carry goods **for hire or reward across borders or as cabotage** (Regulation (EU) 2020/1054). In that case you need a second-generation smart tachograph and must follow the EC 561/2006 driving and rest rules.
They do **not** apply to own-account transport (your company's own goods) or to purely domestic trips. Not every van is covered, so check your case with your company or the national enforcement authority. Choose "3.5 t van" in fleet mode to plan shifts, breaks and open parking near the hotel.

**Why was the planner created?**
Because of exactly that change. Idea and first builds: July 2026, right after the rules took effect. Domain and first public prototype: 13 August 2026. Since then: 24 countries planned, six languages.

**Can I see any of the code?**
Yes. Five production modules (QR generator, event delegation, HTML escaping, request queue, report form) are published in [showcase/](../showcase/) with tests and a [live demo](https://wlodrek.github.io/automotel-eu-hub/demo/). Their SHA-256 hashes match the files the live site serves. How the whole system is built is described in [architecture.md](architecture.md).

**Which languages are supported?**
English, Polish, German, Russian, Ukrainian and Belarusian.

**automotel.eu or auratir.com?**
Both open the same planner. auratir.com is an alternative name.

**How do I report a bug?**
Use the **Report / Idea** button on the site, open an issue [here](https://github.com/wlodrek/automotel-eu-hub/issues/new/choose), or write to support@automotel.eu.

# AutoMotel EU · AuraTIR — public hub

[![showcase-ci](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml/badge.svg)](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml)
[![Leak guard](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/leak-guard.yml/badge.svg)](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/leak-guard.yml)

**[automotel.eu](https://automotel.eu/)** (also available as **[auratir.com](https://auratir.com/)**) is a free web planner for truck drivers, 3.5 t vans and road trips in Europe. It plans legal rest stops under the EU driving-time rules (Regulation (EC) No 561/2006) and shows TIR truck parking, budget motels at motorway exits and fuel costs along the route.

## Why it exists: the EU rules of 1 July 2026

On **1 July 2026** the EU Mobility Package (Regulation (EU) 2020/1054) extended the driving and rest rules of Regulation (EC) No 561/2006 to vans as well. They now apply to **vans over 2.5 t and up to 3.5 t used in international transport or cabotage for hire or reward**, which also need a second-generation smart tachograph. Own-account transport and purely domestic trips are not covered by this change, and trucks over 3.5 t were already subject to the rules.

Many van drivers suddenly had to plan shifts, legal breaks and overnight stops, and the tools on the market were made for 40-tonne trucks or for tourists. AutoMotel EU was started to close that gap:
- **July 2026:** idea and first local builds;
- **13 August 2026:** domain and first public prototype online;
- **November 2026:** structured release history (v0.2.1);
- **December 2026:** six languages, a plan for 24 countries, and this public hub.

## What this repository is

The project's **public hub**: report problems, suggest ideas, follow what changes and look at real production code.
- **[showcase/](showcase/)** — five production modules, byte-identical to the live site and checked by SHA-256, with tests and a **[live demo](https://wlodrek.github.io/automotel-eu-hub/demo/)**: a local QR generator (ISO/IEC 18004), event delegation that works under a strict CSP, HTML escaping and a 1 request/s queue. MIT licence.
- **[docs/architecture.md](docs/architecture.md)** — how the planner is built: plain ES2015+ without a framework, strict CSP, PWA, Canvas maps, the OpenStreetMap data pipeline for 24 countries, and the testing approach.

The planning core (tachograph shifts, parking selection, Safe Pair, corridor hotels) and the data pipeline remain private.

## Report a problem or suggest an idea

- **On the site:** use the **"Report / Idea"** button in the footer or in the Contact window. It opens a ready-to-send GitHub issue (or an e-mail). Attaching technical context is optional, and you see exactly what is attached.
- **Here on GitHub:** [open an issue](https://github.com/wlodrek/automotel-eu-hub/issues/new/choose) and pick a form:
  - **Bug report** — something does not work as expected;
  - **Idea** — a feature or an improvement;
  - **Data issue** — wrong or missing truck parking, a closed motel, a wrong price or border.
- **Privately:** write to **support@automotel.eu**. Use e-mail for anything with personal data and for security issues (see [SECURITY.md](SECURITY.md)).

> Please do not post personal data in issues: no names, phone numbers, licence plates, exact home addresses or GPS coordinates.

## What is in this repository

| Document | What it covers |
|---|---|
| [showcase/](showcase/) | Production modules with tests, SHA-256 manifest and [live demo](https://wlodrek.github.io/automotel-eu-hub/demo/) |
| [docs/architecture.md](docs/architecture.md) | Engineering notes: stack, security model, offline, maps, data pipeline, tests |
| [docs/site-map.md](docs/site-map.md) | Every screen and button of the planner, in one page |
| [docs/eli5.md](docs/eli5.md) | The EU driving and rest rules, explained simply |
| [docs/countries.md](docs/countries.md) | Which countries have truck-parking and hotel data, and how often it is refreshed |
| [docs/privacy.md](docs/privacy.md) | What the site stores, what it never collects, analytics and affiliate links |
| [docs/faq.md](docs/faq.md) | Frequently asked questions |
| [ROADMAP.md](ROADMAP.md) | What we plan to work on next |
| [CHANGELOG.md](CHANGELOG.md) | User-facing release notes |
| [SECURITY.md](SECURITY.md) | How to report a vulnerability |

## Languages

The planner is available in English, Polish, German, Russian, Ukrainian and Belarusian. Issues may be written in any of these languages.

## Licence

The documentation in this repository is licensed under [CC BY-NC-ND 4.0](LICENSE). The code in [showcase/](showcase/) is licensed under [MIT](showcase/LICENSE). "AutoMotel EU" and "AuraTIR" are the project's names. The licence does not cover the names, the website or the application.

The planner is a planning aid. It does not replace the tachograph, the road signs or the rules of your company and the country you drive in.

# Country coverage

Truck-parking and hotel data comes from **OpenStreetMap** (© OpenStreetMap contributors, ODbL 1.0). The countries are rebuilt in three groups, in turn. Each country is refreshed roughly every 10 days.

| Group | Countries |
|---|---|
| A | Germany (DE), Austria (AT), Switzerland (CH), Czechia (CZ), Poland (PL) |
| B | France (FR), Belgium (BE), Netherlands (NL), Luxembourg (LU), United Kingdom (UK) |
| C | Spain (ES), Portugal (PT), Italy (IT), Hungary (HU), Slovakia (SK), Slovenia (SI), Croatia (HR), Romania (RO), Bulgaria (BG), Lithuania (LT), Latvia (LV), Estonia (EE), Denmark (DK), Sweden (SE) |

## Current state (December 2026)
- **23 of 24** countries have published data.
- **Switzerland** will appear after its first published build. Until then the planner warns that there is no truck-parking data for it yet.
- **Italy and Spain** still have few mapped truck parkings. Routes through them get a separate warning.
- In **Romania and Bulgaria**, the hotel list for every vehicle except the truck also covers main (trunk) roads, not only motorway exits.

## Outside these countries
Routes can still be planned (for example through Norway or Serbia). The planner warns where it has no truck-parking data. In those areas, follow the road signs.

## Found wrong or missing data?
Open a **[Data issue](https://github.com/wlodrek/automotel-eu-hub/issues/new?template=data_issue.yml)**. Fixes are best made directly in OpenStreetMap: the next rebuild then picks them up for everyone.

Distances to hotels are measured in a straight line. Check that a hotel can really be reached on foot (not across a motorway or a fence).

# Code showcase

Five **production modules** of [automotel.eu](https://automotel.eu/), published byte for byte. [MANIFEST.md](MANIFEST.md) lists their SHA-256 hashes and the `curl` commands to compare them with the live site. The modules come with tests and a live demo.

[![showcase-ci](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml/badge.svg)](https://github.com/wlodrek/automotel-eu-hub/actions/workflows/showcase-ci.yml)
· **Live demo:** https://wlodrek.github.io/automotel-eu-hub/demo/

| Module | What it does |
|---|---|
| [`src/qr_code.js`](src/qr_code.js) | QR codes (ISO/IEC 18004, byte mode, versions 1–20, Reed–Solomon, mask scoring) generated in the browser for printed route sheets — no third-party QR service sees the route. |
| [`src/dom_actions.js`](src/dom_actions.js) | Event delegation for a page with **no inline handlers** (strict CSP): a frozen white list of actions with typed arguments. |
| [`src/html_utils.js`](src/html_utils.js) | `escapeHtml()` for every string from OpenStreetMap, shared links and user input. |
| [`src/rate_limiter.js`](src/rate_limiter.js) | One FIFO queue for all OpenStreetMap requests of the page (1 request/s), with cancellation inside abort groups only. |
| [`src/feedback_report.js`](src/feedback_report.js) | The site's "Report / Idea" form: prefilled GitHub issue (≤ 6 KB) or e-mail (≤ 1 800 chars), with a white-listed technical context and no coordinates, route or User-Agent. |

## Run the tests

Node.js 20 or newer. No dependencies and no `npm install`:

```sh
node --test showcase/tests/*.test.mjs
```

The tests load the production files the way the browser does — classic scripts, inside an isolated `node:vm` context:
- QR codes are read back by an **independent decoder** (`tests/_qr_decode.js`) that checks finder and timing patterns, BCH format and version information, and Reed–Solomon syndromes.
- `manifest.test.mjs` checks every published byte against MANIFEST.md.

## Run the demo locally

```sh
cd showcase && python3 -m http.server 8000
# open http://localhost:8000/demo/
```

The demo page runs under `default-src 'none'; script-src 'self'; style-src 'self'`: no inline scripts or styles and no network access.

## About the code
- Plain ES2015+ browser scripts: no framework, no bundler, no build step — the same files the site loads.
- Comments are kept verbatim (some are in Russian, the team's working language), so the hashes match production.
- These modules are infrastructure. The planning core stays private: tachograph shifts, truck-parking selection, Safe Pair, corridor hotels and the data pipeline. See [../docs/architecture.md](../docs/architecture.md).

Licence: [MIT](LICENSE), for the files in `showcase/` only.

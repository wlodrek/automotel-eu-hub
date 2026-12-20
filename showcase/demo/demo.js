/**
 * Showcase demo glue. Loaded after the production modules (../src/*.js), as a classic script — no inline code
 * anywhere on the page (the CSP in index.html would block it). The demo's own controls use addEventListener;
 * section 2 uses the production delegation (data-click / data-input) with stand-in actions that only log.
 */
(function () {
    "use strict";
    const $ = (id) => document.getElementById(id);

    // ── 1. QR ───────────────────────────────────────────────────────────────────────────────────────────
    function renderQr() {
        const text = $("qrText").value;
        const qr = buildQrMatrix(text, { ecl: $("qrEcl").value });
        if (!qr) {
            $("qrOut").textContent = "";
            $("qrMeta").textContent = "Too long for QR version 20 — shorten the text.";
            return;
        }
        $("qrOut").innerHTML = qrMatrixToSvg(qr, { pixels: 220, label: "QR code of the text above" });
        const bytes = new TextEncoder().encode(text).length;
        $("qrMeta").textContent = `version ${qr.version} · ${qr.size}×${qr.size} modules · level ${qr.ecl} · mask ${qr.mask} · ${bytes} bytes (UTF-8)`;
    }
    $("qrText").addEventListener("input", renderQr);
    $("qrEcl").addEventListener("change", renderQr);
    renderQr();

    // ── 2. Delegation: stand-ins for white-listed production actions ────────────────────────────────────
    function log(text, kind) {
        const li = document.createElement("li");
        li.textContent = text;
        if (kind) li.className = kind;
        const list = $("delegLog");
        list.prepend(li);
        while (list.children.length > 8) list.lastElementChild.remove();
    }
    const show = (name) => (...args) => log(`✔ ${name}(${args.map((a) => JSON.stringify(a)).join(", ")})`, "ok");
    const actions = { switchMapLayer: show("switchMapLayer"), setSosTimeBuffer: show("setSosTimeBuffer"),
        selectHotelCard: show("selectHotelCard"), toggleMapLegend: show("toggleMapLegend"), onHelpSearchInput: show("onHelpSearchInput") };
    Object.keys(actions).forEach((name) => { window[name] = actions[name]; });
    const warn = console.warn.bind(console);
    console.warn = (...args) => {
        if (String(args[0]).startsWith("[DOM actions]")) log(`✖ refused — ${args.join(" ")}`, "bad");
        warn(...args);
    };

    // ── 3. escapeHtml ───────────────────────────────────────────────────────────────────────────────────
    function renderEscape() {
        const safe = escapeHtml($("escIn").value);
        $("escCode").textContent = safe;
        $("escOut").innerHTML = safe;
    }
    $("escIn").addEventListener("input", renderEscape);
    renderEscape();

    // ── 4. Rate limiter timeline (simulated network) ────────────────────────────────────────────────────
    const WINDOW_MS = 6000;
    let t0 = 0, rows = [], seq = 0, raf = 0;
    const byUrl = new Map();
    // The limiter calls the global fetch: replaced by a 600 ms simulation that honours the AbortSignal.
    window.fetch = (url, opts) => new Promise((resolve, reject) => {
        const row = byUrl.get(url);
        if (row) row.start = performance.now();
        const timer = setTimeout(() => resolve({ ok: true }), 600);
        opts.signal.addEventListener("abort", () => {
            clearTimeout(timer);
            const e = new Error("aborted");
            e.name = "AbortError";
            reject(e);
        });
    });
    function request(label, group) {
        if (!rows.length) t0 = performance.now();
        const url = `demo://request/${++seq}`;
        const row = { label, queued: performance.now(), start: null, end: null, aborted: false };
        rows.push(row);
        byUrl.set(url, row);
        _osmRateLimiter.fetch(url, { abortGroup: group })
            .then(() => { row.end = performance.now(); })
            .catch(() => { row.end = performance.now(); row.aborted = true; });
        tick();
    }
    const pct = (t) => `${Math.max(0, Math.min(100, ((t - t0) / WINDOW_MS) * 100))}%`;
    function bar(cls, from, to) {
        const b = document.createElement("span");
        b.className = `bar ${cls}`;
        b.style.setProperty("left", pct(from));                     // CSSOM — allowed by style-src 'self'
        b.style.setProperty("width", `calc(${pct(to)} - ${pct(from)})`);
        return b;
    }
    function draw() {
        const now = performance.now();
        const box = $("limTimeline");
        box.textContent = "";
        rows.forEach((r) => {
            const line = document.createElement("div");
            line.className = "row";
            const name = document.createElement("span");
            name.className = "row-label";
            name.textContent = r.label;
            const track = document.createElement("div");
            track.className = "track";
            const startOrEnd = r.start !== null ? r.start : (r.end !== null ? r.end : now);
            track.append(bar("wait", r.queued, startOrEnd));
            if (r.start !== null) track.append(bar(r.aborted ? "abort" : "run", r.start, r.end !== null ? r.end : now));
            else if (r.aborted) track.append(bar("abort", r.end, r.end + 60));
            line.append(name, track);
            box.append(line);
        });
    }
    function tick() {
        cancelAnimationFrame(raf);
        const step = () => {
            draw();
            if (rows.some((r) => r.end === null)) raf = requestAnimationFrame(step);
        };
        step();
    }
    $("limBurst").addEventListener("click", () => {
        for (let i = 1; i <= 5; i++) request(`geocode ${i}`, null);
    });
    $("limTabs").addEventListener("click", () => {
        [0, 300, 600].forEach((delay, i) => setTimeout(() => request(`hotels tab ${i + 1}`, "hotels"), delay));
    });
    $("limClear").addEventListener("click", () => { rows = []; byUrl.clear(); draw(); });
})();

// Report form (src/feedback_report.js): prefilled GitHub issue form or e-mail; the optional technical context is a
// fixed white list — never coordinates, the route, the page address or the User-Agent.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { loadScripts, plain, SHOWCASE } from "./_load.mjs";

const EN = { reportContextOff: "No context attached", reportEmpty: "Please describe the problem", reportTruncated: "Shortened",
    reportEmailTruncated: "Full text copied", reportCopied: "Copied", reportCopyFailed: "Copy failed" };

function setup({ width = 1366, host = "automotel.eu", text = "", type = "bug", attach = true } = {}) {
    const els = {
        reportType: { value: type }, reportText: { value: text }, reportAttachContext: { checked: attach },
        reportContextPreview: { textContent: "" }, reportStatus: { textContent: "" }, vehicleType: { value: "truck" },
        reportModal: { classList: new Set(["hidden"]) }, contactModal: { classList: new Set() }
    };
    for (const e of [els.reportModal, els.contactModal]) { const s = e.classList; e.classList = { add: (c) => s.add(c), remove: (c) => s.delete(c), contains: (c) => s.has(c) }; }
    const events = [], opened = [], copied = [];
    const win = { innerWidth: width, location: { hostname: host, href: "https://automotel.eu/?stops=52.2297,21.0122;48.8566,2.3522" },
        open: (url, target, features) => opened.push({ url, target, features }) };
    const g = loadScripts(["src/feedback_report.js"], {
        TRANSLATIONS: { en: EN }, currentLang: "en", currentAppMode: "fleet", VEHICLE_CONFIGS: { truck: {}, van: {}, car: {} },
        allRestStops: [{ lat: 52.2297, lng: 21.0122 }], window: win,
        navigator: { userAgent: "Mozilla/5.0 (UniqueFingerprint)", clipboard: { writeText: async (t) => { copied.push(t); } } },
        document: { getElementById: (id) => els[id] || null },
        plausible: (name, opts) => events.push([name, opts && opts.props && opts.props.type])
    });
    return { ...g, els, events, opened, copied, win };
}

test("context = exactly seven white-listed fields, rounded width, nothing from the route, URL or browser", () => {
    const { get } = setup({ width: 1349, host: "auratir.com" });
    const ctx = plain(get("getReportContext()"));
    assert.deepEqual(Object.keys(ctx), ["version", "lang", "mode", "vehicle", "brand", "viewportType", "screenWidth"]);
    assert.deepEqual({ ...ctx, version: "-" }, { version: "-", lang: "en", mode: "fleet", vehicle: "truck", brand: "auratir.com", viewportType: "desktop", screenWidth: 1300 });
    const all = get("formatReportContext(getReportContext())") + get('buildGithubIssueUrl("bug", "x", getReportContext()).url');
    for (const leak of ["52.2297", "21.0122", "stops", "Mozilla", "UniqueFingerprint"]) assert.ok(!decodeURIComponent(all).includes(leak), leak);
    assert.equal(plain(get("getReportContext({ width: 412, hostname: 'automotel.eu' })")).viewportType, "mobile");
    assert.equal(plain(get("getReportContext({ width: 900, hostname: 'automotel.eu' })")).viewportType, "tablet");
});

test("the module never reads the User-Agent, the page address or route state", () => {
    const src = fs.readFileSync(path.join(SHOWCASE, "src", "feedback_report.js"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
    // the only use of location.href is WRITING the mailto: link
    assert.doesNotMatch(src, /userAgent|location\.href(?!\s*=[^=])|location\.search|allRestStops|\blat\b|\blng\b/);
    assert.match(src, /window\.location\.href = r\.href/);
});

test("GitHub issue form: template per type, prefilled fields, URL ≤ 6000 with a visible truncation marker", () => {
    const { get } = setup();
    const build = get("buildGithubIssueUrl");
    const u = new URL(build("idea", "Night mode\nfor the map", null).url);
    assert.equal(u.origin + u.pathname, "https://github.com/wlodrek/automotel-eu-hub/issues/new");
    assert.equal(u.searchParams.get("template"), "feature_request.yml");
    assert.equal(u.searchParams.get("title"), "[idea] Night mode");
    assert.equal(u.searchParams.get("description"), "Night mode\nfor the map");
    assert.equal(u.searchParams.has("context"), false);
    assert.match(build("data", "x", null).url, /template=data_issue\.yml/);
    assert.match(build("<svg onload=1>", "x", null).url, /template=bug_report\.yml/);
    const long = build("bug", "Ł€".repeat(3000), null);
    assert.equal(long.truncated, true);
    assert.ok(long.url.length <= 6000 && long.url.length > 5800, String(long.url.length));
    assert.match(new URL(long.url).searchParams.get("description"), /\[… truncated — the full text can be sent by e-mail\]$/);
    assert.equal(build("bug", "short", null).truncated, false);
});

test("e-mail: mailto:support@ ≤ 1800 characters, the full text is copied when shortened", async () => {
    const { get, els, win, copied, events } = setup({ text: "Parking closed at exit 12\n" + "detail ".repeat(400) });
    const m = get('buildReportMailto("data", "short", null)');
    assert.match(m.href, /^mailto:support@automotel\.eu\?subject=/);
    assert.equal(get("submitReportEmail")(), true);
    assert.ok(win.location.href.startsWith("mailto:support@automotel.eu?") && win.location.href.length <= 1800);
    await new Promise((r) => setTimeout(r, 0));
    assert.equal(copied.length, 1);
    assert.ok(copied[0].includes("detail ".repeat(400).trim()));
    assert.equal(els.reportStatus.textContent, EN.reportEmailTruncated);
    assert.deepEqual(events, [["report_email", "bug"]]);
});

test("form flow: open (contact closes), empty text refused, GitHub opens in a new tab with noopener, analytics carry only the type", async () => {
    const { get, els, opened, events, copied } = setup({ type: "data" });
    get("openReportModal")();
    assert.equal(els.reportModal.classList.contains("hidden"), false);
    assert.equal(els.contactModal.classList.contains("hidden"), true);
    assert.equal(els.reportContextPreview.textContent.split("\n").length, 7);
    assert.equal(get("submitReportGithub")(), false);
    assert.equal(els.reportStatus.textContent, EN.reportEmpty);
    assert.equal(opened.length, 0);
    els.reportText.value = "Wrong opening hours";
    els.reportAttachContext.checked = false;
    get("updateReportPreview")();
    assert.equal(els.reportContextPreview.textContent, EN.reportContextOff);
    assert.equal(get("submitReportGithub")(), true);
    assert.equal(opened[0].target, "_blank");
    assert.match(opened[0].features, /noopener/);
    assert.equal(await get("copyReportText")(), true);
    assert.equal(copied[0], "Type: data\n\nWrong opening hours");
    assert.deepEqual(events, [["report_open", "data"], ["report_github", "data"]]);
});

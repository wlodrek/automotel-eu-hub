// escapeHtml (src/html_utils.js): every string from OpenStreetMap, shared links or user input goes through it
// before it reaches innerHTML or an attribute.
import test from "node:test";
import assert from "node:assert/strict";
import { loadScripts } from "./_load.mjs";

const escapeHtml = loadScripts(["src/html_utils.js"]).get("escapeHtml");

test("escapes the five HTML-significant characters", () => {
    assert.equal(escapeHtml(`<a href="x" title='y'>&</a>`), "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;");
});

test("safe in text AND in quoted attributes (no tag or attribute breakout)", () => {
    for (const attack of [`<img src=x onerror=alert(1)>`, `" onmouseover="alert(1)`, `' autofocus onfocus='alert(1)`, `</script><script>alert(1)</script>`]) {
        const out = escapeHtml(attack);
        assert.doesNotMatch(out, /[<>"']/, attack);
    }
});

test("ampersand first: no double-decoding, entities stay visible", () => {
    assert.equal(escapeHtml("&lt;"), "&amp;lt;");
    assert.equal(escapeHtml("Café & Hotel «Sonne»"), "Café &amp; Hotel «Sonne»");
});

test("null / undefined → empty string; other values are stringified", () => {
    assert.equal(escapeHtml(null), "");
    assert.equal(escapeHtml(undefined), "");
    assert.equal(escapeHtml(0), "0");
    assert.equal(escapeHtml(false), "false");
});

// showcase/MANIFEST.md: every published file is listed with its SHA-256 and matches it byte for byte — the same
// files https://automotel.eu/ serves (see the curl commands in the manifest).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { SHOWCASE } from "./_load.mjs";

const manifest = fs.readFileSync(path.join(SHOWCASE, "MANIFEST.md"), "utf8");
const rows = [...manifest.matchAll(/^\| `([^`]+)` \|.*\| (\d+) \| `([0-9a-f]{64})` \|$/gm)].map((m) => ({ file: m[1], bytes: Number(m[2]), sha: m[3] }));

test("every row matches its file (size and SHA-256)", () => {
    assert.ok(rows.length >= 6);
    for (const r of rows) {
        const buf = fs.readFileSync(path.join(SHOWCASE, r.file));
        assert.equal(buf.length, r.bytes, r.file);
        assert.equal(crypto.createHash("sha256").update(buf).digest("hex"), r.sha, r.file);
    }
});

test("src/ holds exactly the files listed in the manifest", () => {
    const listed = rows.filter((r) => r.file.startsWith("src/")).map((r) => r.file.slice(4)).sort();
    assert.deepEqual(fs.readdirSync(path.join(SHOWCASE, "src")).sort(), listed);
    assert.deepEqual(listed, ["dom_actions.js", "feedback_report.js", "html_utils.js", "qr_code.js", "rate_limiter.js"]);
});

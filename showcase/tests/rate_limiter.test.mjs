// _osmRateLimiter (src/rate_limiter.js): one request per interval for the whole page (OpenStreetMap usage policy),
// a strict FIFO queue, and cancellation only inside the caller's own abort group.
import test from "node:test";
import assert from "node:assert/strict";
import { loadScripts } from "./_load.mjs";

/** fetch stub: records start times, answers after `ms`, rejects with AbortError when its signal aborts */
function setup(ms = 5) {
    const starts = [];
    const fetch = (url, opts) => new Promise((resolve, reject) => {
        starts.push({ url, at: Date.now(), opts });
        const t = setTimeout(() => resolve({ ok: true, url }), ms);
        opts.signal.addEventListener("abort", () => { clearTimeout(t); const e = new Error("aborted"); e.name = "AbortError"; reject(e); });
    });
    const { get } = loadScripts(["src/rate_limiter.js"], { fetch });
    const limiter = get("_osmRateLimiter");
    limiter.minIntervalMs = 40;            // 1000 ms in production — shortened for the test
    return { limiter, starts };
}

test("parallel calls start one by one, in order, at least one interval apart", async () => {
    const { limiter, starts } = setup();
    const res = await Promise.all(["a", "b", "c", "d"].map((u) => limiter.fetch(u, { abortGroup: null })));
    assert.deepEqual(res.map((r) => r.url), ["a", "b", "c", "d"]);
    assert.deepEqual(starts.map((s) => s.url), ["a", "b", "c", "d"]);
    for (let i = 1; i < starts.length; i++) assert.ok(starts[i].at - starts[i - 1].at >= 35, `gap ${i}: ${starts[i].at - starts[i - 1].at} ms`);
});

test("a newer call of the same group supersedes the older one; other groups are untouched", async () => {
    const { limiter, starts } = setup(60);
    const old = limiter.fetch("hotels-1", { abortGroup: "hotels" });
    const geo = limiter.fetch("city", { abortGroup: null });
    const other = limiter.fetch("fuel", { abortGroup: "fuel" });
    const fresh = limiter.fetch("hotels-2", { abortGroup: "hotels" });
    await assert.rejects(old, { name: "AbortError" });
    assert.equal((await fresh).url, "hotels-2");
    assert.equal((await geo).url, "city");
    assert.equal((await other).url, "fuel");
    assert.deepEqual(starts.map((s) => s.url), ["city", "fuel", "hotels-2"], "the superseded call never used a slot");
});

test("the default group is shared: switching tabs cancels the previous hotel search", async () => {
    const { limiter } = setup(80);
    const first = limiter.fetch("tab-1");
    await new Promise((r) => setTimeout(r, 10));          // first one is in flight
    const second = limiter.fetch("tab-2");
    await assert.rejects(first, { name: "AbortError" });
    assert.equal((await second).url, "tab-2");
});

test("abortGroup is not forwarded to fetch; every request gets its own AbortSignal and timeout", async () => {
    const { limiter, starts } = setup(200);
    await assert.rejects(limiter.fetch("slow", { abortGroup: "x", headers: { Accept: "application/json" } }, 30), { name: "AbortError" });
    assert.equal("abortGroup" in starts[0].opts, false);
    assert.equal(starts[0].opts.headers.Accept, "application/json");
    assert.equal(starts[0].opts.signal.aborted, true);
});

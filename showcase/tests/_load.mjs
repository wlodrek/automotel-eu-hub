/**
 * Shared loader for the showcase tests: runs the production browser scripts (classic scripts with top-level
 * `const` / `function`, exactly as the site loads them) inside one isolated `node:vm` context.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

/** Absolute path of showcase/ */
export const SHOWCASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/**
 * Loads scripts (paths relative to showcase/) into a fresh context.
 * @param {string[]} files
 * @param {object} [globals] - browser globals the scripts expect (document, window, fetch, …)
 * @returns {{ctx: object, get: (expr: string) => any}} `get` evaluates an expression inside the context, which also
 *          reaches top-level `const` bindings (they are not properties of the global object)
 */
export function loadScripts(files, globals = {}) {
    const ctx = vm.createContext({ console, setTimeout, clearTimeout, AbortController, URL, URLSearchParams, ...globals });
    for (const f of files) vm.runInContext(fs.readFileSync(path.join(SHOWCASE, f), "utf8"), ctx, { filename: f });
    return { ctx, get: (expr) => vm.runInContext(expr, ctx) };
}

/** Values created in another realm → plain JSON values (deepStrictEqual compares prototypes). */
export const plain = (x) => JSON.parse(JSON.stringify(x));

/** Minimal element for the delegation tests: data-* attributes, parent chain, closest("[data-x]"). */
export function fakeElement(attrs = {}, parent = null) {
    const dataset = {};
    for (const [k, v] of Object.entries(attrs)) {
        if (k.startsWith("data-")) dataset[k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
    }
    const el = {
        attrs, dataset, parentElement: parent, value: attrs.value,
        getAttribute: (n) => (n in attrs ? attrs[n] : null),
        closest(sel) {
            const want = sel.slice(1, -1);
            if (want in attrs) return el;
            return el.parentElement ? el.parentElement.closest(sel) : null;
        }
    };
    return el;
}

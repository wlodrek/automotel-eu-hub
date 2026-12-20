// Event delegation without inline handlers (src/dom_actions.js): the page has no onclick= at all (strict CSP);
// data-click / data-change / data-input / data-blur name an action from a frozen white list, arguments are typed.
import test from "node:test";
import assert from "node:assert/strict";
import { loadScripts, fakeElement, plain } from "./_load.mjs";

function setup() {
    const calls = [], warnings = [];
    const quiet = { ...console, warn: (...a) => warnings.push(a.join(" ")) };
    const { ctx, get } = loadScripts(["src/dom_actions.js"], { console: quiet });
    const DOM_ACTIONS = get("DOM_ACTIONS");
    for (const name of Object.keys(DOM_ACTIONS)) ctx[name] = (...args) => calls.push([name, ...args]);
    ctx.alert = () => calls.push(["alert"]);
    return { get, calls, warnings, DOM_ACTIONS };
}

test("white list: frozen, every action has a known argument type", () => {
    const { DOM_ACTIONS } = setup();
    assert.ok(Object.isFrozen(DOM_ACTIONS));
    assert.ok(Object.keys(DOM_ACTIONS).length >= 40);
    for (const kind of Object.values(DOM_ACTIONS)) assert.ok(["none", "string", "number", "boolean", "value", "latlng"].includes(kind), kind);
});

test("names outside the white list never run — including prototype keys", () => {
    const { get, calls, warnings } = setup();
    const run = get("runDomAction");
    for (const name of ["alert", "eval", "constructor", "__proto__", "toString", "hasOwnProperty", "", undefined]) {
        assert.equal(run(name, fakeElement({})), false, String(name));
    }
    assert.equal(calls.length, 0);
    assert.ok(warnings.length >= 8);
});

test("typed arguments: invalid values are refused instead of passed on", () => {
    const { get, calls } = setup();
    const run = get("runDomAction");
    assert.equal(run("switchMapLayer", fakeElement({ "data-arg": "satellite" })), true);
    assert.equal(run("setSosTimeBuffer", fakeElement({ "data-arg": "15" })), true);
    assert.equal(run("setSosTimeBuffer", fakeElement({ "data-arg": "15px" })), false);
    assert.equal(run("setSosTimeBuffer", fakeElement({ "data-arg": "" })), false);
    assert.equal(run("toggleShiftGpsMode", fakeElement({ "data-arg": "false" })), true);
    assert.equal(run("toggleShiftGpsMode", fakeElement({ "data-arg": "yes" })), false);
    assert.equal(run("navigateToHotel", fakeElement({ "data-lat": "52.52", "data-lng": "13.40" })), true);
    assert.equal(run("navigateToHotel", fakeElement({ "data-lat": "52.52" })), false);
    assert.equal(run("onHelpSearchInput", fakeElement({ value: "tacho" })), true);
    assert.deepEqual(plain(calls), [["switchMapLayer", "satellite"], ["setSosTimeBuffer", 15], ["toggleShiftGpsMode", false],
        ["navigateToHotel", 52.52, 13.4], ["onHelpSearchInput", "tacho"]]);
});

test("click bubbles through every data-click ancestor (inner first); other events use the nearest only", () => {
    const { get, calls } = setup();
    const handle = get("handleDomActionEvent");
    const card = fakeElement({ "data-click": "selectHotelCard", "data-arg": "h1" });
    const button = fakeElement({ "data-click": "toggleMapLegend" }, card);
    const icon = fakeElement({}, button);
    assert.equal(handle({ type: "click", target: icon }), 2);
    assert.deepEqual(plain(calls), [["toggleMapLegend"], ["selectHotelCard", "h1"]]);
    calls.length = 0;
    const form = fakeElement({ "data-change": "onVehicleTypeChange" });
    const select = fakeElement({ "data-change": "setFuelType", "data-arg": "diesel" }, form);
    assert.equal(handle({ type: "change", target: select }), 1);
    assert.deepEqual(plain(calls), [["setFuelType", "diesel"]]);
    assert.equal(handle({ type: "focusout", target: fakeElement({ "data-blur": "validateAndRecalcFuelConsumption" }) }), 1);
    assert.equal(handle({ type: "keydown", target: icon }), 0);
});

test("hold-to-scroll arrows: only left / right start scrolling, release stops it", () => {
    const { get, calls } = setup();
    const hold = get("handleHoldScrollEvent");
    const arrow = fakeElement({ "data-hold-scroll": "left" });
    assert.equal(hold({ type: "mousedown", target: fakeElement({}, arrow) }), true);
    assert.equal(hold({ type: "mouseup", target: arrow }), true);
    assert.equal(hold({ type: "mousedown", target: fakeElement({ "data-hold-scroll": "up" }) }), false);
    assert.deepEqual(plain(calls), [["startContinuousScroll", "left"], ["stopContinuousScroll"]]);
});

test("installDomActions: one set of listeners per document; mouseleave in capture phase, touchstart passive", () => {
    const { get } = setup();
    const install = get("installDomActions");
    const added = [];
    const doc = { addEventListener: (type, fn, opts) => added.push({ type, opts }) };
    assert.equal(install(doc), true);
    assert.equal(install(doc), false);
    assert.deepEqual(added.map((a) => a.type).sort(), ["change", "click", "focusout", "input", "mousedown", "mouseleave", "mouseup", "touchend", "touchstart"]);
    assert.equal(added.find((a) => a.type === "mouseleave").opts, true);
    assert.equal(added.find((a) => a.type === "touchstart").opts.passive, true);
});

/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — Report a problem / Idea (v0.2.35; sending from the site — v0.2.56)
 * ============================================================================
 * @module      js/modules/feedback_report.js
 * @description Форма «Сообщить о проблеме / Идея»: окно #reportModal (кнопки в футере и в #contactModal), тип (bug / idea /
 *              data / parking), текст, чекбокс «Приложить технический контекст» с видимым превью.
 *              v0.2.56: «Отправить» — POST /api/feedback на тот же адрес (Cloudflare Worker, tools/feedback-worker/). Успех —
 *              только ответ {ok: true}. Сбой, лимит, офлайн — текст остаётся в поле, появляются «Скопировать» и e-mail:
 *                - «Открыть на GitHub» (тихая ссылка, всегда) — форма Issue публичного репозитория wlodrek/automotel-eu-hub, поля заполнены
 *                  через query-параметры issue forms (id полей description / context в .github/ISSUE_TEMPLATE/*.yml);
 *                  адрес ≤ REPORT_CONFIG.maxGithubUrlChars, лишний текст обрезается с пометкой;
 *                - «Отправить на e-mail» — mailto:support@automotel.eu, адрес ≤ REPORT_CONFIG.maxMailtoChars (лимит
 *                  почтовых клиентов); обрезанный текст целиком копируется в буфер обмена;
 *                - «Скопировать» — полный текст отчёта в буфер обмена.
 *              Приватность: контекст — только версия, язык, режим, ТС, бренд, тип экрана и округлённая ширина. Никаких
 *              координат, маршрута, адреса страницы, User-Agent: функции контекста их не читают (тест 70).
 *              Координаты — только у типа «Стоянка», только по отдельной галочке, видны в превью и никогда не уходят на GitHub
 *              (публично). Центр карты: галочка каждый раз выключена. v0.2.66: форма открыта кнопкой «Фуры здесь стоят? Сообщить» в
 *              попапе площадки (openReportForPlace) — координаты этой площадки, галочка уже стоит, её можно снять.
 *              Plausible: report_open / report_send / report_send_failed / report_github / report_email {type} — без текста.
 *              CSP: connect-src остаётся 'self' (Turnstile выключен: turnstileSiteKey пуст); события — белый список
 *              dom_actions.js. Зависимости (call-time): TRANSLATIONS (translations.js), currentLang / currentAppMode (app.js),
 *              VEHICLE_CONFIGS (config.js), getMapCenterPoint (map_layout.js), plausible (analytics_shim.js).
 * ============================================================================
 */

/**
 * @global {Object} REPORT_CONFIG - адреса и лимиты формы отчёта (решение PO v0.2.35)
 */
const REPORT_CONFIG = Object.freeze({
    githubNewIssueUrl: "https://github.com/wlodrek/automotel-eu-hub/issues/new",
    email: "support@automotel.eu",
    /** адрес формы GitHub < 6 КБ */
    maxGithubUrlChars: 6000,
    /** mailto-адрес < 1 800 символов (Outlook / мобильные клиенты обрезают длиннее) */
    maxMailtoChars: 1800,
    /** потолок текста в поле формы */
    maxTextChars: 4000,
    /** v0.2.56: Worker на том же адресе; тело, минимум на заполнение — как в tools/feedback-worker/feedback.mjs (LIMITS) */
    endpoint: "/api/feedback",
    maxBodyBytes: 8192,
    minFillMs: 3000,
    sendTimeoutMs: 15000,
    /** пусто = Turnstile выключен (включение — tools/feedback-worker/README.md: нужен ещё CSP) */
    turnstileSiteKey: "",
    templates: Object.freeze({ bug: "bug_report.yml", idea: "feature_request.yml", data: "data_issue.yml", parking: "data_issue.yml" })
});
/** @global {Array<string>} REPORT_TYPES - типы отчёта (значения #reportType) */
const REPORT_TYPES = Object.freeze(["bug", "idea", "data", "parking"]);
/** @global {(number|null)} _reportOpenedAt - когда начали заполнять форму (сбрасывается после отправки) */
let _reportOpenedAt = null;
/** @global {boolean} _reportSending - запрос в пути: повторное нажатие ничего не делает */
let _reportSending = false;
/** @global {({prompt: string, point: string}|null)} _reportPlace - v0.2.66: о каком месте спросили; null — обычная форма */
let _reportPlace = null;
/** @global {Array<string>} REPORT_CONTEXT_FIELDS - единственные поля технического контекста (порядок превью) */
const REPORT_CONTEXT_FIELDS = Object.freeze(["version", "lang", "mode", "vehicle", "brand", "viewportType", "screenWidth"]);

/**
 * @constant {string} REPORT_ASSET_VERSION
 * @description Релиз из `?v=` этого скрипта в index.html (tools/bump_version.js двигает его) — «version» контекста.
 *              В тестах (vm) document.currentScript нет → "dev".
 */
const REPORT_ASSET_VERSION = (() => {
    try {
        const s = typeof document !== "undefined" && document.currentScript;
        const m = s && String(s.src || "").match(/[?&]v=(\d+\.\d+\.\d+)/);
        return m ? m[1] : "dev";
    } catch (e) { return "dev"; }
})();

/**
 * @function reportT
 * @param {string} key
 * @returns {string} строка интерфейса на текущем языке (нет — английская, нет и её — ключ)
 */
function reportT(key) {
    const dict = typeof TRANSLATIONS !== "undefined" ? TRANSLATIONS : {};
    const lang = typeof currentLang !== "undefined" ? currentLang : "en";
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || key;
}

/**
 * @function getReportContext
 * @description Технический контекст отчёта. Только значения из белых списков; ширина экрана округлена до 100 px.
 * @param {{width?: number, hostname?: string}} [env] - для тестов; по умолчанию window.innerWidth / location.hostname
 * @returns {{version: string, lang: string, mode: string, vehicle: string, brand: string, viewportType: string, screenWidth: number}}
 */
function getReportContext(env) {
    const e = env || {};
    let width = Number(e.width);
    if (!Number.isFinite(width)) width = (typeof window !== "undefined" && Number(window.innerWidth)) || 0;
    let host = e.hostname;
    if (host === undefined) {
        try { host = typeof window !== "undefined" && window.location ? String(window.location.hostname || "") : ""; } catch (err) { host = ""; }
    }
    const langs = ["en", "pl", "de", "ru", "ua", "be", "es"];
    const lang = typeof currentLang !== "undefined" && langs.includes(currentLang) ? currentLang : "en";
    const mode = typeof currentAppMode !== "undefined" && currentAppMode === "fleet" ? "fleet" : "trip";
    const vEl = typeof document !== "undefined" && document.getElementById ? document.getElementById("vehicleType") : null;
    const vRaw = vEl ? String(vEl.value || "") : "";
    const vehicle = typeof VEHICLE_CONFIGS !== "undefined" && Object.prototype.hasOwnProperty.call(VEHICLE_CONFIGS, vRaw) ? vRaw : "unknown";
    const viewportType = width <= 0 ? "unknown" : width < 768 ? "mobile" : width < 1100 ? "tablet" : "desktop";
    return {
        version: REPORT_ASSET_VERSION,
        lang,
        mode,
        vehicle,
        brand: /auratir/i.test(String(host || "")) ? "auratir.com" : "automotel.eu",
        viewportType,
        screenWidth: width > 0 ? Math.round(width / 100) * 100 : 0
    };
}

/**
 * @function formatReportContext
 * @param {Object} ctx - getReportContext()
 * @returns {string} «version: 0.2.35» … по строке на поле REPORT_CONTEXT_FIELDS
 */
function formatReportContext(ctx) {
    return REPORT_CONTEXT_FIELDS.map((k) => `${k}: ${ctx && ctx[k] !== undefined ? ctx[k] : ""}`).join("\n");
}

/**
 * @function formatReportExtras
 * @param {(Object|null)} ctx
 * @param {string} [point]
 * @returns {string} контекст и координаты — ровно то, что показано в превью; "" — ничего не приложено
 */
function formatReportExtras(ctx, point) {
    return [ctx ? formatReportContext(ctx) : "", point ? `point: ${point}` : ""].filter(Boolean).join("\n");
}

/**
 * @function normalizeReportType
 * @param {*} type
 * @returns {string} bug | idea | data | parking (иначе bug)
 */
function normalizeReportType(type) {
    return REPORT_TYPES.includes(type) ? type : "bug";
}

/**
 * @function buildReportTitle
 * @param {string} type
 * @param {string} text
 * @returns {string} «[bug] первая строка текста (≤ 70 символов)»
 */
function buildReportTitle(type, text) {
    const first = String(text || "").split(/\r?\n/).map((l) => l.trim()).find(Boolean) || "";
    const short = first.length > 70 ? first.slice(0, 69) + "…" : first;
    return `[${normalizeReportType(type)}] ${short}`.trim();
}

/**
 * @function buildReportPlainText
 * @description Полный текст отчёта (буфер обмена, e-mail): тип, текст, контекст (если приложен).
 * @param {string} type
 * @param {string} text
 * @param {(Object|null)} ctx
 * @param {string} [point] - v0.2.56: координаты по галочке («Нет стоянки»)
 * @returns {string}
 */
function buildReportPlainText(type, text, ctx, point) {
    const parts = [`Type: ${normalizeReportType(type)}`, "", String(text || "").trim()];
    const extra = formatReportExtras(ctx, point);
    if (extra) parts.push("", "---", extra);
    return parts.join("\n");
}

/**
 * @function fitReportText
 * @description Самый длинный префикс текста, при котором build(prefix + пометка) укладывается в лимит (бинарный поиск
 *              по символам; пометка — только если пришлось обрезать).
 * @param {string} text
 * @param {function(string): string} build - текст → итоговый адрес
 * @param {number} limit - максимум символов адреса
 * @param {string} marker - добавляется к обрезанному тексту
 * @returns {{value: string, truncated: boolean}}
 */
function fitReportText(text, build, limit, marker) {
    const full = String(text || "");
    const whole = build(full);
    if (whole.length <= limit) return { value: whole, truncated: false };
    let lo = 0, hi = full.length, best = build(marker);
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const candidate = build(full.slice(0, mid).replace(/[\uD800-\uDBFF]$/, "") + marker);
        if (candidate.length <= limit) { best = candidate; lo = mid + 1; } else { hi = mid - 1; }
    }
    return { value: best, truncated: true };
}

/**
 * @function buildGithubIssueUrl
 * @description Адрес формы Issue: template + title + поля issue form `description` и `context` (контекст — только
 *              если приложен). ≤ REPORT_CONFIG.maxGithubUrlChars.
 * @param {string} type
 * @param {string} text
 * @param {(Object|null)} ctx
 * @returns {{url: string, truncated: boolean}}
 */
function buildGithubIssueUrl(type, text, ctx) {
    const t = normalizeReportType(type);
    const head = `${REPORT_CONFIG.githubNewIssueUrl}?template=${encodeURIComponent(REPORT_CONFIG.templates[t])}` +
        `&title=${encodeURIComponent(buildReportTitle(t, text))}`;
    const tail = ctx ? `&context=${encodeURIComponent(formatReportContext(ctx))}` : "";
    const r = fitReportText(String(text || "").trim(), (s) => `${head}&description=${encodeURIComponent(s)}${tail}`,
        REPORT_CONFIG.maxGithubUrlChars, "\n\n[… truncated — the full text can be sent by e-mail]");
    return { url: r.value, truncated: r.truncated };
}

/**
 * @function buildReportMailto
 * @description mailto:support@… с темой и полным текстом отчёта, ≤ REPORT_CONFIG.maxMailtoChars.
 * @param {string} type
 * @param {string} text
 * @param {(Object|null)} ctx
 * @param {string} [point]
 * @returns {{href: string, truncated: boolean}}
 */
function buildReportMailto(type, text, ctx, point) {
    const t = normalizeReportType(type);
    const head = `mailto:${REPORT_CONFIG.email}?subject=${encodeURIComponent(`AutoMotel ${buildReportTitle(t, text)}`)}`;
    const r = fitReportText(String(text || "").trim(), (s) => `${head}&body=${encodeURIComponent(buildReportPlainText(t, s, ctx, point))}`,
        REPORT_CONFIG.maxMailtoChars, "\n[… truncated — full text in the clipboard]");
    return { href: r.value, truncated: r.truncated };
}

/**
 * @function readReportForm
 * @returns {{type: string, text: string, ctx: (Object|null), point: string}} значения формы (текст ≤ maxTextChars)
 */
function readReportForm() {
    const $ = (id) => document.getElementById(id);
    const typeEl = $("reportType"), textEl = $("reportText"), attachEl = $("reportAttachContext"), pointEl = $("reportAttachPoint");
    const type = normalizeReportType(typeEl ? typeEl.value : "bug");
    const getPoint = () => (_reportPlace ? _reportPlace.point : typeof getMapCenterPoint === "function" ? getMapCenterPoint() : "");
    return {
        type,
        text: String(textEl && textEl.value ? textEl.value : "").trim().slice(0, REPORT_CONFIG.maxTextChars),
        ctx: attachEl && attachEl.checked ? getReportContext() : null,
        point: type === "parking" && pointEl && pointEl.checked ? getPoint() : ""
    };
}

/**
 * @function getReportTextProblem
 * @param {{text: string}} form - readReportForm()
 * @returns {string} ключ подсказки: текста нет; v0.2.66 — на вопрос о площадке не ответили; "" — можно отправлять
 */
function getReportTextProblem(form) {
    if (!form.text) return "reportEmpty";
    return _reportPlace && form.text.endsWith(_reportPlace.prompt.trim()) ? "reportAnswerMissing" : "";
}

/**
 * @function setReportStatus
 * @param {string} key - ключ перевода ("" — очистить)
 */
function setReportStatus(key) {
    const el = document.getElementById("reportStatus");
    if (el) el.textContent = key ? reportT(key) : "";
}

/**
 * @function trackReport
 * @param {string} event - report_open | report_send | report_send_failed | report_github | report_email
 * @param {string} type
 * @param {string} [reason] - почему не отправилось: offline | too_long | limit | failed
 */
function trackReport(event, type, reason) {
    try {
        if (typeof plausible === "function") plausible(event, { props: Object.assign({ type: normalizeReportType(type) }, reason ? { reason } : {}) });
    } catch (e) { /* аналитика не мешает работе */ }
}

/**
 * @function updateReportPreview
 * @description Превью контекста и координат ровно в том виде, в каком они уйдут (или «не прикладывается»); сброс статуса.
 *              v0.2.56: галочка координат видна только у «Нет стоянки»; карта слишком далеко — галочка снимается с подсказкой.
 */
function updateReportPreview() {
    const form = readReportForm();
    const pre = document.getElementById("reportContextPreview");
    if (pre) pre.textContent = formatReportExtras(form.ctx, form.point) || reportT("reportContextOff");
    const row = document.getElementById("reportPointRow"), box = document.getElementById("reportAttachPoint");
    if (row && row.classList) row.classList.toggle("hidden", form.type !== "parking");
    const label = document.getElementById("reportPointText"), labelKey = _reportPlace ? "reportPlaceLabel" : "reportPointLabel";
    if (label) { label.setAttribute("data-i18n", labelKey); label.textContent = reportT(labelKey); }   // data-i18n: смена языка
    const noPlace = form.type === "parking" && !!box && box.checked && !form.point;
    if (noPlace) box.checked = false;
    setReportStatus(noPlace ? "reportPointZoom" : "");
}

/**
 * @function resetReportPoint
 * @description Галочка координат выключена при каждом открытии и после отправки: согласие — на одно сообщение. v0.2.66: место из
 *              попапа забыто; вопрос о нём без ответа убран из поля, набранный человеком текст остаётся.
 */
function resetReportPoint() {
    const box = document.getElementById("reportAttachPoint");
    if (box) box.checked = false;
    const textEl = document.getElementById("reportText"), text = textEl ? String(textEl.value || "").trim() : "";
    if (_reportPlace && text.endsWith(_reportPlace.prompt.trim())) textEl.value = text.slice(0, -_reportPlace.prompt.trim().length).trim();
    _reportPlace = null;
}

/**
 * @function setReportFallback
 * @param {boolean} on - показать «Скопировать» и e-mail (отправка с сайта не удалась)
 */
function setReportFallback(on) {
    const el = document.getElementById("reportFallback");
    if (el && el.classList) el.classList.toggle("hidden", !on);
}

/**
 * @function openReportModal
 * @description Открывает #reportModal (из футера или из #contactModal — окно контактов закрывается).
 */
function openReportModal() {
    const contact = document.getElementById("contactModal");
    if (contact && contact.classList) contact.classList.add("hidden");
    const modal = document.getElementById("reportModal");
    if (!modal) return;
    modal.classList.remove("hidden");
    if (_reportOpenedAt === null) _reportOpenedAt = Date.now();
    resetReportPoint();
    updateReportPreview();
    trackReport("report_open", readReportForm().type);
}

/**
 * @function openReportForPlace
 * @description v0.2.66: форма о конкретном месте карты: тип «Стоянка», вопрос в поле (после уже набранного текста), координаты места
 *              видны в превью. Без ответа на вопрос не отправляется (getReportTextProblem).
 * @param {{prompt: string, point: string}} place - point: «52.22970, 21.01220»
 * @returns {boolean} форма открыта
 */
function openReportForPlace(place) {
    const $ = (id) => document.getElementById(id), typeEl = $("reportType"), textEl = $("reportText"), box = $("reportAttachPoint");
    if (_reportSending || !typeEl || !textEl || !box) return false;
    resetReportPoint();
    typeEl.value = "parking";
    openReportModal();
    const draft = String(textEl.value || "").trim();
    _reportPlace = { prompt: place.prompt, point: place.point };
    textEl.value = `${draft ? `${draft}\n\n` : ""}${place.prompt.trim()} `;
    box.checked = true;
    updateReportPreview();
    if (typeof textEl.focus === "function") textEl.focus();
    if (typeof textEl.setSelectionRange === "function") textEl.setSelectionRange(textEl.value.length, textEl.value.length);
    return true;
}

/**
 * @function copyTextToClipboard
 * @param {string} text
 * @returns {Promise<boolean>} скопировано
 */
function copyTextToClipboard(text) {
    try {
        if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            return navigator.clipboard.writeText(text).then(() => true, () => false);
        }
    } catch (e) { /* нет доступа к буферу */ }
    return Promise.resolve(false);
}

/**
 * @function getReportChallenge
 * @description Turnstile — только при заданном ключе: сторонний скрипт не грузится, пока выключатель выключен.
 * @param {string} [siteKey=REPORT_CONFIG.turnstileSiteKey]
 * @returns {Promise<string>} токен; "" — выключен или не загрузился (тогда решает сервер)
 */
function getReportChallenge(siteKey = REPORT_CONFIG.turnstileSiteKey) {
    const box = document.getElementById("reportTurnstile");
    if (!siteKey || !box) return Promise.resolve("");
    return new Promise((resolve) => {
        const render = () => {
            box.textContent = "";
            window.turnstile.render(box, { sitekey: siteKey, callback: resolve, "error-callback": () => resolve("") });
        };
        if (window.turnstile) { render(); return; }
        const s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.onload = render;
        s.onerror = () => resolve("");
        document.head.appendChild(s);
    });
}

/**
 * @function postReport
 * @param {string} body - JSON
 * @returns {Promise<string>} "" — принято; иначе причина: limit | too_long | failed
 */
async function postReport(body) {
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), REPORT_CONFIG.sendTimeoutMs) : null;
    try {
        const res = await fetch(REPORT_CONFIG.endpoint, Object.assign({ method: "POST", headers: { "Content-Type": "application/json" }, credentials: "omit", body },
            ctrl ? { signal: ctrl.signal } : {}));
        if (res.status === 429) return "limit";
        if (res.status === 413) return "too_long";
        const answer = res.ok ? await res.json() : null;   // 200 без {ok: true} — это не Worker, а страница сайта
        return answer && answer.ok === true ? "" : "failed";
    } catch (e) {
        return "failed";
    } finally {
        if (timer) clearTimeout(timer);
    }
}

/**
 * @function submitReport
 * @description v0.2.56: отправка с сайта. Текст исчезает из поля только после подтверждённой отправки.
 * @returns {Promise<boolean>} отправлено
 */
async function submitReport() {
    if (_reportSending) return false;
    const form = readReportForm();
    if (getReportTextProblem(form)) { setReportStatus(getReportTextProblem(form)); return false; }
    const $ = (id) => document.getElementById(id);
    const btn = $("reportSendBtn"), textEl = $("reportText"), trap = $("reportWebsite");
    const fail = (reason) => {
        setReportStatus({ offline: "reportOffline", limit: "reportLimit", too_long: "reportTooLong" }[reason] || "reportFailed");
        setReportFallback(true);
        trackReport("report_send_failed", form.type, reason);
        return false;
    };
    const build = (elapsed, token) => JSON.stringify(Object.assign({ type: form.type, text: form.text, context: form.ctx, elapsed, website: trap ? trap.value : "" },
        form.point ? { point: form.point } : {}, token ? { token } : {}));
    if (typeof navigator !== "undefined" && navigator.onLine === false) return fail("offline");
    if (new TextEncoder().encode(build(0, "")).length > REPORT_CONFIG.maxBodyBytes - 32) return fail("too_long");
    _reportSending = true;
    if (btn) btn.disabled = true;
    if (textEl) textEl.readOnly = true;
    setReportStatus("reportSending");
    try {
        const token = await getReportChallenge();
        // Быстрый человек (текст остался с прошлого раза) не должен получить отказ «слишком быстро» — ждём за него
        const since = _reportOpenedAt === null ? Date.now() : _reportOpenedAt;
        const wait = REPORT_CONFIG.minFillMs + 100 - (Date.now() - since);
        if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
        const reason = await postReport(build(Date.now() - since, token));
        if (reason) return fail(reason);
        if (textEl) textEl.value = "";
        resetReportPoint();
        updateReportPreview();
        setReportFallback(false);
        setReportStatus("reportSent");
        _reportOpenedAt = Date.now();
        trackReport("report_send", form.type);
        return true;
    } finally {
        _reportSending = false;
        if (btn) btn.disabled = false;
        if (textEl) textEl.readOnly = false;
    }
}

/**
 * @function submitReportGithub
 * @returns {boolean} форма GitHub открыта (пустой текст — нет)
 */
function submitReportGithub() {
    const form = readReportForm();
    if (getReportTextProblem(form)) { setReportStatus(getReportTextProblem(form)); return false; }
    const r = buildGithubIssueUrl(form.type, form.text, form.ctx);
    try { window.open(r.url, "_blank", "noopener,noreferrer"); } catch (e) { /* блокировщик окон */ }
    setReportStatus(r.truncated ? "reportTruncated" : "");
    trackReport("report_github", form.type);
    return true;
}

/**
 * @function submitReportEmail
 * @returns {boolean} почтовый клиент вызван (пустой текст — нет)
 */
function submitReportEmail() {
    const form = readReportForm();
    if (getReportTextProblem(form)) { setReportStatus(getReportTextProblem(form)); return false; }
    const r = buildReportMailto(form.type, form.text, form.ctx, form.point);
    if (r.truncated) {
        copyTextToClipboard(buildReportPlainText(form.type, form.text, form.ctx, form.point)).then((ok) => setReportStatus(ok ? "reportEmailTruncated" : "reportCopyFailed"));
    } else {
        setReportStatus("");
    }
    try { window.location.href = r.href; } catch (e) { /* file:// / WebView без почтового клиента */ }
    trackReport("report_email", form.type);
    return true;
}

/**
 * @function copyReportText
 * @returns {Promise<boolean>} полный текст отчёта скопирован
 */
function copyReportText() {
    const form = readReportForm();
    if (getReportTextProblem(form)) { setReportStatus(getReportTextProblem(form)); return Promise.resolve(false); }
    return copyTextToClipboard(buildReportPlainText(form.type, form.text, form.ctx, form.point)).then((ok) => {
        setReportStatus(ok ? "reportCopied" : "reportCopyFailed");
        return ok;
    });
}

/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — Report a problem / Idea (v0.2.35, D2 variant A)
 * ============================================================================
 * @module      js/modules/feedback_report.js
 * @description Форма «Сообщить о проблеме / Идея» без бэкенда: окно #reportModal (кнопки в футере и в #contactModal),
 *              тип (bug / idea / data), текст, чекбокс «Приложить технический контекст» с видимым превью.
 *              Отправка — на выбор пользователя:
 *                - «Открыть на GitHub» — форма Issue публичного репозитория wlodrek/automotel-eu-hub, поля заполнены
 *                  через query-параметры issue forms (id полей description / context в .github/ISSUE_TEMPLATE/*.yml);
 *                  адрес ≤ REPORT_CONFIG.maxGithubUrlChars, лишний текст обрезается с пометкой;
 *                - «Отправить на e-mail» — mailto:support@automotel.eu, адрес ≤ REPORT_CONFIG.maxMailtoChars (лимит
 *                  почтовых клиентов); обрезанный текст целиком копируется в буфер обмена;
 *                - «Скопировать» — полный текст отчёта в буфер обмена.
 *              Приватность: контекст — только версия, язык, режим, ТС, бренд, тип экрана и округлённая ширина. Никаких
 *              координат, маршрута, адреса страницы, User-Agent: функции контекста их не читают (тест 70).
 *              Plausible: report_open / report_github / report_email {type} — без текста отчёта.
 *              CSP: только навигация (github.com, mailto) — connect-src не меняется; события — белый список
 *              dom_actions.js. Зависимости (call-time): TRANSLATIONS (translations.js), currentLang / currentAppMode (app.js),
 *              VEHICLE_CONFIGS (config.js), plausible (analytics_shim.js).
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
    templates: Object.freeze({ bug: "bug_report.yml", idea: "feature_request.yml", data: "data_issue.yml" })
});
/** @global {Array<string>} REPORT_TYPES - типы отчёта (значения #reportType) */
const REPORT_TYPES = Object.freeze(["bug", "idea", "data"]);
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
    const langs = ["en", "pl", "de", "ru", "ua", "be"];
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
 * @function normalizeReportType
 * @param {*} type
 * @returns {string} bug | idea | data (иначе bug)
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
 * @returns {string}
 */
function buildReportPlainText(type, text, ctx) {
    const parts = [`Type: ${normalizeReportType(type)}`, "", String(text || "").trim()];
    if (ctx) parts.push("", "---", formatReportContext(ctx));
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
 * @returns {{href: string, truncated: boolean}}
 */
function buildReportMailto(type, text, ctx) {
    const t = normalizeReportType(type);
    const head = `mailto:${REPORT_CONFIG.email}?subject=${encodeURIComponent(`AutoMotel ${buildReportTitle(t, text)}`)}`;
    const r = fitReportText(String(text || "").trim(), (s) => `${head}&body=${encodeURIComponent(buildReportPlainText(t, s, ctx))}`,
        REPORT_CONFIG.maxMailtoChars, "\n[… truncated — full text in the clipboard]");
    return { href: r.value, truncated: r.truncated };
}

/**
 * @function readReportForm
 * @returns {{type: string, text: string, ctx: (Object|null)}} значения формы (текст ≤ maxTextChars)
 */
function readReportForm() {
    const $ = (id) => document.getElementById(id);
    const typeEl = $("reportType"), textEl = $("reportText"), attachEl = $("reportAttachContext");
    return {
        type: normalizeReportType(typeEl ? typeEl.value : "bug"),
        text: String(textEl && textEl.value ? textEl.value : "").trim().slice(0, REPORT_CONFIG.maxTextChars),
        ctx: attachEl && attachEl.checked ? getReportContext() : null
    };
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
 * @param {string} event - report_open | report_github | report_email
 * @param {string} type
 */
function trackReport(event, type) {
    try {
        if (typeof plausible === "function") plausible(event, { props: { type: normalizeReportType(type) } });
    } catch (e) { /* аналитика не мешает работе */ }
}

/**
 * @function updateReportPreview
 * @description Превью контекста ровно в том виде, в каком он уйдёт (или «не прикладывается»); сброс статуса.
 */
function updateReportPreview() {
    const form = readReportForm();
    const pre = document.getElementById("reportContextPreview");
    if (pre) pre.textContent = form.ctx ? formatReportContext(form.ctx) : reportT("reportContextOff");
    setReportStatus("");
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
    updateReportPreview();
    trackReport("report_open", readReportForm().type);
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
 * @function submitReportGithub
 * @returns {boolean} форма GitHub открыта (пустой текст — нет)
 */
function submitReportGithub() {
    const form = readReportForm();
    if (!form.text) { setReportStatus("reportEmpty"); return false; }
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
    if (!form.text) { setReportStatus("reportEmpty"); return false; }
    const r = buildReportMailto(form.type, form.text, form.ctx);
    if (r.truncated) {
        copyTextToClipboard(buildReportPlainText(form.type, form.text, form.ctx)).then((ok) => setReportStatus(ok ? "reportEmailTruncated" : "reportCopyFailed"));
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
    if (!form.text) { setReportStatus("reportEmpty"); return Promise.resolve(false); }
    return copyTextToClipboard(buildReportPlainText(form.type, form.text, form.ctx)).then((ok) => {
        setReportStatus(ok ? "reportCopied" : "reportCopyFailed");
        return ok;
    });
}

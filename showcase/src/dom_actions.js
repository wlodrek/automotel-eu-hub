/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — DOM Actions: event delegation without inline JS
 * ============================================================================
 * @module      js/modules/dom_actions.js
 * @description v0.2.21 (тикет M5, решение PO: вариант А) — замена всех инлайн-обработчиков `on*="..."` в index.html
 *              и HTML-шаблонах JS, чтобы Nginx мог убрать 'unsafe-inline' из script-src.
 *              Разметка описывает действие data-атрибутами:
 *                - data-click / data-input / data-change / data-blur="имяДействия" — какое действие на какое событие;
 *                - data-arg="значение" — один аргумент (тип задаёт белый список, а не разметка);
 *                - data-lat / data-lng — координаты для navigateToHotel;
 *                - data-hold-scroll="left|right" — стрелки вкладок ночлегов: удержание мышью / пальцем прокручивает
 *                  непрерывно (startContinuousScroll / stopContinuousScroll), как прежние onmousedown / ontouchstart.
 *              Один слушатель на document на тип события. Вызываются ТОЛЬКО действия из DOM_ACTIONS
 *              (белый список): внедрённая разметка не может вызвать произвольную глобальную функцию
 *              («script gadget»), а аргументы приводятся к типу из списка, событие в функции не передаётся.
 *              Слушатели ставятся при загрузке файла (не в шаге загрузки app.js): кнопки работают, даже если
 *              упал другой шаг старта, — как это было с инлайн-обработчиками. Перерисованные кнопки (точки
 *              маршрута, карточки отелей) не требуют повторной привязки.
 *              Семантика прежних атрибутов сохранена: click срабатывает на каждом элементе цепочки с data-click
 *              (как всплытие инлайн-обработчиков), blur ловится через focusout, mouseleave — в фазе захвата и только
 *              на самой стрелке (mouseleave не всплывает и не срабатывал от иконки внутри кнопки).
 *              Зависимости (call-time): функции из DOM_ACTIONS — глобальные функции страницы (app.js, ui_controller.js,
 *              stops_ui.js, hotels_service.js, pdf_generator.js и др.).
 * ============================================================================
 */

/**
 * @global {Object<string, string>} DOM_ACTIONS - белый список действий разметки: имя глобальной функции → тип аргумента.
 *         "none" — без аргументов; "string" / "number" / "boolean" — один data-arg; "value" — значение поля
 *         (прежнее this.value); "latlng" — Number(data-lat), Number(data-lng).
 */
const DOM_ACTIONS = Object.freeze({
    // Шапка, режимы, подрежимы
    toggleNightHUDMode: "none",
    // v0.2.40: «⚙ Вид» (ui_view.js) — окно, пресет, галочка виджета, чип скрытой настройки, «Всегда разблокировано»
    openUiViewModal: "none",
    setUiPreset: "string",
    toggleUiWidget: "string",
    revealUiWidget: "string",
    setUiMapUnlocked: "none",
    setAppMode: "string",
    setTouristSubMode: "string",
    setB2BSubMode: "string",
    // SOS / «Отели рядом»
    setSosLocateMode: "string",
    onSosGetGpsLocation: "none",
    setSosTimeBuffer: "number",
    calculateSosTachoStops: "none",
    restoreRouteFromOfflineCache: "none",
    // Смена водителя
    setShiftPresetLimit: "number",
    setShiftRemainingHours: "number",
    onShiftProgressSliderChange: "none",
    toggleShiftGpsMode: "boolean",
    // ТС, топливо, темп, радиус
    onTouristPaceChange: "none",
    onVehicleTypeChange: "none",
    onVehicleWeightChange: "none",   // v0.2.60: полная масса и «С прицепом» (driving_bans.js)
    departWithoutBans: "number",     // v0.2.61: «Выехать … — без запретов» под предупреждением о запрете
    onFuelConsumptionInput: "none",
    validateAndRecalcFuelConsumption: "none",
    setFuelType: "string",
    setHighwayRadius: "number",
    // v0.2.44: «Повторить» в плашке незагруженных стран (data_files.js)
    retryFailedDataFiles: "none",
    // Точки маршрута (шаблоны ui_controller.js)
    moveWaypointUp: "number",
    moveWaypointDown: "number",
    removeWaypoint: "number",
    // Итоги маршрута, PDF, топливный советник
    openFullRouteInGoogleMaps: "none",
    // v0.2.39: «📌 Мои ночлеги» (pinned_stays.js) — закрепить / открепить, «🧭 Маршрут дня», выбор объёма Google Maps
    togglePinnedStay: "string",
    unpinStayNight: "number",
    openDayRouteInGoogleMaps: "number",
    chooseGoogleMapsScope: "string",
    shareRouteToDriver: "none",
    generatePDFReport: "none",
    zoomToFuelAdvisorBorder: "none",
    // Вкладки ночлегов (stops_ui.js)
    scrollStopTabs: "string",
    startContinuousScroll: "string",
    stopContinuousScroll: "none",
    // Карточка отеля (шаблон hotels_service.js)
    navigateToHotel: "latlng",
    // v0.2.25: попап отеля на карте → его карточка в списке (hotels_service.js, safe_pair.js, corridor_hotels.js)
    selectHotelCard: "string",
    selectHotelCardByOsmId: "string",
    // v0.2.26: «Показать ещё» под карточками остановки (hotels_service.js)
    showMoreStopHotels: "none",
    // Карта
    switchMapLayer: "string",
    toggleMobileView: "none",
    toggleMapLegend: "none",
    toggleRestAreaLayer: "none",     // v0.2.65: площадки отдыха без отметки для фур (rest_areas.js)
    reportRestAreaTrucks: "latlng",  // v0.2.66: «Фуры здесь стоят? Сообщить» — открывает форму обращения
    openPoiLegend: "none",           // v0.2.66: «Что значат значки» (poi_info.js)
    // Модальные окна, справка, cookie
    openHelpModal: "none",
    // v0.2.31 RFC-53: «Подробнее в справке →» из предупреждений (цель проверяет parseHelpTarget, user_guides.js)
    openHelpSection: "string",
    openLegalModal: "none",
    openContactModal: "none",
    // v0.2.35: «Сообщить о проблеме / Идея» (feedback_report.js)
    openReportModal: "none",
    updateReportPreview: "none",
    submitReport: "none",   // v0.2.56: POST /api/feedback
    submitReportGithub: "none",
    submitReportEmail: "none",
    copyReportText: "none",
    closeModal: "string",
    closeToastModal: "none",
    setGuideTab: "string",
    toggleHelpNav: "none",           // v0.2.74: «🔍» в шапке справки на телефоне (user_guides.js)
    onHelpSearchInput: "value",
    resetHelpSearch: "none",         // v0.2.78: «Сбросить» в плашке фильтра справки (user_guides.js)
    closeRadiusExpandModal: "boolean",
    confirmRadiusExpand: "none",
    acceptCookies: "none"
});

/** @global {Object<string, string>} DOM_ACTION_EVENT_ATTRS - тип события DOM → data-атрибут с именем действия */
const DOM_ACTION_EVENT_ATTRS = Object.freeze({ click: "click", input: "input", change: "change", focusout: "blur" });

/**
 * @function parseDomActionArgs
 * @description Аргументы действия по его типу из белого списка. Некорректное значение (не число, не true/false,
 *              нет координат) — null: действие не вызывается.
 * @param {string} kind - тип из DOM_ACTIONS
 * @param {Element} el - элемент с data-атрибутами
 * @returns {(Array|null)}
 */
function parseDomActionArgs(kind, el) {
    const ds = (el && el.dataset) || {};
    switch (kind) {
        case "none": return [];
        case "string": return typeof ds.arg === "string" ? [ds.arg] : null;
        case "number": {
            const n = ds.arg === undefined || ds.arg === "" ? NaN : Number(ds.arg);
            return Number.isFinite(n) ? [n] : null;
        }
        case "boolean": return ds.arg === "true" ? [true] : ds.arg === "false" ? [false] : null;
        case "value": return [el && el.value !== undefined && el.value !== null ? String(el.value) : ""];
        case "latlng": {
            const lat = Number(ds.lat), lng = Number(ds.lng);
            return ds.lat !== undefined && ds.lng !== undefined && Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
        }
        default: return null;
    }
}

/**
 * @function runDomAction
 * @description Вызывает действие из белого списка с типизированными аргументами. Имя вне списка, отсутствующая
 *              функция или неверный аргумент — предупреждение в консоль, без вызова и без исключения.
 * @param {string} name - имя действия (= имя глобальной функции)
 * @param {Element} el - элемент, на котором объявлено действие
 * @param {Array} [argsOverride] - готовые аргументы (стрелки вкладок: направление из data-hold-scroll)
 * @returns {boolean} действие вызвано
 */
function runDomAction(name, el, argsOverride) {
    if (typeof name !== "string" || !Object.prototype.hasOwnProperty.call(DOM_ACTIONS, name)) {
        if (typeof console !== "undefined") console.warn("[DOM actions] not allowed:", name);
        return false;
    }
    const fn = globalThis[name];
    if (typeof fn !== "function") {
        if (typeof console !== "undefined") console.warn("[DOM actions] missing function:", name);
        return false;
    }
    const args = argsOverride || parseDomActionArgs(DOM_ACTIONS[name], el);
    if (!args) {
        if (typeof console !== "undefined") console.warn("[DOM actions] bad argument for", name);
        return false;
    }
    fn(...args);
    return true;
}

/**
 * @function handleDomActionEvent
 * @description Общий обработчик делегирования (click, input, change, focusout). Для click — каждый элемент цепочки
 *              предков с data-click, от цели наружу (как всплытие прежних onclick); для остальных — ближайший.
 * @param {Event} e
 * @returns {number} сколько действий вызвано
 */
function handleDomActionEvent(e) {
    const attr = e && DOM_ACTION_EVENT_ATTRS[e.type];
    const start = attr && e.target && typeof e.target.closest === "function" ? e.target : null;
    if (!start) return 0;
    const sel = `[data-${attr}]`;
    let n = 0;
    let el = start.closest(sel);
    while (el) {
        if (runDomAction(el.getAttribute(`data-${attr}`), el)) n++;
        if (e.type !== "click") break;
        const parent = el.parentElement;
        el = parent && typeof parent.closest === "function" ? parent.closest(sel) : null;
    }
    return n;
}

/**
 * @function handleHoldScrollEvent
 * @description Стрелки вкладок ночлегов (data-hold-scroll): mousedown / touchstart — непрерывная прокрутка,
 *              mouseup / touchend — стоп с любой точки стрелки; mouseleave — только с самой стрелки.
 * @param {Event} e
 * @returns {boolean} действие вызвано
 */
function handleHoldScrollEvent(e) {
    if (!e || !e.target) return false;
    if (e.type === "mouseleave") {
        const t = e.target;
        if (!t.dataset || !t.dataset.holdScroll) return false;
        return runDomAction("stopContinuousScroll", t);
    }
    const btn = typeof e.target.closest === "function" ? e.target.closest("[data-hold-scroll]") : null;
    if (!btn) return false;
    if (e.type === "mousedown" || e.type === "touchstart") {
        const dir = btn.dataset.holdScroll;
        return dir === "left" || dir === "right" ? runDomAction("startContinuousScroll", btn, [dir]) : false;
    }
    if (e.type === "mouseup" || e.type === "touchend") return runDomAction("stopContinuousScroll", btn);
    return false;
}

/**
 * @function installDomActions
 * @description Ставит слушатели делегирования на document (один раз). Вызывается при загрузке файла.
 * @param {Document} [doc=document]
 * @returns {boolean} слушатели поставлены
 */
function installDomActions(doc) {
    const d = doc || (typeof document !== "undefined" ? document : null);
    if (!d || typeof d.addEventListener !== "function" || d.__domActionsInstalled) return false;
    d.__domActionsInstalled = true;
    Object.keys(DOM_ACTION_EVENT_ATTRS).forEach((type) => d.addEventListener(type, handleDomActionEvent));
    ["mousedown", "mouseup", "touchend"].forEach((type) => d.addEventListener(type, handleHoldScrollEvent));
    d.addEventListener("touchstart", handleHoldScrollEvent, { passive: true });
    d.addEventListener("mouseleave", handleHoldScrollEvent, true);   // не всплывает: только фаза захвата
    return true;
}

installDomActions();

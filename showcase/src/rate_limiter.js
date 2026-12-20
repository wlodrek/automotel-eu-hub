/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — OSM Rate Limiter Module
 * ============================================================================
 * @module      js/modules/rate_limiter.js
 * @description Глобальный rate limiter для OSM/Nominatim API запросов.
 *              Гарантирует не более 1 запроса в секунду (политика Nominatim),
 *              отменяет предыдущие запросы при быстрой смене вкладок (AbortController).
 *              Extracted from app.js (Phase 5, Sprint 3).
 *              v0.2.18: настоящая очередь (параллельные вызовы идут строго по одному в секунду) и отмена только
 *              внутри своей группы `abortGroup`. Раньше любой вызов отменял предыдущий — параллельный геокодинг
 *              точек маршрута отменял соседей, и отменённые города молча получали координаты Берлина.
 * ============================================================================
 */

/**
 * @global {Object} _osmRateLimiter - Глобальный rate limiter для OSM/Nominatim API запросов.
 * @description Гарантирует не более 1 запроса в секунду к серверам OSM (политика Nominatim),
 *              отменяет предыдущие запросы при быстрой смене вкладок (debounce через AbortController).
 */
const _osmRateLimiter = {
    lastCallTime: 0,
    /** @type {number} минимальный интервал между стартами запросов (политика Nominatim: 1 req/s) */
    minIntervalMs: 1000,
    /** @type {Promise<void>} хвост очереди: каждый вызов ждёт, пока предыдущий получит свой слот */
    _queue: Promise.resolve(),
    /** @type {Object<string, AbortController>} активный запрос каждой группы отмены */
    _active: {},
    /** @type {Object<string, number>} номер последнего вызова группы: устаревший вызов не тратит запрос */
    _groupSeq: {},
    /**
     * @method _waitTurn
     * @description Встаёт в очередь и ждёт своего слота: между стартами запросов не меньше minIntervalMs (1000 мс).
     * @param {function(): boolean} [isStale] - вызов уже вытеснен более новым своей группы: слот не ждём и не тратим
     * @returns {Promise<void>}
     */
    _waitTurn(isStale) {
        const turn = this._queue.then(async () => {
            if (isStale && isStale()) return;
            const elapsed = Date.now() - this.lastCallTime;
            if (elapsed < this.minIntervalMs) await new Promise(r => setTimeout(r, this.minIntervalMs - elapsed));
            this.lastCallTime = Date.now();
        });
        this._queue = turn.catch(() => {});
        return turn;
    },
    /**
     * @method fetch
     * @description Rate-limited fetch для OSM API. Очередь 1 req/sec, с автоматическим AbortController.
     * @param {string} url - URL запроса
     * @param {Object} [options] - fetch options (headers и пр.). `options.abortGroup` (не уходит в fetch):
     *        строка — новый вызов отменяет активный и ожидающий запрос той же группы (по умолчанию "default",
     *        поиск отелей при смене вкладок); null — запрос никогда не отменяется другими (геокодинг точек).
     * @param {number} [timeoutMs=5000] - таймаут запроса в мс (отсчёт с момента отправки, не с постановки в очередь)
     * @returns {Promise<Response>}
     */
    async fetch(url, options = {}, timeoutMs = 5000) {
        const { abortGroup = "default", ...fetchOptions } = options || {};
        let seq = 0;
        if (abortGroup !== null) {
            const prev = this._active[abortGroup];
            if (prev) {
                try { prev.abort(); } catch (_) {}
                delete this._active[abortGroup];
            }
            seq = (this._groupSeq[abortGroup] || 0) + 1;
            this._groupSeq[abortGroup] = seq;
        }
        const isStale = () => abortGroup !== null && this._groupSeq[abortGroup] !== seq;
        await this._waitTurn(isStale);
        if (isStale()) {
            const err = new Error("Superseded by a newer request of the same group");
            err.name = "AbortError";
            throw err;
        }
        // Создаём новый AbortController с таймаутом
        const controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        if (abortGroup !== null && controller) this._active[abortGroup] = controller;
        const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            return await fetch(url, {
                ...fetchOptions,
                signal: controller ? controller.signal : undefined
            });
        } finally {
            if (timeoutId) clearTimeout(timeoutId);
            if (abortGroup !== null && this._active[abortGroup] === controller) {
                delete this._active[abortGroup];
            }
        }
    }
};

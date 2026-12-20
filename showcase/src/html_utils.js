/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — HTML Safety Utilities
 * ============================================================================
 * @module      js/modules/html_utils.js
 * @description Общий хелпер экранирования для всех строк из внешних источников (OpenStreetMap / Nominatim /
 *              Overpass, параметры permalink ?r=..., ввод пользователя), которые попадают в innerHTML,
 *              атрибуты (value, title, href) или в окно печати PDF. Решение PO по находке XSS (RFC-06 Шаг 4).
 *              Подключается первым из модулей: остальные модули вызывают escapeHtml() во время работы.
 * ============================================================================
 */

/**
 * @function escapeHtml
 * @description Экранирует & < > " ' — результат безопасен и в тексте элемента, и в значении атрибута
 *              в двойных или одинарных кавычках. null / undefined → пустая строка.
 * @param {*} value
 * @returns {string}
 */
function escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

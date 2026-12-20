/**
 * ============================================================================
 * AutoMotel EU & AuraTIR COM — Local QR Code Encoder (v0.2.11)
 * ============================================================================
 * @module      js/modules/qr_code.js
 * @description QR-код для наряда водителю (waybill.js) и для точек ночлега в маршрутном листе (pdf_generator.js,
 *              RFC-20, v0.2.14) строится ЛОКАЛЬНО: ссылка с данными рейса и координаты стоянок никуда не отправляются.
 *              ISO/IEC 18004: байтовый режим, версии 1–20 (до 858 байт при уровне L), уровни коррекции L/M/Q/H,
 *              Рида — Соломона по GF(256) (0x11D), 8 масок с выбором по штрафам N1–N4, формат и версия по BCH.
 *              Результат — матрица модулей и SVG (тёмное на светлом, тихая зона 4 модуля).
 *              Проверено против эталонной qrcode-generator 1.4.4 (MIT) на всех версиях и масках (см. отчёт v0.2.11).
 *              Без зависимостей; глобалы: buildQrMatrix(), qrMatrixToSvg(), QR_MAX_VERSION.
 * ============================================================================
 */

/** @global {number} QR_MAX_VERSION - старше v20 (97×97) код на телефоне читается плохо — наряд тогда только ссылкой */
const QR_MAX_VERSION = 20;

/**
 * @constant QR_RS_BLOCKS - структура блоков [ecPerBlock, blocks1, data1, blocks2, data2] для версий 1–20,
 *           порядок уровней L, M, Q, H (ISO/IEC 18004, табл. 9).
 */
const QR_RS_BLOCKS = [
    null,
    [[7, 1, 19, 0, 0], [10, 1, 16, 0, 0], [13, 1, 13, 0, 0], [17, 1, 9, 0, 0]],
    [[10, 1, 34, 0, 0], [16, 1, 28, 0, 0], [22, 1, 22, 0, 0], [28, 1, 16, 0, 0]],
    [[15, 1, 55, 0, 0], [26, 1, 44, 0, 0], [18, 2, 17, 0, 0], [22, 2, 13, 0, 0]],
    [[20, 1, 80, 0, 0], [18, 2, 32, 0, 0], [26, 2, 24, 0, 0], [16, 4, 9, 0, 0]],
    [[26, 1, 108, 0, 0], [24, 2, 43, 0, 0], [18, 2, 15, 2, 16], [22, 2, 11, 2, 12]],
    [[18, 2, 68, 0, 0], [16, 4, 27, 0, 0], [24, 4, 19, 0, 0], [28, 4, 15, 0, 0]],
    [[20, 2, 78, 0, 0], [18, 4, 31, 0, 0], [18, 2, 14, 4, 15], [26, 4, 13, 1, 14]],
    [[24, 2, 97, 0, 0], [22, 2, 38, 2, 39], [22, 4, 18, 2, 19], [26, 4, 14, 2, 15]],
    [[30, 2, 116, 0, 0], [22, 3, 36, 2, 37], [20, 4, 16, 4, 17], [24, 4, 12, 4, 13]],
    [[18, 2, 68, 2, 69], [26, 4, 43, 1, 44], [24, 6, 19, 2, 20], [28, 6, 15, 2, 16]],
    [[20, 4, 81, 0, 0], [30, 1, 50, 4, 51], [28, 4, 22, 4, 23], [24, 3, 12, 8, 13]],
    [[24, 2, 92, 2, 93], [22, 6, 36, 2, 37], [26, 4, 20, 6, 21], [28, 7, 14, 4, 15]],
    [[26, 4, 107, 0, 0], [22, 8, 37, 1, 38], [24, 8, 20, 4, 21], [22, 12, 11, 4, 12]],
    [[30, 3, 115, 1, 116], [24, 4, 40, 5, 41], [20, 11, 16, 5, 17], [24, 11, 12, 5, 13]],
    [[22, 5, 87, 1, 88], [24, 5, 41, 5, 42], [30, 5, 24, 7, 25], [24, 11, 12, 7, 13]],
    [[24, 5, 98, 1, 99], [28, 7, 45, 3, 46], [24, 15, 19, 2, 20], [30, 3, 15, 13, 16]],
    [[28, 1, 107, 5, 108], [28, 10, 46, 1, 47], [28, 1, 22, 15, 23], [28, 2, 14, 17, 15]],
    [[30, 5, 120, 1, 121], [26, 9, 43, 4, 44], [28, 17, 22, 1, 23], [28, 2, 14, 19, 15]],
    [[28, 3, 113, 4, 114], [26, 3, 44, 11, 45], [26, 17, 21, 4, 22], [26, 9, 13, 16, 14]],
    [[28, 3, 107, 5, 108], [26, 3, 41, 13, 42], [30, 15, 24, 5, 25], [28, 15, 15, 10, 16]]
];

/** @constant QR_ALIGNMENT_POSITIONS - центры выравнивающих узоров для версий 1–20 */
const QR_ALIGNMENT_POSITIONS = [
    null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
    [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78],
    [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90]
];

/** @constant QR_EC_LEVELS - индекс в QR_RS_BLOCKS и биты уровня для формата */
const QR_EC_LEVELS = { L: { idx: 0, bits: 1 }, M: { idx: 1, bits: 0 }, Q: { idx: 2, bits: 3 }, H: { idx: 3, bits: 2 } };

const _qrGf = (() => {
    const exp = new Array(512), log = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
        exp[i] = x; log[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
    return { exp, log };
})();

/**
 * @function qrGfMul
 * @param {number} a
 * @param {number} b
 * @returns {number} произведение в GF(256)
 */
function qrGfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return _qrGf.exp[_qrGf.log[a] + _qrGf.log[b]];
}

/**
 * @function qrReedSolomon
 * @description Остаток деления данных блока на порождающий многочлен (x − α⁰)…(x − α^(n−1)).
 * @param {Array<number>} data - байты данных блока
 * @param {number} ecLen - число байт коррекции
 * @returns {Array<number>}
 */
function qrReedSolomon(data, ecLen) {
    let gen = [1];
    for (let i = 0; i < ecLen; i++) {
        const next = new Array(gen.length + 1).fill(0);
        for (let j = 0; j < gen.length; j++) {
            next[j] ^= gen[j];
            next[j + 1] ^= qrGfMul(gen[j], _qrGf.exp[i]);
        }
        gen = next;
    }
    const rem = new Array(ecLen).fill(0);
    for (const byte of data) {
        const factor = byte ^ rem[0];
        rem.shift();
        rem.push(0);
        if (factor !== 0) for (let j = 0; j < ecLen; j++) rem[j] ^= qrGfMul(gen[j + 1], factor);
    }
    return rem;
}

/**
 * @function qrUtf8Bytes
 * @param {string} text
 * @returns {Array<number>} байты UTF-8
 */
function qrUtf8Bytes(text) {
    const out = [];
    const s = unescape(encodeURIComponent(String(text)));
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
}

/**
 * @function qrDataCapacity
 * @param {number} version
 * @param {string} ecl - L | M | Q | H
 * @returns {number} число байт данных (кодовых слов)
 */
function qrDataCapacity(version, ecl) {
    const b = QR_RS_BLOCKS[version][QR_EC_LEVELS[ecl].idx];
    return b[1] * b[2] + b[3] * b[4];
}

/**
 * @function qrEncodeCodewords
 * @description Битовый поток (режим «байт», длина, данные, терминатор, заполнители 0xEC/0x11), блоки, коррекция,
 *              чередование.
 * @param {Array<number>} bytes
 * @param {number} version
 * @param {string} ecl
 * @returns {Array<number>} итоговые кодовые слова
 */
function qrEncodeCodewords(bytes, version, ecl) {
    const capacity = qrDataCapacity(version, ecl);
    const bits = [];
    const put = (value, len) => { for (let i = len - 1; i >= 0; i--) bits.push((value >>> i) & 1); };
    put(4, 4);
    put(bytes.length, version < 10 ? 8 : 16);
    bytes.forEach((b) => put(b, 8));
    for (let i = 0; i < 4 && bits.length < capacity * 8; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
    for (let pad = 0; data.length < capacity; pad++) data.push(pad % 2 ? 0x11 : 0xec);

    const [ecLen, n1, d1, n2, d2] = QR_RS_BLOCKS[version][QR_EC_LEVELS[ecl].idx];
    const blocks = [];
    let offset = 0;
    for (let i = 0; i < n1 + n2; i++) {
        const len = i < n1 ? d1 : d2;
        const chunk = data.slice(offset, offset + len);
        offset += len;
        blocks.push({ data: chunk, ec: qrReedSolomon(chunk, ecLen) });
    }
    const out = [];
    const maxData = Math.max(d1, d2);
    for (let i = 0; i < maxData; i++) blocks.forEach((b) => { if (i < b.data.length) out.push(b.data[i]); });
    for (let i = 0; i < ecLen; i++) blocks.forEach((b) => out.push(b.ec[i]));
    return out;
}

/**
 * @function qrBch
 * @param {number} value
 * @param {number} poly
 * @param {number} dataBits
 * @returns {number} (value << степень poly) | остаток
 */
function qrBch(value, poly, dataBits) {
    const polyDeg = Math.floor(Math.log2(poly));
    let rem = value << polyDeg;
    for (let i = dataBits + polyDeg - 1; i >= polyDeg; i--) if ((rem >>> i) & 1) rem ^= poly << (i - polyDeg);
    return (value << polyDeg) | rem;
}

/**
 * @function qrMaskFn
 * @param {number} mask - 0..7
 * @returns {Function} (row, col) → инвертировать ли модуль
 */
function qrMaskFn(mask) {
    switch (mask) {
        case 0: return (i, j) => (i + j) % 2 === 0;
        case 1: return (i) => i % 2 === 0;
        case 2: return (i, j) => j % 3 === 0;
        case 3: return (i, j) => (i + j) % 3 === 0;
        case 4: return (i, j) => (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case 5: return (i, j) => ((i * j) % 2) + ((i * j) % 3) === 0;
        case 6: return (i, j) => (((i * j) % 2) + ((i * j) % 3)) % 2 === 0;
        default: return (i, j) => (((i * j) % 3) + ((i + j) % 2)) % 2 === 0;
    }
}

/**
 * @function qrBuildForMask
 * @description Матрица modules[row][col] (true — тёмный) для заданной маски.
 * @param {Array<number>} codewords
 * @param {number} version
 * @param {string} ecl
 * @param {number} mask
 * @returns {Array<Array<boolean>>}
 */
function qrBuildForMask(codewords, version, ecl, mask) {
    const n = version * 4 + 17;
    const m = Array.from({ length: n }, () => new Array(n).fill(null));
    const finder = (row, col) => {
        for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
            const rr = row + r, cc = col + c;
            if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
            m[rr][cc] = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
                (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        }
    };
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    const pos = QR_ALIGNMENT_POSITIONS[version];
    for (const r of pos) for (const c of pos) {
        if (m[r][c] !== null) continue;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
            m[r + dr][c + dc] = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
        }
    }
    for (let i = 8; i < n - 8; i++) {
        if (m[i][6] === null) m[i][6] = i % 2 === 0;
        if (m[6][i] === null) m[6][i] = i % 2 === 0;
    }
    // Формат: 5 бит (уровень + маска) + BCH(15,5), XOR 0x5412
    const format = qrBch((QR_EC_LEVELS[ecl].bits << 3) | mask, 0x537, 5) ^ 0x5412;
    for (let i = 0; i < 15; i++) {
        const bit = ((format >> i) & 1) === 1;
        if (i < 6) m[i][8] = bit; else if (i < 8) m[i + 1][8] = bit; else m[n - 15 + i][8] = bit;
        if (i < 8) m[8][n - i - 1] = bit; else if (i < 9) m[8][15 - i] = bit; else m[8][14 - i] = bit;
    }
    m[n - 8][8] = true;
    // Версия (v ≥ 7): BCH(18,6), образующий 0x1F25
    if (version >= 7) {
        const vbits = qrBch(version, 0x1f25, 6);
        for (let i = 0; i < 18; i++) {
            const bit = ((vbits >> i) & 1) === 1;
            m[Math.floor(i / 3)][(i % 3) + n - 11] = bit;
            m[(i % 3) + n - 11][Math.floor(i / 3)] = bit;
        }
    }
    // Данные: змейкой снизу справа, столбец 6 (тайминг) пропускается
    const maskFn = qrMaskFn(mask);
    let inc = -1, row = n - 1, bitIndex = 7, byteIndex = 0;
    for (let col = n - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (;;) {
            for (let c = 0; c < 2; c++) {
                if (m[row][col - c] !== null) continue;
                let dark = byteIndex < codewords.length && ((codewords[byteIndex] >>> bitIndex) & 1) === 1;
                if (maskFn(row, col - c)) dark = !dark;
                m[row][col - c] = dark;
                if (--bitIndex === -1) { byteIndex++; bitIndex = 7; }
            }
            row += inc;
            if (row < 0 || row >= n) { row -= inc; inc = -inc; break; }
        }
    }
    return m;
}

/**
 * @function qrPenalty
 * @description Штраф маски по ISO/IEC 18004 §7.8.3: N1 (серии ≥ 5), N2 (блоки 2×2), N3 (узор 1:1:3:1:1 с 4
 *              светлыми), N4 (отклонение доли тёмных от 50 %).
 * @param {Array<Array<boolean>>} m
 * @returns {number}
 */
function qrPenalty(m) {
    const n = m.length;
    let score = 0;
    const line = (get) => {
        let s = 0, run = 1;
        for (let i = 1; i < n; i++) {
            if (get(i) === get(i - 1)) { run++; continue; }
            if (run >= 5) s += run - 2;
            run = 1;
        }
        if (run >= 5) s += run - 2;
        const pattern = [true, false, true, true, true, false, true];
        for (let i = 0; i + 7 <= n; i++) {
            if (!pattern.every((p, k) => get(i + k) === p)) continue;
            const lightBefore = i >= 4 && [1, 2, 3, 4].every((k) => !get(i - k));
            const lightAfter = i + 11 <= n && [7, 8, 9, 10].every((k) => !get(i + k));
            if (lightBefore || lightAfter) s += 40;
        }
        return s;
    };
    for (let r = 0; r < n; r++) score += line((i) => m[r][i]);
    for (let c = 0; c < n; c++) score += line((i) => m[i][c]);
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        if (m[r][c]) dark++;
        if (r < n - 1 && c < n - 1 && m[r][c] === m[r + 1][c] && m[r][c] === m[r][c + 1] && m[r][c] === m[r + 1][c + 1]) score += 3;
    }
    score += Math.floor(Math.abs(dark * 100 / (n * n) - 50) / 5) * 10;
    return score;
}

/**
 * @function buildQrMatrix
 * @description QR-код для текста: наименьшая версия, вмещающая данные при уровне ecl, маска с наименьшим штрафом.
 * @param {string} text
 * @param {Object} [opts]
 * @param {string} [opts.ecl="M"] - уровень коррекции (L | M | Q | H)
 * @param {number} [opts.mask] - принудительная маска 0..7 (проверка против эталона)
 * @param {number} [opts.version] - принудительная версия
 * @returns {({modules: Array<Array<boolean>>, version: number, ecl: string, mask: number, size: number}|null)}
 *          null — не помещается в версию QR_MAX_VERSION
 */
function buildQrMatrix(text, opts) {
    const o = opts || {};
    const ecl = QR_EC_LEVELS[o.ecl] ? o.ecl : "M";
    const bytes = qrUtf8Bytes(text);
    let version = o.version || 0;
    if (!version) {
        for (let v = 1; v <= QR_MAX_VERSION; v++) {
            const header = 4 + (v < 10 ? 8 : 16);
            if (header + bytes.length * 8 <= qrDataCapacity(v, ecl) * 8) { version = v; break; }
        }
    }
    if (!version || version > QR_MAX_VERSION) return null;
    const codewords = qrEncodeCodewords(bytes, version, ecl);
    let best = null;
    const masks = (typeof o.mask === "number") ? [o.mask] : [0, 1, 2, 3, 4, 5, 6, 7];
    for (const mask of masks) {
        const modules = qrBuildForMask(codewords, version, ecl, mask);
        const penalty = masks.length > 1 ? qrPenalty(modules) : 0;
        if (!best || penalty < best.penalty) best = { modules, mask, penalty };
    }
    return { modules: best.modules, version, ecl, mask: best.mask, size: best.modules.length };
}

/**
 * @function qrMatrixToSvg
 * @description SVG: тёмные модули одним path (горизонтальные серии), белый фон и тихая зона 4 модуля.
 * @param {{modules: Array<Array<boolean>>}} qr
 * @param {Object} [opts]
 * @param {number} [opts.pixels=220] - сторона в пикселях
 * @param {string} [opts.label="QR"] - aria-label
 * @returns {string}
 */
function qrMatrixToSvg(qr, opts) {
    if (!qr || !qr.modules) return "";
    const o = opts || {};
    const n = qr.modules.length, quiet = 4, total = n + quiet * 2;
    let d = "";
    for (let r = 0; r < n; r++) {
        let c = 0;
        while (c < n) {
            if (!qr.modules[r][c]) { c++; continue; }
            const start = c;
            while (c < n && qr.modules[r][c]) c++;
            d += `M${start + quiet} ${r + quiet}h${c - start}v1h-${c - start}z`;
        }
    }
    const px = Number(o.pixels) || 220;
    const label = String(o.label || "QR").replace(/[<>&"']/g, "");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${px}" height="${px}" role="img" aria-label="${label}" shape-rendering="crispEdges">` +
        `<rect width="${total}" height="${total}" fill="#ffffff"/><path d="${d}" fill="#000000"/></svg>`;
}

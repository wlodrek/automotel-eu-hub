/**
 * @file tests/_qr_decode.js
 * @description v0.2.32: the INDEPENDENT QR reader of test 40 as a shared test helper (it was a top-level `let` set inside
 *              test 40 and read by test 44 of another zone — a hidden cross-test dependency). Finder / timing patterns,
 *              both format copies (BCH), version info, Reed–Solomon syndromes of every block, byte-mode payload.
 *              Loaded by tests/run.js after the strict DOM; reads only the block layout QR_RS_BLOCKS of js/modules/qr_code.js.
 */

/**
 * @function qrIndependentDecode
 * @param {Array<Array<boolean>>} m - module matrix without the quiet zone
 * @returns {{ok: boolean, ecl: string, mask: number, text: string, version: number, finderOk: boolean, timingOk: boolean,
 *            formatOk: boolean, versionOk: boolean, rsOk: boolean}}
 */
const qrIndependentDecode = (() => {
    const rawModules = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const na = Math.floor(v / 7) + 2; r -= (25 * na - 10) * na - 55; if (v >= 7) r -= 36; } return r; };
    const gfExp = [], gfLog = [];
    for (let i = 0, x = 1; i < 255; i++) { gfExp[i] = x; gfLog[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    const mul = (a, b) => (a && b ? gfExp[(gfLog[a] + gfLog[b]) % 255] : 0);
    const decode = (m) => {
        const n = m.length, v = (n - 17) / 4, bit = (r, c) => (m[r][c] ? 1 : 0);
        // Finders, timing, dark module
        const finderOk = [[0, 0], [0, n - 7], [n - 7, 0]].every(([r0, c0]) => {
            for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
                const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
                if (bit(r0 + r, c0 + c) !== (ring === 2 ? 0 : 1)) return false;
            }
            return true;
        });
        let timingOk = true;
        for (let i = 8; i < n - 8; i++) if (bit(6, i) !== (i % 2 === 0 ? 1 : 0) || bit(i, 6) !== (i % 2 === 0 ? 1 : 0)) timingOk = false;
        // Format, both copies (layout per ISO / Nayuki: x = column, y = row)
        let f1 = 0, f2 = 0;
        for (let i = 0; i <= 5; i++) f1 |= bit(i, 8) << i;
        f1 |= bit(7, 8) << 6; f1 |= bit(8, 8) << 7; f1 |= bit(8, 7) << 8;
        for (let i = 9; i < 15; i++) f1 |= bit(8, 14 - i) << i;
        for (let i = 0; i < 8; i++) f2 |= bit(8, n - 1 - i) << i;
        for (let i = 8; i < 15; i++) f2 |= bit(n - 15 + i, 8) << i;
        const fmt = f1 ^ 0x5412;
        let rem = fmt >> 10; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
        const formatOk = f1 === f2 && ((fmt >> 10) << 10 | (rem & 0x3ff)) === fmt && bit(n - 8, 8) === 1;
        const eclBits = fmt >> 13, mask = (fmt >> 10) & 7;
        const ecl = { 1: "L", 0: "M", 3: "Q", 2: "H" }[eclBits];
        let versionOk = true;
        if (v >= 7) {
            let vb = 0; for (let i = 0; i < 18; i++) vb |= bit(Math.floor(i / 3), n - 11 + (i % 3)) << i;
            let vb2 = 0; for (let i = 0; i < 18; i++) vb2 |= bit(n - 11 + (i % 3), Math.floor(i / 3)) << i;
            let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25);
            versionOk = vb === vb2 && vb === ((v << 12) | (r & 0xfff));
        }
        // Function-module map
        const fn = Array.from({ length: n }, () => new Array(n).fill(false));
        const fill = (r0, c0, h, w) => { for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + w; c++) if (r >= 0 && c >= 0 && r < n && c < n) fn[r][c] = true; };
        fill(0, 0, 9, 9); fill(0, n - 8, 9, 8); fill(n - 8, 0, 8, 9);
        for (let i = 0; i < n; i++) { fn[6][i] = true; fn[i][6] = true; }
        const ap = QR_ALIGNMENT_POSITIONS[v];
        ap.forEach((r, i) => ap.forEach((c, j) => { if (!((i === 0 && j === 0) || (i === 0 && j === ap.length - 1) || (i === ap.length - 1 && j === 0))) fill(r - 2, c - 2, 5, 5); }));
        if (v >= 7) { fill(0, n - 11, 6, 3); fill(n - 11, 0, 3, 6); }
        const maskAt = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
            (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
            (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => ((x + y) % 2 + (x * y) % 3) % 2 === 0][mask];
        const total = Math.floor(rawModules(v) / 8);
        const bytes = new Array(total).fill(0);
        let k = 0;
        for (let right = n - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) {
                const x = right - j, upward = ((right + 1) & 2) === 0, y = upward ? n - 1 - vert : vert;
                if (fn[y][x] || k >= total * 8) continue;
                const b = bit(y, x) ^ (maskAt(x, y) ? 1 : 0);
                bytes[k >> 3] |= b << (7 - (k & 7));
                k++;
            }
        }
        // De-interleave blocks, RS syndromes must all be zero
        const [ecLen, n1, d1, n2, d2] = QR_RS_BLOCKS[v][QR_EC_LEVELS[ecl].idx];
        const lens = [...Array(n1).fill(d1), ...Array(n2).fill(d2)];
        const blocks = lens.map(() => []);
        let p = 0;
        for (let i = 0; i < Math.max(d1, d2); i++) lens.forEach((len, b) => { if (i < len) blocks[b].push(bytes[p++]); });
        const ecs = lens.map(() => []);
        for (let i = 0; i < ecLen; i++) lens.forEach((_, b) => ecs[b].push(bytes[p++]));
        let rsOk = true;
        blocks.forEach((d, b) => {
            const cw = d.concat(ecs[b]);
            for (let j = 0; j < ecLen; j++) {
                let s = 0; for (const c of cw) s = mul(s, gfExp[j]) ^ c;
                if (s !== 0) rsOk = false;
            }
        });
        const data = [].concat(...blocks);
        let bp = 0; const read = (len) => { let x = 0; for (let i = 0; i < len; i++, bp++) x = (x << 1) | ((data[bp >> 3] >> (7 - (bp & 7))) & 1); return x; };
        const mode = read(4), count = read(v < 10 ? 8 : 16);
        const out = []; for (let i = 0; i < count; i++) out.push(read(8));
        const text = decodeURIComponent(escape(String.fromCharCode(...out)));
        return { ok: finderOk && timingOk && formatOk && versionOk && rsOk && mode === 4, ecl, mask, text, version: v, finderOk, timingOk, formatOk, versionOk, rsOk };
    };
    return decode;
})();

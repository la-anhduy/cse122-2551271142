function tachToken(bieuThuc) {
    const tokens = [];
    let i = 0;

    while (i < bieuThuc.length) {
        const ch = bieuThuc[i];

        if (ch === ' ') {
            i++;
            continue;
        }

        if (/[0-9.]/.test(ch)) {
            let so = '';
            let daCoCham = false;
            while (i < bieuThuc.length && /[0-9.]/.test(bieuThuc[i])) {
                if (bieuThuc[i] === '.') {
                    if (daCoCham) {
                        throw new Error('Số thập phân không hợp lệ');
                    }
                    daCoCham = true;
                }
                so += bieuThuc[i];
                i++;
            }
            if (so === '.') {
                throw new Error('Số không hợp lệ');
            }
            tokens.push(so);
            continue;
        }

        if ('+-×÷%()'.includes(ch) || ch === '−') {
            tokens.push(ch === '−' ? '-' : ch);
            i++;
            continue;
        }

        throw new Error('Ký tự không hợp lệ');
    }

    return tokens;
}

function tinhBieuThuc(tokens) {
    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        return tokens[pos++];
    }

    function parseExpression() {
        let value = parseTerm();
        while (peek() === '+' || peek() === '-') {
            const op = consume();
            const right = parseTerm();
            value = op === '+' ? value + right : value - right;
        }
        return value;
    }

    function parseTerm() {
        let value = parseFactor();
        while (peek() === '×' || peek() === '÷' || peek() === '%') {
            const op = consume();
            if (op === '%') {
                const next = peek();
                if (next === undefined || next === ')' || next === '+' || next === '-' || next === '×' || next === '÷' || next === '%') {
                    value = value / 100;
                } else {
                    const right = parseFactor();
                    if (right === 0) {
                        throw new Error('Chia cho 0');
                    }
                    value = value % right;
                }
            } else {
                const right = parseFactor();
                if (op === '÷') {
                    if (right === 0) {
                        throw new Error('Chia cho 0');
                    }
                    value = value / right;
                } else {
                    value = value * right;
                }
            }
        }
        return value;
    }

    function parseFactor() {
        const tok = peek();
        if (tok === '+' || tok === '-') {
            consume();
            const val = parseFactor();
            return tok === '-' ? -val : val;
        }

        if (tok === '(') {
            consume();
            const val = parseExpression();
            if (consume() !== ')') {
                throw new Error('Thiếu dấu ngoặc đóng');
            }
            return val;
        }

        if (tok !== undefined && /^[0-9.]+$/.test(tok)) {
            consume();
            return parseFloat(tok);
        }

        throw new Error('Biểu thức không hợp lệ');
    }

    const result = parseExpression();
    if (pos !== tokens.length) {
        throw new Error('Biểu thức dư ký tự');
    }
    if (!Number.isFinite(result)) {
        throw new Error('Kết quả không hợp lệ');
    }
    return result;
}

function dinhDangKetQua(num) {
    const rounded = Math.round(num * 1e10) / 1e10;
    return String(rounded);
}

document.addEventListener('DOMContentLoaded', () => {
    const phepTinhEl = document.getElementById('phep-tinh');
    const ketQuaEl = document.getElementById('ket-qua');
    const banPhimEl = document.getElementById('ban-phim');

    let bieuThuc = '';
    let vuaTinhXong = false;

    const toanTuHienThi = new Set(['+', '−', '×', '÷']);

    function capNhatManHinh(ketQuaText) {
        phepTinhEl.textContent = bieuThuc;
        if (ketQuaText !== undefined) {
            ketQuaEl.textContent = ketQuaText;
        }
    }

    function xoaTatCa() {
        bieuThuc = '';
        vuaTinhXong = false;
        capNhatManHinh('0');
    }

    function layKyTuCuoiKhongSpace() {
        const trimmed = bieuThuc.trimEnd();
        return trimmed.length ? trimmed[trimmed.length - 1] : '';
    }

    function themGiaTri(val) {
        if (vuaTinhXong) {
            if (!toanTuHienThi.has(val) && val !== '%') {
                bieuThuc = '';
            }
            vuaTinhXong = false;
        }

        if (toanTuHienThi.has(val)) {
            const cuoi = layKyTuCuoiKhongSpace();
            if (!cuoi && val !== '−') {
                return;
            }
            if (toanTuHienThi.has(cuoi)) {
                bieuThuc = bieuThuc.trimEnd().slice(0, -1).trimEnd() + ` ${val} `;
            } else {
                bieuThuc = `${bieuThuc.trimEnd()} ${val} `;
            }
        } else if (val === '%') {
            const cuoi = layKyTuCuoiKhongSpace();
            if (!cuoi || toanTuHienThi.has(cuoi) || cuoi === '(') {
                return;
            }
            bieuThuc = `${bieuThuc.trimEnd()}%`;
        } else if (val === '.') {
            const phanCuoi = bieuThuc.split(/[\s+\−×÷()%]/).pop() || '';
            if (phanCuoi.includes('.')) {
                return;
            }
            const cuoi = layKyTuCuoiKhongSpace();
            bieuThuc += !cuoi || toanTuHienThi.has(cuoi) || cuoi === '(' ? '0.' : '.';
        } else {
            bieuThuc += val;
        }

        capNhatManHinh();
    }

    function chenNgoac() {
        if (vuaTinhXong) {
            bieuThuc = '';
            vuaTinhXong = false;
        }

        const mo = (bieuThuc.match(/\(/g) || []).length;
        const dong = (bieuThuc.match(/\)/g) || []).length;
        const cuoi = layKyTuCuoiKhongSpace();

        if (mo > dong && cuoi && !toanTuHienThi.has(cuoi) && cuoi !== '(') {
            bieuThuc += ')';
        } else {
            if (cuoi && /[0-9)]/.test(cuoi)) {
                bieuThuc += ' × (';
            } else {
                bieuThuc += '(';
            }
        }

        capNhatManHinh();
    }

    function thucHienTinh() {
        if (!bieuThuc.trim()) {
            return;
        }
        try {
            const tokens = tachToken(bieuThuc);
            const kq = tinhBieuThuc(tokens);
            const kqText = dinhDangKetQua(kq);
            capNhatManHinh(kqText);
            bieuThuc = kqText;
            vuaTinhXong = true;
        } catch (err) {
            capNhatManHinh('Lỗi');
            vuaTinhXong = true;
        }
    }

    banPhimEl.addEventListener('click', (event) => {
        const nut = event.target.closest('button');
        if (!nut) {
            return;
        }

        const action = nut.dataset.action;
        const value = nut.dataset.value;

        if (action === 'clear') {
            xoaTatCa();
        } else if (action === 'paren') {
            chenNgoac();
        } else if (action === 'equals') {
            thucHienTinh();
        } else if (value !== undefined) {
            themGiaTri(value);
        }
    });

    document.addEventListener('keydown', (event) => {
        const k = event.key;
        if (/^[0-9.]$/.test(k)) {
            themGiaTri(k);
        } else if (k === '+') {
            themGiaTri('+');
        } else if (k === '-') {
            themGiaTri('−');
        } else if (k === '*') {
            themGiaTri('×');
        } else if (k === '/') {
            event.preventDefault();
            themGiaTri('÷');
        } else if (k === '%') {
            themGiaTri('%');
        } else if (k === '(' || k === ')') {
            if (vuaTinhXong) {
                bieuThuc = '';
                vuaTinhXong = false;
            }
            bieuThuc += k;
            capNhatManHinh();
        } else if (k === 'Enter' || k === '=') {
            event.preventDefault();
            thucHienTinh();
        } else if (k === 'Escape' || k === 'c' || k === 'C') {
            xoaTatCa();
        } else if (k === 'Backspace') {
            if (vuaTinhXong) {
                xoaTatCa();
                return;
            }
            bieuThuc = bieuThuc.trimEnd().slice(0, -1);
            capNhatManHinh();
        }
    });
});

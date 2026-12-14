function layLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        return 'Chào buổi sáng!';
    }
    if (gio < 18) {
        return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
}

function dinhDangThu(ngayObj) {
    const boDinhDang = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });
    const thu = boDinhDang.format(ngayObj);
    return thu.charAt(0).toUpperCase() + thu.slice(1);
}

function capNhatToLich(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
        return false;
    }

    const ngayObj = new Date(nam, thang - 1, ngay);
    ngayObj.setFullYear(nam);

    const hopLe =
        ngayObj.getFullYear() === nam &&
        ngayObj.getMonth() === thang - 1 &&
        ngayObj.getDate() === ngay;

    if (!hopLe) {
        return false;
    }

    document.getElementById('nam').textContent = String(nam);
    
    document.getElementById('thang').textContent = `Tháng ${thang}`;
    document.getElementById('ngay').textContent = String(ngay);
    document.getElementById('thu').textContent = dinhDangThu(ngayObj);
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const loiChaoEl = document.getElementById('loi-chao');
    const formEl = document.getElementById('form-lich');
    const inputNgay = document.getElementById('input-ngay');
    const inputThang = document.getElementById('input-thang');
    const inputNam = document.getElementById('input-nam');

    loiChaoEl.textContent = layLoiChao();

    const homNay = new Date();
    const ngayHienTai = homNay.getDate();
    const thangHienTai = homNay.getMonth() + 1;
    const namHienTai = homNay.getFullYear();

    inputNgay.value = ngayHienTai;
    inputThang.value = thangHienTai;
    inputNam.value = namHienTai;

    capNhatToLich(ngayHienTai, thangHienTai, namHienTai);

    formEl.addEventListener('submit', (event) => {
        event.preventDefault();

        const ngay = parseInt(inputNgay.value, 10);
        const thang = parseInt(inputThang.value, 10);
        const nam = parseInt(inputNam.value, 10);

        loiChaoEl.textContent = layLoiChao();

        if (!capNhatToLich(ngay, thang, nam)) {
            alert('Ngày, tháng, năm không hợp lệ. Vui lòng kiểm tra lại!');
        }
    });
});

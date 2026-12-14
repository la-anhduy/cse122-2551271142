function capNhatTrangThai(inputEl, tbEl, loi) {
    inputEl.classList.remove('loi', 'ok');
    tbEl.classList.remove('loi', 'ok');

    if (loi) {
        inputEl.classList.add('loi');
        tbEl.classList.add('loi');
        tbEl.textContent = `✗ ${loi}`;
        return false;
    }

    inputEl.classList.add('ok');
    tbEl.classList.add('ok');
    tbEl.textContent = '✓ Hợp lệ';
    return true;
}

function kiemTraHoTen(inputEl, tbEl) {
    const giaTri = inputEl.value.trim();
    if (!giaTri) {
        return capNhatTrangThai(inputEl, tbEl, 'Họ và tên không được để trống');
    }
    if (giaTri.length < 2) {
        return capNhatTrangThai(inputEl, tbEl, 'Họ và tên phải có tối thiểu 2 ký tự');
    }
    return capNhatTrangThai(inputEl, tbEl, '');
}

function kiemTraEmail(inputEl, tbEl) {
    const giaTri = inputEl.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!giaTri) {
        return capNhatTrangThai(inputEl, tbEl, 'Email không được để trống');
    }
    if (!giaTri.includes('@')) {
        return capNhatTrangThai(inputEl, tbEl, 'Email không hợp lệ (thiếu ký tự @)');
    }
    if (!regexEmail.test(giaTri)) {
        return capNhatTrangThai(inputEl, tbEl, 'Email không hợp lệ (thiếu tên miền)');
    }
    return capNhatTrangThai(inputEl, tbEl, '');
}

function kiemTraMatKhau(inputEl, tbEl) {
    const giaTri = inputEl.value;
    if (!giaTri) {
        return capNhatTrangThai(inputEl, tbEl, 'Mật khẩu không được để trống');
    }
    if (giaTri.length < 6) {
        return capNhatTrangThai(inputEl, tbEl, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return capNhatTrangThai(inputEl, tbEl, '');
}

function kiemTraXacNhanMK(inputXacNhan, tbXacNhan, inputMatKhau) {
    const giaTri = inputXacNhan.value;
    if (!giaTri) {
        return capNhatTrangThai(inputXacNhan, tbXacNhan, 'Vui lòng xác nhận mật khẩu');
    }
    if (giaTri !== inputMatKhau.value) {
        return capNhatTrangThai(inputXacNhan, tbXacNhan, 'Mật khẩu xác nhận không khớp');
    }
    return capNhatTrangThai(inputXacNhan, tbXacNhan, '');
}

document.addEventListener('DOMContentLoaded', () => {
    const formEl = document.getElementById('form-dang-ky');
    const hoTenEl = document.getElementById('ho-ten');
    const emailEl = document.getElementById('email');
    const matKhauEl = document.getElementById('mat-khau');
    const xacNhanEl = document.getElementById('xac-nhan-mk');

    const tbHoTen = document.getElementById('tb-ho-ten');
    const tbEmail = document.getElementById('tb-email');
    const tbMatKhau = document.getElementById('tb-mat-khau');
    const tbXacNhan = document.getElementById('tb-xac-nhan-mk');

    hoTenEl.addEventListener('input', () => kiemTraHoTen(hoTenEl, tbHoTen));
    emailEl.addEventListener('input', () => kiemTraEmail(emailEl, tbEmail));
    matKhauEl.addEventListener('input', () => {
        kiemTraMatKhau(matKhauEl, tbMatKhau);
        if (xacNhanEl.value || xacNhanEl.classList.contains('loi') || xacNhanEl.classList.contains('ok')) {
            kiemTraXacNhanMK(xacNhanEl, tbXacNhan, matKhauEl);
        }
    });
    xacNhanEl.addEventListener('input', () => kiemTraXacNhanMK(xacNhanEl, tbXacNhan, matKhauEl));

    formEl.addEventListener('submit', (event) => {
        event.preventDefault();

        const hopLe1 = kiemTraHoTen(hoTenEl, tbHoTen);
        const hopLe2 = kiemTraEmail(emailEl, tbEmail);
        const hopLe3 = kiemTraMatKhau(matKhauEl, tbMatKhau);
        const hopLe4 = kiemTraXacNhanMK(xacNhanEl, tbXacNhan, matKhauEl);

        if (hopLe1 && hopLe2 && hopLe3 && hopLe4) {
            alert('Đăng ký tài khoản thành công!');
        }
    });
});

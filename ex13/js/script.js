function layAnhSo(chuSo) {
    return `images/0${chuSo}.gif`;
}

function layLoiChao(gio) {
    if (gio < 12) {
        return 'Chào buổi sáng';
    }
    if (gio < 18) {
        return 'Chào buổi chiều';
    }
    return 'Chào buổi tối';
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    document.getElementById('gio-chuc').src = layAnhSo(Math.floor(gio / 10));
    document.getElementById('gio-don-vi').src = layAnhSo(gio % 10);

    document.getElementById('phut-chuc').src = layAnhSo(Math.floor(phut / 10));
    document.getElementById('phut-don-vi').src = layAnhSo(phut % 10);

    document.getElementById('giay-chuc').src = layAnhSo(Math.floor(giay / 10));
    document.getElementById('giay-don-vi').src = layAnhSo(giay % 10);

    const anHaiCham = giay % 2 === 1;
    document.getElementById('hai-cham-1').classList.toggle('an', anHaiCham);
    document.getElementById('hai-cham-2').classList.toggle('an', anHaiCham);

    document.getElementById('loi-chao').textContent = layLoiChao(gio);
}

document.addEventListener('DOMContentLoaded', () => {
    capNhat();
    setInterval(capNhat, 1000);
});

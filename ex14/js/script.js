const danhSachKyQuan = [
    {
        soThuTu: 1,
        ten: 'Vịnh Hạ Long',
        moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        anh: 'images/1-vinh-ha-long.jpg'
    },
    {
        soThuTu: 2,
        ten: 'Hang Sơn Đoòng',
        moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        anh: 'images/2-son-doong.jpg'
    },
    {
        soThuTu: 3,
        ten: 'Thác Bản Giốc',
        moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        anh: 'images/3-thac-ban-gioc.jpg'
    },
    {
        soThuTu: 4,
        ten: 'Fansipan',
        moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        anh: 'images/4-fansipan.jpg'
    },
    {
        soThuTu: 5,
        ten: 'Đồng bằng sông Cửu Long',
        moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        anh: 'images/5-mekong.jpg'
    },
    {
        soThuTu: 6,
        ten: 'Động Phong Nha',
        moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        anh: 'images/6-phong-nha.jpg'
    }
];

function ketXuatKyQuan() {
    const luoiEl = document.getElementById('luoi-ky-quan');
    if (!luoiEl) {
        return;
    }

    luoiEl.innerHTML = danhSachKyQuan
        .map(
            (item) => `
        <article class="the">
            <img src="${item.anh}" alt="${item.soThuTu}. ${item.ten}">
            <div class="the-noi-dung">
                <h2>${item.soThuTu}. ${item.ten}</h2>
                <p>${item.moTa}</p>
            </div>
        </article>`
        )
        .join('');
}

document.addEventListener('DOMContentLoaded', ketXuatKyQuan);

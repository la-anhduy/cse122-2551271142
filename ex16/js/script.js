const danhSachCongViec = [
    { ten: 'Đọc chương HTML5 cơ bản', done: true },
    { ten: 'Làm bài tập CSS Grid', done: false },
    { ten: 'Quay video OBS nộp bài', done: false }
];

function capNhatBoDem() {
    const chuaXong = danhSachCongViec.filter((viec) => !viec.done).length;
    document.getElementById('chan-trang').textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

function ketXuatDanhSach() {
    const danhSachEl = document.getElementById('danh-sach');
    danhSachEl.innerHTML = '';

    danhSachCongViec.forEach((viec, index) => {
        const li = document.createElement('li');
        if (viec.done) {
            li.classList.add('done');
        }

        const oKiem = document.createElement('span');
        oKiem.className = 'o-kiem';

        const tenViec = document.createElement('span');
        tenViec.className = 'ten-viec';
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';

        li.addEventListener('click', () => {
            danhSachCongViec[index].done = !danhSachCongViec[index].done;
            ketXuatDanhSach();
        });

        nutXoa.addEventListener('click', (event) => {
            event.stopPropagation();
            danhSachCongViec.splice(index, 1);
            ketXuatDanhSach();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSachEl.appendChild(li);
    });

    capNhatBoDem();
}

document.addEventListener('DOMContentLoaded', () => {
    const formEl = document.getElementById('form-viec');
    const nhapViecEl = document.getElementById('nhap-viec');

    ketXuatDanhSach();

    formEl.addEventListener('submit', (event) => {
        event.preventDefault();
        const noiDung = nhapViecEl.value.trim();
        if (!noiDung) {
            return;
        }

        danhSachCongViec.push({ ten: noiDung, done: false });
        nhapViecEl.value = '';
        ketXuatDanhSach();
    });
});

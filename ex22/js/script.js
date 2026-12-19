const nutCheDo = document.getElementById("nut-che-do");
const trangThai = document.getElementById("trang-thai");

nutCheDo.addEventListener("click", function () {
    const dangToi = document.body.classList.toggle("toi");
    nutCheDo.setAttribute("aria-checked", dangToi ? "true" : "false");
    trangThai.textContent = dangToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (mặc định).";
});

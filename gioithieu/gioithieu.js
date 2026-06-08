// ===== KIỂM TRA ĐĂNG NHẬP =====
function kiemTraDangNhap() {
    const tk = localStorage.getItem("dangNhapHienTai");
    if (tk) {
        const user = JSON.parse(tk);
        document.getElementById("nutdndk").style.display = "none";
        const icon = document.getElementById("icon-taikhoan");
        icon.style.display = "flex";
        document.getElementById("ten-hienthi").textContent = user.tenNguoiDung;
        document.getElementById("avatar-chu").textContent = user.tenNguoiDung.charAt(0).toUpperCase();
    }
}

// ===== ANIMATION CUỘN TRANG =====
function khoiDongAnHien() {
    const cacPhanTu = document.querySelectorAll(
        ".the-so-lieu, .the-giatri, .the-doingu, .noi-dung-section, .tieu-de-section"
    );
    cacPhanTu.forEach(el => el.classList.add("an-hien"));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add("hien");
                }, i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    cacPhanTu.forEach(el => observer.observe(el));
}

// ===== KHỞI ĐỘNG =====
kiemTraDangNhap();
khoiDongAnHien();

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

// ===== GỬI PHẢN ÁNH =====
function guiPhanAnh() {
    const ten = document.getElementById("ten-kh").value.trim();
    const email = document.getElementById("email-kh").value.trim();
    const yKien = document.getElementById("y-kien").value.trim();

    if (!ten) {
        thongBao("Vui lòng nhập họ và tên!", "canh-bao");
        document.getElementById("ten-kh").focus();
        return;
    }

    // Kiểm tra email đúng định dạng
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        thongBao("Vui lòng nhập email!", "canh-bao");
        document.getElementById("email-kh").focus();
        return;
    }
    if (!emailRegex.test(email)) {
        thongBao("Email không hợp lệ!", "loi");
        document.getElementById("email-kh").focus();
        return;
    }

    if (!yKien) {
        thongBao("Vui lòng nhập ý kiến phản ánh!", "canh-bao");
        document.getElementById("y-kien").focus();
        return;
    }

    // Lưu vào localStorage để admin đọc được
    const dsPhanAnh = JSON.parse(localStorage.getItem("dsPhanAnh") || "[]");
    dsPhanAnh.unshift({
        id: Date.now(),
        ten, email, yKien,
        thoiGian: new Date().toLocaleString("vi-VN"),
        daDoc: false
    });
    localStorage.setItem("dsPhanAnh", JSON.stringify(dsPhanAnh));

    document.getElementById("popup-camOn").classList.add("hien");
    document.getElementById("overlay").classList.add("hien");
    document.getElementById("ten-kh").value = "";
    document.getElementById("email-kh").value = "";
    document.getElementById("y-kien").value = "";
}

// ===== ĐÓNG POPUP =====
function dongPopup() {
    document.getElementById("popup-camOn").classList.remove("hien");
    document.getElementById("overlay").classList.remove("hien");
}
function khoiDongAnHien() {
    const cacPhanTu = document.querySelectorAll(
        ".khoi-thongtin, .khoi-form, .hang-tt"
    );
    cacPhanTu.forEach(el => el.classList.add("an-hien"));
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add("hien"), i * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cacPhanTu.forEach(el => observer.observe(el));
}

// ===== KHỞI ĐỘNG =====
khoiDongAnHien();
kiemTraDangNhap();

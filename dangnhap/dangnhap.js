function dangNhap() {
    const tenDangNhap = document.getElementById("tendangnhap").value.trim();
    const matKhau = document.getElementById("matkhau").value.trim();

    if (!tenDangNhap || !matKhau) {
        thongBao("Vui lòng nhập đầy đủ thông tin!", "cảnh báo");
        return;
    }

    const duLieu = localStorage.getItem("taikhoan");
    if (!duLieu) {
        thongBao("Chưa có tài khoản nào! Hãy đăng ký trước.", "cảnh báo");
        return;
    }

    const taikhoan = JSON.parse(duLieu);
    if (tenDangNhap === taikhoan.tenDangNhap && matKhau === taikhoan.matKhau) {
        localStorage.setItem("dangNhapHienTai", JSON.stringify(taikhoan));
        thongBao("Đăng nhập thành công! Chào " + taikhoan.tenNguoiDung, "thành công");
        window.location.href = "../trangchu.html";
    } else {
        thongBao("Sai tên đăng nhập hoặc mật khẩu!", "cảnh báo");
    }
}

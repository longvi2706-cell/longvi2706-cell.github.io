function dangKy() {
    const tenNguoiDung = document.getElementById("tennguoidung").value.trim();
    const email = document.getElementById("email").value.trim();
    const sdt = document.getElementById("sdt").value.trim();
    const tenDangNhap = document.getElementById("taikhoan").value.trim();
    const matKhau = document.getElementById("matkhaudk").value.trim();

    // Kiểm tra trống
    if (!tenNguoiDung || !email || !sdt || !tenDangNhap || !matKhau) {
        thongBao("Vui lòng điền đầy đủ thông tin!", "canh-bao");
        return;
    }

    // Kiểm tra email đúng định dạng
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        thongBao("Email không hợp lệ!", "loi");
        return;
    }

    // Kiểm tra số điện thoại chỉ được nhập số
    const sdtRegex = /^[0-9]{9,11}$/;
    if (!sdtRegex.test(sdt)) {
        thongBao("Số điện thoại chỉ được nhập số (9-11 chữ số)!", "loi");
        return;
    }

    // Kiểm tra mật khẩu tối thiểu 8 ký tự
    if (matKhau.length < 8) {
        thongBao("Mật khẩu phải có ít nhất 8 ký tự!", "loi");
        return;
    }

    const taikhoan = { tenNguoiDung, email, sdt, tenDangNhap, matKhau, viTien: 0, diaChi: "" };
    localStorage.setItem("taikhoan", JSON.stringify(taikhoan));

    // Thêm vào danh sách tài khoản cho admin quản lý
    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    dsTK.push({ ...taikhoan });
    localStorage.setItem("danhSachTaiKhoan", JSON.stringify(dsTK));

    thongBao("Đăng ký thành công! Vui lòng đăng nhập.", "ok");
    setTimeout(() => location.href = "../dangnhap/dangnhap.html", 1500);
}
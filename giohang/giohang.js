let gioHang = JSON.parse(localStorage.getItem("gioHang") || "[]");

function hienThiGio() {
    const danhSach = document.getElementById("danh-sach-gio");
    const tongTien = document.getElementById("tong-tien");

    if (gioHang.length === 0) {
        danhSach.innerHTML = '<div class="trong-gio">🛒 Giỏ hàng trống!<br><small>Hãy chọn món ăn bạn yêu thích</small></div>';
        tongTien.style.display = "none";
        return;
    }

    danhSach.innerHTML = gioHang.map((mon, i) => `
        <div class="the-gio">
            <div class="gio-info">
                <div class="gio-ten">${mon.ten}</div>
                <div class="gio-gia">${mon.gia}</div>
            </div>
            <div class="gio-soluong">
                <button class="nut-sl" onclick="doiSoLuong(${i}, -1)">−</button>
                <span>${mon.soLuong}</span>
                <button class="nut-sl" onclick="doiSoLuong(${i}, 1)">+</button>
            </div>
            <button class="nut-xoa" onclick="xoaMon(${i})">Xóa</button>
        </div>
    `).join("");

    // Tính tổng
    
    let tong = 0;
    gioHang.forEach(mon => {
        const soTien = parseInt(mon.gia.replace(/\D/g, ""));
        tong += soTien * mon.soLuong;
    });
    document.getElementById("so-tong").textContent = tong.toLocaleString() + "đ";
    tongTien.style.display = "block";
    // Thêm vào sau dòng tính tổng tiền
const user = JSON.parse(localStorage.getItem("dangNhapHienTai") || "null");
const uudai = user ? parseInt(localStorage.getItem("uudai_" + user.tenDangNhap) || "0") : 0;

let tongSauGiam = tong;
if (uudai > 0) {
    tongSauGiam = Math.round(tong * (1 - uudai / 100));
    document.getElementById("so-tong").innerHTML = `
        <span style="text-decoration:line-through;color:#aaa;font-size:0.9rem">${tong.toLocaleString()}đ</span>
        <span style="color:var(--mau-do)"> ${tongSauGiam.toLocaleString()}đ</span>
        <span style="background:var(--mau-do);color:white;font-size:0.75rem;padding:2px 8px;border-radius:10px;margin-left:4px">-${uudai}%</span>`;
} else {
    document.getElementById("so-tong").textContent = tong.toLocaleString() + "đ";
}
}

function doiSoLuong(i, delta) {
    gioHang[i].soLuong += delta;
    if (gioHang[i].soLuong <= 0) gioHang.splice(i, 1);
    localStorage.setItem("gioHang", JSON.stringify(gioHang));
    hienThiGio();
}

function xoaMon(i) {
    gioHang.splice(i, 1);
    localStorage.setItem("gioHang", JSON.stringify(gioHang));
    hienThiGio();
}

function thanhToan() {
    if (gioHang.length === 0) return;

    // Tính tổng tiền sau giảm giá
    let tong = 0;
    gioHang.forEach(mon => {
        const soTien = parseInt(mon.gia.replace(/\D/g, ""));
        tong += soTien * mon.soLuong;
    });

    const user = JSON.parse(localStorage.getItem("dangNhapHienTai") || "null");
    const keyUudai = user ? "uudai_" + user.tenDangNhap : null;
    const uudai = keyUudai ? parseInt(localStorage.getItem(keyUudai) || "0") : 0;
    const tongSauGiam = uudai > 0 ? Math.round(tong * (1 - uudai / 100)) : tong;

    // Kiểm tra số dư ví
    const viTien = user ? (JSON.parse(localStorage.getItem("taikhoan") || "{}").viTien || 0) : 0;

    if (viTien < tongSauGiam) {
        thongBao(`❌ Số dư ví không đủ!\n\nCần thanh toán: ${tongSauGiam.toLocaleString()}đ\nSố dư hiện tại: ${viTien.toLocaleString()}đ\n\nVui lòng nạp thêm tiền vào ví!`, "cảnh báo");
        return;
    }

    // Trừ tiền ví
    const taikhoan = JSON.parse(localStorage.getItem("taikhoan") || "{}");
    taikhoan.viTien = viTien - tongSauGiam;
    localStorage.setItem("taikhoan", JSON.stringify(taikhoan));

    // Cập nhật lại đăng nhập hiện tại
    const dangNhapHienTai = JSON.parse(localStorage.getItem("dangNhapHienTai") || "{}");
    dangNhapHienTai.viTien = taikhoan.viTien;
    localStorage.setItem("dangNhapHienTai", JSON.stringify(dangNhapHienTai));

    // Xóa giỏ hàng và ưu đãi
    localStorage.removeItem("gioHang");
    if (keyUudai && uudai > 0) localStorage.removeItem(keyUudai);
    gioHang = [];

    thongBao(`✅ Thanh toán thành công!\n💰 Đã trừ ${tongSauGiam.toLocaleString()}đ từ ví\n💳 Số dư còn lại: ${taikhoan.viTien.toLocaleString()}đ\n🛵 Đơn hàng của bạn đang được giao!`, "thành công");
    hienThiGio();
}

hienThiGio();

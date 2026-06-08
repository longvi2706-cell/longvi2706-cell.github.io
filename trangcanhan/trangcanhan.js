// ===== KIỂM TRA ĐĂNG NHẬP =====
const daDangNhap = localStorage.getItem("dangNhapHienTai");
if (!daDangNhap) {
    thongBao("Vui lòng đăng nhập!", "cảnh báo");
    location.href = "../dangnhap/dangnhap.html";
}
let user = JSON.parse(daDangNhap);

// ===== TẠO MÃ KS NẾU CHƯA CÓ =====
function taoMaKS() {
    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const caMa = dsTK.map(tk => tk.maKS);
    let ma;
    do {
        const so = Math.floor(100000 + Math.random() * 900000);
        ma = "KS" + so;
    } while (caMa.includes(ma));
    return ma;
}

function capNhatMaKS() {
    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const index = dsTK.findIndex(tk => tk.tenDangNhap === user.tenDangNhap);
    if (index === -1) {
        user.maKS = taoMaKS();
        dsTK.push({ ...user });
    } else {
        if (!dsTK[index].maKS) {
            dsTK[index].maKS = taoMaKS();
        }
        user.maKS = dsTK[index].maKS;
        // Đồng bộ dữ liệu
        user.viTien = dsTK[index].viTien || 0;
        dsTK[index] = { ...dsTK[index], ...user };
    }
    localStorage.setItem("danhSachTaiKhoan", JSON.stringify(dsTK));
    localStorage.setItem("dangNhapHienTai", JSON.stringify(user));
    localStorage.setItem("taikhoan", JSON.stringify(user));
}

// ===== HIỂN THỊ THÔNG TIN HEADER =====
function hienHeader() {
    document.getElementById("avatar-lon").textContent = user.tenNguoiDung.charAt(0).toUpperCase();
    document.getElementById("ten-hienthi").textContent = user.tenNguoiDung;
    document.getElementById("ma-ks").textContent = user.maKS || "KS------";
    document.getElementById("so-du-header").textContent = (user.viTien || 0).toLocaleString() + "đ";
    document.getElementById("vi-sodu").textContent = (user.viTien || 0).toLocaleString() + "đ";
}

// ===== ĐỔI TAB =====
function doiTab(tabId, nut) {
    document.querySelectorAll(".tab-panel").forEach(p => p.style.display = "none");
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.getElementById("tab-" + tabId).style.display = "block";
    if (nut) nut.classList.add("active");

    if (tabId === "giohang") hienGioHang();
    if (tabId === "vitien") hienViTien();
    if (tabId === "thongtin") hienThongTin();
    if (tabId === "lichsumuahang") hienLichSuMua();
    if (tabId === "giaohang") hienDangGiao();
    if (tabId === "lichsugiaohang") hienDaNhan();
}

// ===== GIỎ HÀNG =====
function hienGioHang() {
    let gioHang = JSON.parse(localStorage.getItem("gioHang") || "[]");
    const danhSach = document.getElementById("danh-sach-gio");
    const tongTien = document.getElementById("tong-tien");

    if (gioHang.length === 0) {
        danhSach.innerHTML = '<div class="trong-gio">🛒 Giỏ hàng trống!<br><small>Hãy chọn món ăn bạn yêu thích</small></div>';
        tongTien.style.display = "none";
        return;
    }

    danhSach.innerHTML = gioHang.map((mon, i) => `
        <div class="the-gio">
            <div class="gio-icon">${mon.icon || "🍽️"}</div>
            <div class="gio-info">
                <div class="gio-ten">${mon.ten}</div>
                <div class="gio-gia">${mon.gia}</div>
            </div>
            <div class="gio-soluong">
                <button class="nut-sl" onclick="doiSL(${i},-1)">−</button>
                <span>${mon.soLuong}</span>
                <button class="nut-sl" onclick="doiSL(${i},1)">+</button>
            </div>
            <button class="nut-xoa" onclick="xoaMon(${i})">Xóa</button>
        </div>`).join("");

    let tong = 0;
    gioHang.forEach(mon => { tong += parseInt(mon.gia.replace(/\D/g, "")) * mon.soLuong; });

    const uudai = parseInt(localStorage.getItem("uudai_" + user.tenDangNhap) || "0");
    const tongSauGiam = uudai > 0 ? Math.round(tong * (1 - uudai / 100)) : tong;

    if (uudai > 0) {
        document.getElementById("so-tong").innerHTML = `
            <span style="text-decoration:line-through;color:#aaa;font-size:0.85rem">${tong.toLocaleString()}đ</span>
            <span style="color:var(--mau-do)"> ${tongSauGiam.toLocaleString()}đ</span>
            <span style="background:var(--mau-do);color:white;font-size:0.75rem;padding:2px 8px;border-radius:10px;margin-left:4px">-${uudai}%</span>`;
    } else {
        document.getElementById("so-tong").textContent = tongSauGiam.toLocaleString() + "đ";
    }
    tongTien.style.display = "block";
}

function doiSL(i, delta) {
    let gio = JSON.parse(localStorage.getItem("gioHang") || "[]");
    gio[i].soLuong += delta;
    if (gio[i].soLuong <= 0) gio.splice(i, 1);
    localStorage.setItem("gioHang", JSON.stringify(gio));
    hienGioHang();
}

function xoaMon(i) {
    let gio = JSON.parse(localStorage.getItem("gioHang") || "[]");
    gio.splice(i, 1);
    localStorage.setItem("gioHang", JSON.stringify(gio));
    hienGioHang();
}

function thanhToan() {
    let gioHang = JSON.parse(localStorage.getItem("gioHang") || "[]");
    if (gioHang.length === 0) return;

    let tong = 0;
    gioHang.forEach(mon => { tong += parseInt(mon.gia.replace(/\D/g, "")) * mon.soLuong; });

    const uudai = parseInt(localStorage.getItem("uudai_" + user.tenDangNhap) || "0");
    const tongSauGiam = uudai > 0 ? Math.round(tong * (1 - uudai / 100)) : tong;

    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const tkIndex = dsTK.findIndex(tk => tk.tenDangNhap === user.tenDangNhap);
    const viTien = tkIndex !== -1 ? (dsTK[tkIndex].viTien || 0) : (user.viTien || 0);

    if (viTien < tongSauGiam) {
        thongBao(`❌ Số dư ví không đủ!\n\nCần: ${tongSauGiam.toLocaleString()}đ\nSố dư: ${viTien.toLocaleString()}đ\n\nVui lòng nạp thêm tiền vào ví!`, "lỗi");
        return;
    }

    // Trừ tiền
    const viMoi = viTien - tongSauGiam;
    user.viTien = viMoi;
    if (tkIndex !== -1) dsTK[tkIndex].viTien = viMoi;
    localStorage.setItem("danhSachTaiKhoan", JSON.stringify(dsTK));
    localStorage.setItem("dangNhapHienTai", JSON.stringify(user));
    localStorage.setItem("taikhoan", JSON.stringify(user));

    // Lưu lịch sử mua hàng
    const lichSu = JSON.parse(localStorage.getItem("lichSuMua_" + user.tenDangNhap) || "[]");
    lichSu.unshift({
        thoiGian: new Date().toLocaleString("vi-VN"),
        monAn: gioHang.map(m => ({ ten: m.ten, soLuong: m.soLuong, gia: m.gia })),
        tong: tongSauGiam,
        uudai,
        trangThai: "dangGiao"
    });
    localStorage.setItem("lichSuMua_" + user.tenDangNhap, JSON.stringify(lichSu));

    // Lưu vào lịch sử toàn hệ thống (cho admin)
    const lichSuAdmin = JSON.parse(localStorage.getItem("lichSuToanHe") || "[]");
    lichSuAdmin.unshift({
        maKS: user.maKS,
        tenNguoiDung: user.tenNguoiDung,
        thoiGian: new Date().toLocaleString("vi-VN"),
        monAn: gioHang.map(m => ({ ten: m.ten, soLuong: m.soLuong, gia: m.gia })),
        tong: tongSauGiam
    });
    localStorage.setItem("lichSuToanHe", JSON.stringify(lichSuAdmin));

    // Xóa giỏ hàng & ưu đãi
    localStorage.removeItem("gioHang");
    if (uudai > 0) localStorage.removeItem("uudai_" + user.tenDangNhap);

    thongBao(`✅ Thanh toán thành công!\n💰 Đã trừ ${tongSauGiam.toLocaleString()}đ\n💳 Còn lại: ${viMoi.toLocaleString()}đ\n🛵 Đơn hàng đang được giao!`, "thành công");
    hienHeader();
    hienGioHang();
}

// ===== VÍ TIỀN =====
function hienViTien() {
    document.getElementById("vi-sodu").textContent = (user.viTien || 0).toLocaleString() + "đ";

    // Kiểm tra có yêu cầu nạp đang chờ không
    const yeuCauNap = JSON.parse(localStorage.getItem("yeuCauNap") || "[]");
    const dangCho = yeuCauNap.find(yc => yc.maKS === user.maKS && yc.trangThai === "choDuyet");
    document.getElementById("cho-duyet").style.display = dangCho ? "block" : "none";

    // Lịch sử nạp tiền
    const lichSuNap = JSON.parse(localStorage.getItem("lichSuNap_" + user.tenDangNhap) || "[]");
    const el = document.getElementById("ds-lich-su-nap");
    if (lichSuNap.length === 0) {
        el.innerHTML = '<div class="trong-ds">Chưa có lịch sử nạp tiền</div>';
    } else {
        el.innerHTML = lichSuNap.map(ls => `
            <div class="the-lichsu-nap">
                <div>
                    <div style="font-weight:700;color:var(--mau-do)">+${ls.soTien.toLocaleString()}đ</div>
                    <div style="font-size:0.8rem;color:#aaa">${ls.thoiGian}</div>
                </div>
                <span class="trang-thai-duyet ${ls.trangThai === 'daDuyet' ? 'duoc' : ls.trangThai === 'tuChoi' ? 'tu-choi' : 'cho'}">
                    ${ls.trangThai === 'daDuyet' ? '✅ Đã duyệt' : ls.trangThai === 'tuChoi' ? '❌ Từ chối' : '⏳ Chờ duyệt'}
                </span>
            </div>`).join("");
    }
}

function hienQR() {
    const soTien = parseInt(document.getElementById("so-nap").value);
    if (!soTien || soTien <= 0) {
        thongBao("Vui lòng nhập số tiền hợp lệ!", "cảnh báo");
        return;
    }
    document.getElementById("qr-noidung").textContent = user.maKS;
    document.getElementById("qr-sotien-hienthi").textContent = soTien.toLocaleString() + "đ";
    document.getElementById("popup-qr").style.display = "flex";
}

function dongQR() {
    document.getElementById("popup-qr").style.display = "none";
}

function guiYeuCauNap() {
    const soTien = parseInt(document.getElementById("so-nap").value);

    // Lưu yêu cầu nạp tiền
    const yeuCauNap = JSON.parse(localStorage.getItem("yeuCauNap") || "[]");
    yeuCauNap.unshift({
        id: Date.now(),
        maKS: user.maKS,
        tenNguoiDung: user.tenNguoiDung,
        tenDangNhap: user.tenDangNhap,
        soTien,
        thoiGian: new Date().toLocaleString("vi-VN"),
        trangThai: "choDuyet"
    });
    localStorage.setItem("yeuCauNap", JSON.stringify(yeuCauNap));

    // Lưu lịch sử nạp tiền của user
    const lichSuNap = JSON.parse(localStorage.getItem("lichSuNap_" + user.tenDangNhap) || "[]");
    lichSuNap.unshift({ soTien, thoiGian: new Date().toLocaleString("vi-VN"), trangThai: "choDuyet" });
    localStorage.setItem("lichSuNap_" + user.tenDangNhap, JSON.stringify(lichSuNap));

    dongQR();
    document.getElementById("so-nap").value = "";
    thongBao("✅ Yêu cầu nạp tiền đã được gửi!\nVui lòng chờ admin phê duyệt.", "thành công");
    hienViTien();
}

// ===== THÔNG TIN CÁ NHÂN =====
function hienThongTin() {
    document.getElementById("hien-maks").value = user.maKS || "KS------";
    document.getElementById("hien-email").value = user.email || "";
    document.getElementById("hien-sdt").value = user.sdt || "";
    document.getElementById("sua-ten").value = user.tenNguoiDung || "";
    document.getElementById("sua-diachi").value = user.diaChi || "";
}

function luuThongTin() {
    const tenMoi = document.getElementById("sua-ten").value.trim();
    const matKhauMoi = document.getElementById("sua-matkhau").value.trim();
    const diaChiMoi = document.getElementById("sua-diachi").value.trim();

    // Kiểm tra mật khẩu mới nếu có nhập
    if (matKhauMoi && matKhauMoi.length < 8) {
        thongBao("Mật khẩu phải có ít nhất 8 ký tự!", "loi");
        return;
    }

    if (tenMoi) user.tenNguoiDung = tenMoi;
    if (matKhauMoi) user.matKhau = matKhauMoi;
    if (diaChiMoi) user.diaChi = diaChiMoi;

    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const idx = dsTK.findIndex(tk => tk.tenDangNhap === user.tenDangNhap);
    if (idx !== -1) dsTK[idx] = { ...dsTK[idx], ...user };
    localStorage.setItem("danhSachTaiKhoan", JSON.stringify(dsTK));
    localStorage.setItem("taikhoan", JSON.stringify(user));
    localStorage.setItem("dangNhapHienTai", JSON.stringify(user));

    thongBao("Đã lưu thông tin!", "ok");
    hienHeader();
}
// ===== LỊCH SỬ MUA HÀNG =====
function hienLichSuMua() {
    const lichSu = JSON.parse(localStorage.getItem("lichSuMua_" + user.tenDangNhap) || "[]");
    const el = document.getElementById("ds-lichsu-mua");
    if (lichSu.length === 0) {
        el.innerHTML = '<div class="trong-ds">📋 Chưa có lịch sử mua hàng</div>';
        return;
    }
    el.innerHTML = lichSu.map(ls => `
        <div class="the-lichsu">
            <div class="lichsu-header">
                <span>🕐 ${ls.thoiGian}</span>
                <span class="lichsu-tong">${ls.tong.toLocaleString()}đ ${ls.uudai > 0 ? `<small style="color:var(--mau-cam)">(-${ls.uudai}%)</small>` : ""}</span>
            </div>
            ${ls.monAn.map(m => `<div class="lichsu-mon">• ${m.ten} x${m.soLuong} – ${m.gia}</div>`).join("")}
        </div>`).join("");
}

// ===== GIAO HÀNG =====
function hienDangGiao() {
    const lichSu = JSON.parse(localStorage.getItem("lichSuMua_" + user.tenDangNhap) || "[]");
    const dangGiao = lichSu.filter(ls => ls.trangThai === "dangGiao");
    const el = document.getElementById("ds-dang-giao");
    if (dangGiao.length === 0) {
        el.innerHTML = '<div class="trong-ds">🛵 Không có đơn hàng đang giao</div>';
        return;
    }
    el.innerHTML = dangGiao.map((ls, i) => `
        <div class="the-giaohang">
            <div class="giao-header">
                <span style="font-size:0.85rem;color:#888">🕐 ${ls.thoiGian}</span>
                <span class="giao-trang-thai">🛵 Đang giao</span>
            </div>
            ${ls.monAn.map(m => `<div class="lichsu-mon">• ${m.ten} x${m.soLuong}</div>`).join("")}
            <div style="margin-top:0.5rem;font-weight:700;color:var(--mau-do)">${ls.tong.toLocaleString()}đ</div>
            <button class="nut-da-nhan" onclick="xacNhanNhanHang(${i})">✅ Đã nhận hàng</button>
        </div>`).join("");
}

function xacNhanNhanHang(viTriDangGiao) {
    const lichSu = JSON.parse(localStorage.getItem("lichSuMua_" + user.tenDangNhap) || "[]");
    const dangGiao = lichSu.filter(ls => ls.trangThai === "dangGiao");
    const donHang = dangGiao[viTriDangGiao];
    const idxGoc = lichSu.findIndex(ls => ls.thoiGian === donHang.thoiGian && ls.trangThai === "dangGiao");
    if (idxGoc !== -1) lichSu[idxGoc].trangThai = "daNhan";
    localStorage.setItem("lichSuMua_" + user.tenDangNhap, JSON.stringify(lichSu));
    thongBao("✅ Cảm ơn bạn đã xác nhận nhận hàng!", "thành công");
    hienDangGiao();
}

// ===== LỊCH SỬ GIAO HÀNG =====
function hienDaNhan() {
    const lichSu = JSON.parse(localStorage.getItem("lichSuMua_" + user.tenDangNhap) || "[]");
    const daNhan = lichSu.filter(ls => ls.trangThai === "daNhan");
    const el = document.getElementById("ds-da-nhan");
    if (daNhan.length === 0) {
        el.innerHTML = '<div class="trong-ds">✅ Chưa có đơn hàng nào được nhận</div>';
        return;
    }
    el.innerHTML = daNhan.map(ls => `
        <div class="the-lichsu" style="border-left:4px solid #27AE60">
            <div class="lichsu-header">
                <span>🕐 ${ls.thoiGian}</span>
                <span style="color:#27AE60;font-weight:700">✅ Đã nhận</span>
            </div>
            ${ls.monAn.map(m => `<div class="lichsu-mon">• ${m.ten} x${m.soLuong}</div>`).join("")}
            <div style="margin-top:0.4rem;font-weight:700;color:var(--mau-do)">${ls.tong.toLocaleString()}đ</div>
        </div>`).join("");
}

// ===== ĐĂNG XUẤT =====
function dangXuat() {
    if (confirm("Bạn có chắc muốn đăng xuất?")) {
        localStorage.removeItem("dangNhapHienTai");
        location.href = "../trangchu.html";
    }
}

// ===== KHỞI ĐỘNG =====
capNhatMaKS();
hienHeader();
doiTab("giohang", document.querySelector(".tab.active"));

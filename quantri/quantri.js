// ===== MẬT KHẨU ADMIN =====
// Long có thể đổi mật khẩu này thành bất kỳ gì bạn muốn
const MAT_KHAU_ADMIN = "1";

// ===== ĐĂNG NHẬP ADMIN =====
function kiemTraAdmin() {
    const mk = document.getElementById("mk-admin").value;
    if (mk === MAT_KHAU_ADMIN) {
        document.getElementById("man-hinh-dangnhap").style.display = "none";
        document.getElementById("quantri-chinh").style.display = "block";
        khoiDongAdmin();
    } else {
        alert("❌ Mật khẩu không đúng!");
        document.getElementById("mk-admin").value = "";
        document.getElementById("mk-admin").focus();
    }
}

function thoatAdmin() {
    document.getElementById("quantri-chinh").style.display = "none";
    document.getElementById("man-hinh-dangnhap").style.display = "flex";
    document.getElementById("mk-admin").value = "";
}

// ===== ĐỔI TAB ADMIN =====
function doiTabAdmin(tabId, nut) {
    document.querySelectorAll(".admin-panel").forEach(p => p.style.display = "none");
    document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
    document.getElementById("admin-" + tabId).style.display = "block";
    nut.classList.add("active");
    if (tabId === "phananh") hienPhanAnh();
    if (tabId === "pheduyet") hienYeuCauNap();
    if (tabId === "taikhoan") hienDSTaiKhoan();
    if (tabId === "giaodich") hienLichSuGiaoDich();
    if (tabId === "giaohang") hienLichSuGiaoHang();
}

// ===== PHÊ DUYỆT NẠP TIỀN =====
function hienYeuCauNap() {
    const yeuCauNap = JSON.parse(localStorage.getItem("yeuCauNap") || "[]");
    const choDuyet = yeuCauNap.filter(yc => yc.trangThai === "choDuyet");
    const el = document.getElementById("ds-yeucau-nap");

    if (choDuyet.length === 0) {
        el.innerHTML = '<div class="trong-ds">✅ Không có yêu cầu nạp tiền nào đang chờ phê duyệt</div>';
        return;
    }

    el.innerHTML = choDuyet.map(yc => `
        <div class="the-yeucau" id="yeucau-${yc.id}">
            <div class="yeucau-header">
                <div class="yeucau-info">
                    <div class="ma-ks-admin">${yc.maKS}</div>
                    <div class="ten-admin">${yc.tenNguoiDung} (@${yc.tenDangNhap})</div>
                </div>
                <div class="yeucau-sotien">+${yc.soTien.toLocaleString()}đ</div>
            </div>
            <div class="yeucau-thoigian">🕐 ${yc.thoiGian}</div>
            <div class="yeucau-nut">
                <button class="nut-pheduyet" onclick="pheduyet(${yc.id}, true)">✅ Phê duyệt</button>
                <button class="nut-tuchoi" onclick="pheduyet(${yc.id}, false)">❌ Từ chối</button>
            </div>
        </div>`).join("");
}

function pheduyet(id, chap) {
    const yeuCauNap = JSON.parse(localStorage.getItem("yeuCauNap") || "[]");
    const idx = yeuCauNap.findIndex(yc => yc.id === id);
    if (idx === -1) return;

    const yc = yeuCauNap[idx];
    yeuCauNap[idx].trangThai = chap ? "daDuyet" : "tuChoi";
    localStorage.setItem("yeuCauNap", JSON.stringify(yeuCauNap));

    if (chap) {
        // Cộng tiền vào tài khoản
        const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
        const tkIdx = dsTK.findIndex(tk => tk.tenDangNhap === yc.tenDangNhap);
        if (tkIdx !== -1) {
            dsTK[tkIdx].viTien = (dsTK[tkIdx].viTien || 0) + yc.soTien;
            localStorage.setItem("danhSachTaiKhoan", JSON.stringify(dsTK));
            // Cập nhật taikhoan nếu đang đăng nhập
            const taikhoan = JSON.parse(localStorage.getItem("taikhoan") || "{}");
            if (taikhoan.tenDangNhap === yc.tenDangNhap) {
                taikhoan.viTien = dsTK[tkIdx].viTien;
                localStorage.setItem("taikhoan", JSON.stringify(taikhoan));
            }
        }

        // Cập nhật lịch sử nạp tiền của user
        const lichSuNap = JSON.parse(localStorage.getItem("lichSuNap_" + yc.tenDangNhap) || "[]");
        const lichIdx = lichSuNap.findIndex(ls => ls.soTien === yc.soTien && ls.trangThai === "choDuyet");
        if (lichIdx !== -1) lichSuNap[lichIdx].trangThai = "daDuyet";
        localStorage.setItem("lichSuNap_" + yc.tenDangNhap, JSON.stringify(lichSuNap));

        alert(`✅ Đã phê duyệt!\nCộng ${yc.soTien.toLocaleString()}đ vào tài khoản ${yc.maKS}`);
    } else {
        // Cập nhật lịch sử nạp tiền → từ chối
        const lichSuNap = JSON.parse(localStorage.getItem("lichSuNap_" + yc.tenDangNhap) || "[]");
        const lichIdx = lichSuNap.findIndex(ls => ls.soTien === yc.soTien && ls.trangThai === "choDuyet");
        if (lichIdx !== -1) lichSuNap[lichIdx].trangThai = "tuChoi";
        localStorage.setItem("lichSuNap_" + yc.tenDangNhap, JSON.stringify(lichSuNap));
        alert(`❌ Đã từ chối yêu cầu nạp tiền của ${yc.maKS}`);
    }

    hienYeuCauNap();
}

// ===== QUẢN LÝ TÀI KHOẢN =====
function hienDSTaiKhoan() {
    const tuKhoa = (document.getElementById("tim-taikhoan")?.value || "").toLowerCase().trim();
    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const el = document.getElementById("ds-taikhoan");

    const ketQua = tuKhoa
        ? dsTK.filter(tk => tk.tenNguoiDung?.toLowerCase().includes(tuKhoa) || (tk.maKS || "").toLowerCase().includes(tuKhoa))
        : dsTK;

    if (ketQua.length === 0) {
        el.innerHTML = '<div class="trong-ds">👥 Chưa có tài khoản nào</div>';
        return;
    }

    el.innerHTML = ketQua.map(tk => `
        <div class="the-taikhoan-admin">
            <div class="tk-info">
                <div class="tk-ten">${tk.tenNguoiDung || "Chưa đặt tên"}</div>
                <div class="tk-ma">${tk.maKS || "Chưa có mã"} &nbsp;|&nbsp; @${tk.tenDangNhap}</div>
                <div class="tk-email">${tk.email || ""} &nbsp;|&nbsp; ${tk.sdt || ""}</div>
            </div>
            <div class="tk-sodu">${(tk.viTien || 0).toLocaleString()}đ</div>
        </div>`).join("");
}

// ===== LỊCH SỬ GIAO DỊCH =====
function hienLichSuGiaoDich() {
    const lichSu = JSON.parse(localStorage.getItem("lichSuToanHe") || "[]");
    const el = document.getElementById("ds-giaodich-admin");

    if (lichSu.length === 0) {
        el.innerHTML = '<div class="trong-ds">📋 Chưa có giao dịch nào</div>';
        return;
    }

    el.innerHTML = lichSu.map(ls => `
        <div class="the-giaodich-admin">
            <div class="gd-header">
                <div>
                    <div class="gd-user">${ls.tenNguoiDung}</div>
                    <div class="gd-ma">${ls.maKS}</div>
                    <div class="gd-thoigian">🕐 ${ls.thoiGian}</div>
                </div>
                <div class="gd-tong">${ls.tong.toLocaleString()}đ</div>
            </div>
            ${ls.monAn.map(m => `<div class="gd-mon">• ${m.ten} x${m.soLuong} – ${m.gia}</div>`).join("")}
        </div>`).join("");
}

// ===== LỊCH SỬ GIAO HÀNG =====
function hienLichSuGiaoHang() {
    const dsTK = JSON.parse(localStorage.getItem("danhSachTaiKhoan") || "[]");
    const el = document.getElementById("ds-giaohang-admin");
    let tatCaDonHang = [];

    dsTK.forEach(tk => {
        const lichSuMua = JSON.parse(localStorage.getItem("lichSuMua_" + tk.tenDangNhap) || "[]");
        lichSuMua.forEach(ls => {
            tatCaDonHang.push({ ...ls, tenNguoiDung: tk.tenNguoiDung, maKS: tk.maKS });
        });
    });

    tatCaDonHang.sort((a, b) => new Date(b.thoiGian) - new Date(a.thoiGian));

    if (tatCaDonHang.length === 0) {
        el.innerHTML = '<div class="trong-ds">🛵 Chưa có đơn hàng nào</div>';
        return;
    }

    el.innerHTML = tatCaDonHang.map(ls => `
        <div class="the-giaodich-admin" style="border-left:4px solid ${ls.trangThai === 'daNhan' ? '#27AE60' : 'var(--mau-cam)'}">
            <div class="gd-header">
                <div>
                    <div class="gd-user">${ls.tenNguoiDung}</div>
                    <div class="gd-ma">${ls.maKS || ""}</div>
                    <div class="gd-thoigian">🕐 ${ls.thoiGian}</div>
                </div>
                <div>
                    <div class="gd-tong">${ls.tong.toLocaleString()}đ</div>
                    <div style="font-size:0.8rem;text-align:right;margin-top:0.3rem;color:${ls.trangThai === 'daNhan' ? '#27AE60' : 'var(--mau-cam)'}">
                        ${ls.trangThai === 'daNhan' ? '✅ Đã nhận' : '🛵 Đang giao'}
                    </div>
                </div>
            </div>
            ${ls.monAn.map(m => `<div class="gd-mon">• ${m.ten} x${m.soLuong} – ${m.gia}</div>`).join("")}
        </div>`).join("");
}
// ===== PHẢN ÁNH KHÁCH HÀNG =====
function capNhatBadgePhanAnh() {
    const dsPhanAnh = JSON.parse(localStorage.getItem("dsPhanAnh") || "[]");
    const chuaDoc = dsPhanAnh.filter(pa => !pa.daDoc).length;
    const badge = document.getElementById("badge-phananh");
    if (badge) {
        badge.textContent = chuaDoc > 0 ? chuaDoc : "";
        badge.style.display = chuaDoc > 0 ? "inline-block" : "none";
    }
}

function hienPhanAnh() {
    const dsPhanAnh = JSON.parse(localStorage.getItem("dsPhanAnh") || "[]");
    const el = document.getElementById("ds-phananh");

    if (dsPhanAnh.length === 0) {
        el.innerHTML = '<div class="trong-ds">💬 Chưa có phản ánh nào từ khách hàng</div>';
        return;
    }

    // Đánh dấu tất cả đã đọc
    dsPhanAnh.forEach(pa => pa.daDoc = true);
    localStorage.setItem("dsPhanAnh", JSON.stringify(dsPhanAnh));
    capNhatBadgePhanAnh();

    el.innerHTML = dsPhanAnh.map(pa => `
        <div class="the-phananh">
            <div class="phananh-header">
                <div>
                    <div class="phananh-ten">${pa.ten}</div>
                    <div class="phananh-email">${pa.email}</div>
                </div>
                <div class="phananh-thoigian">🕐 ${pa.thoiGian}</div>
            </div>
            <div class="phananh-noidung">${pa.yKien}</div>
        </div>`).join("");
}
// ===== KHỞI ĐỘNG ADMIN =====
function khoiDongAdmin() {
    hienYeuCauNap();
    capNhatBadgePhanAnh();
}

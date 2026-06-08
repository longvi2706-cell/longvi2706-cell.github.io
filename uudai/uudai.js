// ===== 6 Ô VÒNG QUAY =====
// 3 ô may mắn lần sau, 3 ô giảm giá 5% / 10% / 20%
const cacO = [
    { nhan: "Giảm 5%",          mau: "#E74C3C", giamGia: 5  },
    { nhan: "Chúc may\nmắn!",   mau: "#BDC3C7", giamGia: 0  },
    { nhan: "Giảm 10%",         mau: "#E67E22", giamGia: 10 },
    { nhan: "Chúc may\nmắn!",   mau: "#95A5A6", giamGia: 0  },
    { nhan: "Giảm 20%",         mau: "#C0392B", giamGia: 20 },
    { nhan: "Chúc may\nmắn!",   mau: "#7F8C8D", giamGia: 0  },
];

const SO_O = cacO.length;
const GOC_MOI_O = (2 * Math.PI) / SO_O;
const canvas = document.getElementById("vongquay");
const ctx = canvas.getContext("2d");
let gocHienTai = 0;
let dangQuay = false;

// ===== VẼ VÒNG QUAY =====
function veVongQuay(goc) {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r  = cx - 8;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    cacO.forEach((o, i) => {
        const start = goc + i * GOC_MOI_O;
        const end   = start + GOC_MOI_O;

        // Vẽ ô
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, end);
        ctx.closePath();
        ctx.fillStyle = o.mau;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Vẽ chữ
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + GOC_MOI_O / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = "bold 14px 'Coiny', sans-serif";
        const lines = o.nhan.split("\n");
        lines.forEach((line, li) => {
            ctx.fillText(line, r - 14, li * 18 - (lines.length - 1) * 9);
        });
        ctx.restore();
    });

    // Vòng tròn trung tâm
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = "#C0392B";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#C0392B";
    ctx.font = "bold 12px 'Coiny', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("BV", cx, cy + 4);
}

veVongQuay(0);

// ===== LẤY KEY THEO TÀI KHOẢN =====
function layUser() {
    const tk = localStorage.getItem("dangNhapHienTai");
    return tk ? JSON.parse(tk) : null;
}
function keyLanQuay(user) { return "lanQuay_" + user.tenDangNhap; }
function keyUudai(user)   { return "uudai_"   + user.tenDangNhap; }

function layLanQuay(user) {
    return parseInt(localStorage.getItem(keyLanQuay(user)) || "0");
}
function tangLanQuay(user) {
    localStorage.setItem(keyLanQuay(user), layLanQuay(user) + 1);
}
function layUudai(user) {
    return parseInt(localStorage.getItem(keyUudai(user)) || "0");
}
function luuUudai(user, phan) {
    // Giữ mức giảm giá cao nhất
    const cu = layUudai(user);
    if (phan > cu) localStorage.setItem(keyUudai(user), phan);
}

// ===== KIỂM TRA ĐĂNG NHẬP & CẬP NHẬT UI =====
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

function capNhatUI() {
    const user = layUser();
    const nutQuay = document.getElementById("nut-quay");
    const tbLuot  = document.getElementById("thong-bao-luot");

    if (!user) {
        tbLuot.textContent = "⚠️ Vui lòng đăng nhập để quay!";
        nutQuay.disabled = true;
        return;
    }

    const lanQuay = layLanQuay(user);
    const conLai  = 2 - lanQuay;

    if (conLai <= 0) {
        tbLuot.textContent = "❌ Bạn đã hết lượt quay (2/2)";
        nutQuay.disabled = true;
    } else {
        tbLuot.textContent = `🎯 Lượt quay còn lại: ${conLai}/2`;
        nutQuay.disabled = false;
    }

    // Hiện ưu đãi hiện tại nếu có
    const uudai = layUudai(user);
    if (uudai > 0) {
        document.getElementById("uudai-hientai").style.display = "inline-flex";
        document.getElementById("tag-giamgia-nav").textContent = `-${uudai}%`;
    }
}

// ===== QUAY =====
function batDauQuay() {
    if (dangQuay) return;

    const user = layUser();
    if (!user) {
        document.getElementById("popup-dn").classList.add("hien");
        document.getElementById("overlay").classList.add("hien");
        return;
    }
    if (layLanQuay(user) >= 2) {
        thongBao("Bạn đã hết lượt quay!", "cảnh báo");
        return;
    }

    dangQuay = true;
    document.getElementById("nut-quay").disabled = true;
    document.getElementById("hop-ket-qua").style.display = "none";

    // Chọn ngẫu nhiên ô trúng
    const oTrung = Math.floor(Math.random() * SO_O);

    // Tính góc cần quay:
    // Mũi tên chỉ xuống (= -π/2 tính từ phải)
    // Ô trúng phải nằm giữa mũi tên → góc giữa ô = oTrung * GOC_MOI_O + GOC_MOI_O/2
    // Vòng quay cộng thêm ít nhất 5 vòng để trông thật
    const gocGiuaO   = oTrung * GOC_MOI_O + GOC_MOI_O / 2;
    const gocDich     = -(Math.PI / 2) - gocGiuaO;
    const soVong      = 5 + Math.floor(Math.random() * 3);
    const tongGocQuay = soVong * 2 * Math.PI + ((gocDich % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    const THOI_GIAN = 4500; // ms
    const startAngle = gocHienTai;
    const startTime  = performance.now();

    function quay(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / THOI_GIAN, 1);
        // Ease out cubic
        const eased    = 1 - Math.pow(1 - progress, 3);
        const gocMoi   = startAngle + tongGocQuay * eased;
        veVongQuay(gocMoi);

        if (progress < 1) {
            requestAnimationFrame(quay);
        } else {
            gocHienTai = gocMoi;
            dangQuay   = false;
            ketThucQuay(oTrung, user);
        }
    }

    requestAnimationFrame(quay);
}

function ketThucQuay(oTrung, user) {
    const o = cacO[oTrung];
    tangLanQuay(user);

    if (o.giamGia > 0) luuUudai(user, o.giamGia);

    // Hiện hộp kết quả
    const hop = document.getElementById("hop-ket-qua");
    hop.style.display = "block";

    if (o.giamGia > 0) {
        hop.innerHTML = `
            <div class="ket-qua-icon">🎉</div>
            <div class="ket-qua-tieude" style="color:var(--mau-do)">Chúc mừng!</div>
            <div>Bạn nhận được ưu đãi</div>
            <div class="ket-qua-giamgia">-${o.giamGia}%</div>
            <div class="ket-qua-mo-ta">Ưu đãi đã được lưu vào tài khoản.<br>Sẽ áp dụng tự động khi thanh toán giỏ hàng!</div>`;
    } else {
        hop.innerHTML = `
            <div class="ket-qua-icon">😅</div>
            <div class="ket-qua-tieude" style="color:#888">Chúc may mắn lần sau!</div>
            <div class="ket-qua-mo-ta">Bạn chưa trúng lần này.<br>${2 - layLanQuay(user) > 0 ? "Hãy thử lại nếu còn lượt!" : "Bạn đã hết lượt quay."}</div>`;
    }

    capNhatUI();
}

// ===== POPUP ĐĂNG NHẬP =====
function dongPopupDN() {
    document.getElementById("popup-dn").classList.remove("hien");
    document.getElementById("overlay").classList.remove("hien");
}

// ===== KHỞI ĐỘNG =====
kiemTraDangNhap();
capNhatUI();

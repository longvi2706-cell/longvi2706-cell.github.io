// ===== DỮ LIỆU MÓN ĂN MẪU =====
const danhSachMonAn = [

    // ===== CƠM =====
    {
        id: 1,
        ten: "Cơm tấm",
        loai: "com",
        gia: "45.000đ",
        hinh: "../anh/menu/com/comtam.jpg",
        moTa: "Cơm tấm truyền thống thơm ngon",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 2,
        ten: "Cơm bò bae",
        loai: "com",
        gia: "59.000đ",
        hinh: "../anh/menu/com/combobae.jpg",
        moTa: "Cơm bò sốt đậm vị",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 3,
        ten: "Cơm cháy Ninh Bình",
        loai: "com",
        gia: "39.000đ",
        hinh: "../anh/menu/com/comchayninhbinh.jpg",
        moTa: "Cơm cháy giòn rụm đặc sản",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 4,
        ten: "Cơm tấm gà",
        loai: "com",
        gia: "49.000đ",
        hinh: "../anh/menu/com/comtamga.jpg",
        moTa: "Cơm tấm gà nướng thơm lừng",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 5,
        ten: "Cơm sườn trứng ốp",
        loai: "com",
        gia: "55.000đ",
        hinh: "../anh/menu/com/comtamsuontrungop.jpg",
        moTa: "Sườn nướng cùng trứng ốp la",
        nguoiBan: "Bếp Việt"
    },
    
    {
        id: 29,
        ten: "Cơm tấm thịt nướng",
        loai: "com",
        gia: "49.000đ",
        hinh: "../anh/menu/com/comtamthitnuong.jpg",
        moTa: "Cơm tấm thịt nướng thơm lừng",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 30,
        ten: "Cơm trộn cay",
        loai: "com",
        gia: "45.000đ",
        hinh: "../anh/menu/com/comtroncay.jpg",
        moTa: "Cơm trộn cay đậm vị",
        nguoiBan: "Bếp Việt"
    },
    {
        id: 31,
        ten: "Cơm trộn Hàn Quốc",
        loai: "com",
        gia: "55.000đ",
        hinh: "../anh/menu/com/comtronhanquoc.jpg",
        moTa: "Cơm trộn Hàn Quốc đậm vị",
        nguoiBan: "Bếp Việt"
    },
    // ===== MÌ =====
    {
        id: 6,
        ten: "Mì trộn thịt bằm",
        loai: "annanh",
        gia: "42.000đ",
        hinh: "../anh/menu/mi/mitronthibam.jpg",
        moTa: "Mì trộn cùng thịt bằm đậm vị",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 7,
        ten: "Mì cay đặc biệt",
        loai: "annanh",
        gia: "65.000đ",
        hinh: "../anh/menu/mi/micaydacbiet.jpg",
        moTa: "Mì cay full topping hấp dẫn",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 8,
        ten: "Mì cay thập cẩm",
        loai: "annanh",
        gia: "59.000đ",
        hinh: "../anh/menu/mi/micaythapcam.jpg",
        moTa: "Mì cay hải sản thập cẩm",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 9,
        ten: "Mì trộn xá xiu",
        loai: "annanh",
        gia: "47.000đ",
        hinh: "../anh/menu/mi/mitronxaxiu.jpg",
        moTa: "Mì trộn xá xíu thơm ngon",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 10,
        ten: "Mì trộn thập cẩm",
        loai: "annanh",
        gia: "52.000đ",
        hinh: "../anh/menu/mi/mitronthapcam.jpg",
        moTa: "Mì trộn topping đa dạng",
        nguoiBan: "Bếp Việt"
    },

    

    // ===== BÚN =====
    {
        id: 11,
        ten: "Bún bò Huế",
        loai: "bun",
        gia: "50.000đ",
        hinh: "../anh/menu/bun/bunbohue.jpg",
        moTa: "Bún bò Huế cay đậm đà",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 12,
        ten: "Bún thịt nướng",
        loai: "bun",
        gia: "45.000đ",
        hinh: "../anh/menu/bun/bunthitnuong.jpg",
        moTa: "Bún thịt nướng thơm lừng",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 13,
        ten: "Bún ốc",
        loai: "bun",
        gia: "48.000đ",
        hinh: "../anh/menu/bun/bunoc.jpg",
        moTa: "Bún ốc chua thanh hấp dẫn",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 14,
        ten: "Bún hải sản",
        loai: "bun",
        gia: "62.000đ",
        hinh: "../anh/menu/bun/bunhaisan.jpg",
        moTa: "Bún hải sản tươi ngon",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 15,
        ten: "Bún đậu mắm tôm",
        loai: "bun",
        gia: "55.000đ",
        hinh: "../anh/menu/bun/bundaumamtom.jpg",
        moTa: "Bún đậu đầy đủ topping",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 32,
        ten: "Bún chả cá",
        loai: "bun",
        gia: "50.000đ",
        hinh: "../anh/menu/bun/bunchaca.jpg",
        moTa: "Bún chả cá thơm ngon",
        nguoiBan: "Bếp Việt"
    },

    // ===== BÁNH MÌ =====
    {
        id: 16,
        ten: "Bánh mì chả cá hấp",
        loai: "annanh",
        gia: "28.000đ",
        hinh: "../anh/menu/banhmi/banhmichacahap.jpg",
        moTa: "Bánh mì chả cá hấp nóng hổi",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 17,
        ten: "Bánh mì chảo",
        loai: "annanh",
        gia: "49.000đ",
        hinh: "../anh/menu/banhmi/banhmichao.jpg",
        moTa: "Bánh mì chảo đầy đủ topping",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 18,
        ten: "Bánh mì gà xé Đà Nẵng",
        loai: "annanh",
        gia: "35.000đ",
        hinh: "../anh/menu/banhmi/banhmigaxedanang.jpg",
        moTa: "Bánh mì gà xé chuẩn vị Đà Nẵng",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 19,
        ten: "Bánh mì thịt viên",
        loai: "annanh",
        gia: "32.000đ",
        hinh: "../anh/menu/banhmi/banhmithitvien.jpg",
        moTa: "Bánh mì thịt viên sốt cà",
        nguoiBan: "Bếp Việt"
    },
      
    {   
        id: 33,
        ten: "Bánh mì cay hải phòng",
        loai: "annanh",
        gia: "30.000đ",
        hinh: "../anh/menu/banhmi/banhmicayhaiphong.jpg",
        moTa: "Bánh mì cay đặc sản Hải Phòng",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 34,
        ten: "Bánh mì full topping",
        loai: "annanh",
        gia: "50.000đ",
        hinh: "../anh/menu/banhmi/banhmifulltopping.jpg",
        moTa: "Bánh mì full topping hấp dẫn",
        nguoiBan: "Bếp Việt"
    },
    

    // ===== ĂN VẶT =====
    {
        id: 20,
        ten: "Bánh mì muối ớt",
        loai: "anvat",
        gia: "22.000đ",
        hinh: "../anh/menu/anvat/banhmimuoiot.jpg",
        moTa: "Bánh mì nướng muối ớt giòn cay",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 21,
        ten: "Bánh Pateso",
        loai: "anvat",
        gia: "18.000đ",
        hinh: "../anh/menu/anvat/pateso.jpg",
        moTa: "Bánh pateso nóng giòn thơm bơ",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 22,
        ten: "Lạp xưởng nướng đá",
        loai: "anvat",
        gia: "35.000đ",
        hinh: "../anh/menu/anvat/lapxuongnuongda.jpg",
        moTa: "Lạp xưởng nướng đá hấp dẫn",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 23,
        ten: "Nem nướng Hà Nội",
        loai: "anvat",
        gia: "40.000đ",
        hinh: "../anh/menu/anvat/nemnuonghanoi.jpg",
        moTa: "Nem nướng thơm ngon chuẩn vị",
        nguoiBan: "Bếp Việt"
    },



    // ===== NƯỚC UỐNG =====
    {
        id: 24,
        ten: "Nước mía",
        loai: "nuocuong",
        gia: "15.000đ",
        hinh: "../anh/menu/nuoc/nuocmia.jpg",
        moTa: "Nước mía tươi mát giải khát",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 25,
        ten: "Cà phê sữa đá",
        loai: "nuocuong",
        gia: "40.000đ",
        hinh: "../anh/menu/nuoc/cafesuada.jpg",
        moTa: "Cà phê Việt Nam đậm vị pha cùng sữa đặc",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 26,
        ten: "Nước cam tươi",
        loai: "nuocuong",
        gia: "40.000đ",
        hinh: "../anh/menu/nuoc/nuoccamtuoi.png",
        moTa: "Nước cam tươi mát giàu vitamin C",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 27,
        ten: "Sinh tố bơ",
        loai: "nuocuong",
        gia: "40.000đ",
        hinh: "../anh/menu/nuoc/sinhtobo.jpg",
        moTa: "Sinh tố bơ béo mịn thơm ngon",
        nguoiBan: "Bếp Việt"
    },

    {
        id: 28,
        ten: "Nước dừa tươi",
        loai: "nuocuong",
        gia: "20.000đ",
        hinh: "../anh/menu/nuoc/nuocdua.jpg",
        moTa: "Nước dừa tươi mát giải khát",
        nguoiBan: "Bếp Việt"
    },

];

// ===== KIỂM TRA ĐĂNG NHẬP =====
function kiemTraDangNhap() {
    const taikhoan = localStorage.getItem("dangNhapHienTai");
    if (taikhoan) {
        const user = JSON.parse(taikhoan);
        // Ẩn nút đăng nhập/đăng ký
        document.getElementById("nutdndk").style.display = "none";
        // Hiện icon tài khoản
        const iconTK = document.getElementById("icon-taikhoan");
        iconTK.style.display = "flex";
        document.getElementById("ten-hienthi").textContent = user.tenNguoiDung;
        document.getElementById("avatar-chu").textContent = user.tenNguoiDung.charAt(0).toUpperCase();
        // Hiện nút đăng bán
        document.getElementById("nut-dangban").style.display = "flex";
    }
}

// ===== HIỂN THỊ MÓN ĂN =====
function hienThiMonAn(danhSach) {
    const luoi = document.getElementById("luoi-sanpham");
    luoi.innerHTML = "";

    // Trộn ngẫu nhiên nếu là tất cả
    const danhSachHienThi = [...danhSach].sort(() => Math.random() - 0.5);

    danhSachHienThi.forEach(mon => {
        const the = document.createElement("div");
        the.className = "the-monan";
        the.innerHTML = `
            <div class="hinh">
    <img src="${mon.hinh}" alt="${mon.ten}">
            </div>
            <div class="thongtin">
                <div class="ten">${mon.ten}</div>
                <div class="loai">${mon.nguoiBan}</div>
                <div class="cuoi">
                    <span class="gia">${mon.gia}</span>
                    <button class="nut-them" onclick="event.stopPropagation(); themGioHang(${mon.id})">+</button>
                </div>
            </div>
        `;
        the.onclick = () => xemChiTiet(mon.id);
        luoi.appendChild(the);
    });
}

// ===== LỌC THEO DANH MỤC =====
function locMonAn(loai, nut) {
    // Đổi active button
    document.querySelectorAll(".luachon").forEach(b => b.classList.remove("active"));
    nut.classList.add("active");

    if (loai === "tatca") {
        hienThiMonAn(danhSachMonAn);
    } else {
        const daLoc = danhSachMonAn.filter(mon => mon.loai === loai);
        hienThiMonAn(daLoc);
    }
}

// ===== XEM CHI TIẾT MÓN ĂN =====
function xemChiTiet(id) {
    const daDangNhap = localStorage.getItem("dangNhapHienTai");

    if (!daDangNhap) {
        hienPopup();
        return;
    }
    // Lưu id món đang xem
    localStorage.setItem("monDangXem", id);
    // Chuyển sang trang đặt mua
    window.location.href = "../datmua/datmuamenu.html";
}

// ===== THÊM GIỎ HÀNG =====
function themGioHang(id) {
    const daDangNhap = localStorage.getItem("dangNhapHienTai");
    if (!daDangNhap) {
        hienPopup();
        return;
    }
    const mon = danhSachMonAn.find(m => m.id === id);
    let gioHang = JSON.parse(localStorage.getItem("gioHang") || "[]");
    const coSan = gioHang.find(m => m.id === id);
    if (coSan) {
        coSan.soLuong += 1;
    } else {
        gioHang.push({ ...mon, soLuong: 1 });
    }
    localStorage.setItem("gioHang", JSON.stringify(gioHang));
    thongBao(`Đã thêm "${mon.ten}" vào giỏ hàng!`, "thành công");
}

// ===== POPUP =====
function hienPopup() {
    document.getElementById("popup-dangnhap").classList.add("hien");
    document.getElementById("overlay").classList.add("hien");
}
function dongPopup() {
    document.getElementById("popup-dangnhap").classList.remove("hien");
    document.getElementById("overlay").classList.remove("hien");
}

// ===== TÌM KIẾM GỢI Ý =====
const oTimKiem = document.getElementById("otimkiem");
const goiyEl = document.getElementById("goiy-timkiem");

oTimKiem.addEventListener("input", function () {
    const tuKhoa = this.value.toLowerCase().trim();
    goiyEl.innerHTML = "";
    if (!tuKhoa) {
        goiyEl.classList.remove("hien");
        return;
    }
    const ketQua = danhSachMonAn.filter(m => m.ten.toLowerCase().includes(tuKhoa));
    if (ketQua.length === 0) {
        goiyEl.classList.remove("hien");
        return;
    }
    ketQua.forEach(mon => {
        const item = document.createElement("div");
        item.className = "goiy-item";
        item.textContent = ` ${mon.ten} - ${mon.gia}`;
        item.onclick = () => {
            oTimKiem.value = mon.ten;
            goiyEl.classList.remove("hien");
            xemChiTiet(mon.id);
        };
        goiyEl.appendChild(item);
    });
    goiyEl.classList.add("hien");
});

// Ẩn gợi ý khi click ra ngoài
document.addEventListener("click", function (e) {
    if (!oTimKiem.contains(e.target) && !goiyEl.contains(e.target)) {
        goiyEl.classList.remove("hien");
    }
});

// Thêm món từ người bán vào danh sách
function napMonNguoiBan() {
    const monNguoiBan = JSON.parse(localStorage.getItem("monNguoiBan") || "[]");
    monNguoiBan.forEach(mon => {
        if (!danhSachMonAn.find(m => m.id === mon.id)) {
            danhSachMonAn.push(mon);
        }
    });
}
function khoiDongAnHien() {
    const cacPhanTu = document.querySelectorAll(
        ".the-monan, .luachon"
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
hienThiMonAn(danhSachMonAn);
khoiDongAnHien();
napMonNguoiBan();
kiemTraDangNhap();

// ===== HÀM THÔNG BÁO TOAST =====
// Dùng thay thế toàn bộ alert() trong project
// Loại: "ok" | "loi" | "canh-bao" | "info" (mặc định)

function thongBao(noiDung, loai = "info", thoiGian = 3000) {
    let wrapper = document.getElementById("toast-wrapper");
    if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "toast-wrapper";
        wrapper.id = "toast-wrapper";
        document.body.appendChild(wrapper);
    }

    const iconMap = {
        ok: "✅",
        loi: "❌",
        "canh-bao": "⚠️",
        info: "ℹ️"
    };
    const classMap = {
        ok: "toast-ok",
        loi: "toast-loi",
        "canh-bao": "toast-canh-bao",
        info: ""
    };

    const toast = document.createElement("div");
    toast.className = `toast ${classMap[loai] || ""}`;
    toast.innerHTML = `
        <span class="toast-icon">${iconMap[loai] || "ℹ️"}</span>
        <span class="toast-text">${noiDung}</span>`;
    wrapper.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-out");
        setTimeout(() => toast.remove(), 350);
    }, thoiGian);
}
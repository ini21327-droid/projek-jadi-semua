// script.js - Core JavaScript Engine for SIM Perkebunan (SPA Model)

// ================= DATABASE SEEDS & INITIALIZATION =================

const defaultUsers = [
    { username: "admin", password: "admin123", role: "Admin", name: "Administrator", title: "System Administrator" },
    { username: "mandor", password: "mandor123", role: "Mandor", name: "Wana", title: "Mandor Lapangan" },
    { username: "gudang", password: "gudang123", role: "Staff Gudang", name: "Agus Setiawan", title: "Logistics Specialist" },
    { username: "keuangan", password: "keuangan123", role: "Bagian Keuangan", name: "Dwi Cahyono", title: "Finance Manager" },
    { username: "manajer", password: "manajer123", role: "Manajer", name: "Ahmad Suherman", title: "Estate Director" },
    { username: "karyawan", password: "karyawan123", role: "Karyawan", name: "Dio Tri Firnanda", title: "Harvester Lapangan" },
    { username: "zikri", password: "zikri123", role: "Admin", name: "M. Zikri", title: "Staf Administrasi" },
    { username: "rudi", password: "rudi123", role: "Karyawan", name: "Rudi Hermawan", title: "Driver Logistik" },
    { username: "dedi", password: "dedi123", role: "Karyawan", name: "Dedi Fauzi", title: "Pemanen Karet" },
    { username: "ani", password: "ani123", role: "Staff Gudang", name: "Ani Rahayu", title: "Staf Gudang" }
];

const initialKaryawan = [
    { kode: "EMP-00124", nama: "Dio Tri Firnanda", jabatan: "Harvester", bagian: "Lapangan", status: "AKTIF", masaKerja: "3 Tahun", gaji: 4500000 },
    { kode: "EMP-00125", nama: "M. Zikri", jabatan: "Staf Administrasi", bagian: "Admin", status: "AKTIF", masaKerja: "1.5 Tahun", gaji: 4200000 },
    { kode: "EMP-00128", nama: "Rudi Hermawan", jabatan: "Driver Logistik", bagian: "Logistik", status: "AKTIF", masaKerja: "5 Tahun", gaji: 4800000 },
    { kode: "EMP-00132", nama: "Dedi Fauzi", jabatan: "Pemanen Karet", bagian: "Lapangan", status: "CUTI", masaKerja: "2 Tahun", gaji: 4000000 },
    { kode: "EMP-00140", nama: "Ani Rahayu", jabatan: "Staf Gudang", bagian: "Logistik", status: "AKTIF", masaKerja: "8 Bulan", gaji: 3800000 }
];

const initialLahan = [
    { kode: "BLK-A01", nama: "Blok A: Utara Utama", luas: 24.5, yield: 98.2, status: "PRODUCTIVE", phase: "Fase panen aktif. Kelembaban optimal." },
    { kode: "BLK-A02", nama: "Blok A-02: Utara Barat", luas: 18.2, yield: 92.5, status: "PRODUCTIVE", phase: "Tahap pemeliharaan tanaman muda." },
    { kode: "BLK-B12", nama: "Blok B: Lembah Barat", luas: 32.0, yield: 45.1, status: "RESTING", phase: "Periode pemulihan tanah setelah panen." },
    { kode: "BLK-C04", nama: "Blok C: Lereng Selatan", luas: 12.8, yield: 0.0, status: "IN-PREPARATION", phase: "Pembersihan lahan dan irigasi baru." }
];

const initialPanen = [
    { waktu: "2026-06-24 08:30", blok: "BLK-A01", komoditas: "Kelapa Sawit", berat: 1240, status: "VERIFIED", mandor: "mandor" },
    { waktu: "2026-06-24 09:15", blok: "BLK-A02", komoditas: "Kelapa Sawit", berat: 985, status: "VERIFIED", mandor: "mandor" },
    { waktu: "2026-06-23 10:05", blok: "BLK-B12", komoditas: "Karet", berat: 420, status: "PENDING", mandor: "mandor" }
];

const initialAbsensi = [
    { tanggal: "2026-06-24", username: "karyawan", nama: "Dio Tri Firnanda", checkIn: "06:45 AM", checkOut: "04:30 PM", status: "HADIR" },
    { tanggal: "2026-06-24", username: "mandor", nama: "Wana", checkIn: "06:30 AM", checkOut: "--:--", status: "HADIR" },
    { tanggal: "2026-06-23", username: "karyawan", nama: "Dio Tri Firnanda", checkIn: "06:50 AM", checkOut: "04:35 PM", status: "HADIR" }
];

const initialGudang = [
    { kode: "BRG-001", nama: "Pupuk NPK Mutiara", kategori: "Fertilizer", stok: 2450, satuan: "Kg", status: "AMAN" },
    { kode: "BRG-002", nama: "Egrek Sawit Pro", kategori: "Tools", stok: 128, satuan: "Unit", status: "AMAN" },
    { kode: "BRG-003", nama: "Urea Petrokimia", kategori: "Fertilizer", stok: 15, satuan: "Kg", status: "KRITIS" },
    { kode: "BRG-004", nama: "Bibit Karet Unggul", kategori: "Seeds", stok: 500, satuan: "Polibag", status: "AMAN" },
    { kode: "BRG-005", nama: "Bibit Sawit Unggul", kategori: "Seeds", stok: 1500, satuan: "Polibag", status: "AMAN" }
];

const defaultRiwayatMasuk = [
    { tanggal: "2026-06-24 08:00", kode: "BRG-001", nama: "Pupuk NPK Mutiara", jumlah: 500, satuan: "Kg", pic: "Agus Setiawan" },
    { tanggal: "2026-06-24 10:30", kode: "BRG-005", nama: "Bibit Sawit Unggul", jumlah: 200, satuan: "Polibag", pic: "Agus Setiawan" },
    { tanggal: "2026-06-23 14:15", kode: "BRG-002", nama: "Egrek Sawit Pro", jumlah: 20, satuan: "Unit", pic: "Agus Setiawan" }
];

const defaultRiwayatKeluar = [
    { tanggal: "2026-06-24 09:15", kode: "BRG-001", nama: "Pupuk NPK Mutiara", jumlah: 150, satuan: "Kg", penerima: "Dio Tri Firnanda", pic: "Agus Setiawan" },
    { tanggal: "2026-06-24 11:00", kode: "BRG-002", nama: "Egrek Sawit Pro", jumlah: 5, satuan: "Unit", penerima: "Rudi Hermawan", pic: "Agus Setiawan" },
    { tanggal: "2026-06-23 16:30", kode: "BRG-004", nama: "Bibit Karet Unggul", jumlah: 50, satuan: "Polibag", penerima: "Dedi Fauzi", pic: "Agus Setiawan" }
];

const initialDistribusi = [
    { kode: "#TRX-8821", kendaraan: "TRK-A102", driver: "Sumarno", tujuan: "Pabrik CPO Sentral", volume: "12 Ton", status: "DIJALAN", komoditas: "Kelapa Sawit" },
    { kode: "#TRX-8819", kendaraan: "TRK-C042", driver: "Andi Wijaya", tujuan: "Gudang Penampung B", volume: "4.5 Ton", status: "DIKEMAS", komoditas: "Karet" },
    { kode: "#TRX-8815", kendaraan: "TRK-B211", driver: "Bambang S.", tujuan: "Port Ekspor Tanjung Mas", volume: "15.5 Ton", status: "SAMPAI", komoditas: "Kelapa Sawit" }
];

const initialKeuangan = [
    { tanggal: "2026-06-24", tipe: "Kredit", deskripsi: "Penjualan CPO Kontrak A1", nominal: 145000000, status: "VERIFIED" },
    { tanggal: "2026-06-23", tipe: "Debit", deskripsi: "Pembelian Pupuk Restock", nominal: 12500000, status: "VERIFIED" },
    { tanggal: "2026-06-22", tipe: "Kredit", deskripsi: "Penjualan Karet Mentah 5 Ton", nominal: 45000000, status: "VERIFIED" },
    { tanggal: "2026-06-21", tipe: "Debit", deskripsi: "Biaya Servis Traktor Lapangan", nominal: 5400000, status: "VERIFIED" }
];

const initialJadwal = [
    { hari: "Senin - Sabtu", shift: "Shift Pagi", jam: "07:00 - 15:00", aktivitas: "Panen & Pemeliharaan Blok A" },
    { hari: "Senin - Sabtu", shift: "Shift Sore", jam: "15:00 - 23:00", aktivitas: "Patroli Keamanan & Irigasi" }
];

const initialTugas = [
    { tanggal: "2026-06-24", nama: "Dio Tri Firnanda", tugas: "Pemanenan Sektor 1 Blok A01", target: "1.5 Ton", status: "PROSES" },
    { tanggal: "2026-06-24", nama: "Rudi Hermawan", tugas: "Pengiriman Hasil Bumi ke Pabrik", target: "2 Rit", status: "SELESAI" }
];

const initialTarget = [
    { tanggal: "2026-06-24", komoditas: "Kelapa Sawit", volume: "10.0 Ton", tercapai: "8.5 Ton", progress: 85 },
    { tanggal: "2026-06-24", komoditas: "Karet", volume: "2.0 Ton", tercapai: "2.2 Ton", progress: 100 }
];

// Helper methods to handle LocalStorage databases
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function setData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    
    // Background sync to backend for database tables
    const dbKeys = ["users", "karyawan", "lahan", "panen", "absensi", "gudang", "distribusi", "keuangan", "jadwal", "tugas", "target", "riwayat_barang_masuk", "riwayat_barang_keluar"];
    if (dbKeys.includes(key)) {
        fetch('api.php?action=set_data', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ key: key, value: value })
        })
        .then(res => res.json())
        .then(data => {
            if (data.status !== 'success') {
                console.error("Backend sync failed for key " + key + ":", data.message);
            }
        })
        .catch(err => {
            console.error("Network error while syncing key " + key + ":", err);
        });
    }
}

async function syncFromBackend() {
    try {
        const res = await fetch('api.php?action=get_all');
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (data.status === 'success' && data.data) {
            for (const table in data.data) {
                localStorage.setItem(table, JSON.stringify(data.data[table]));
            }
            console.log("Database synchronized with backend MySQL.");
        } else if (data.status === 'error') {
            console.warn("Backend error during synchronization:", data.message);
        }
    } catch(e) {
        console.error("Failed to sync from MySQL backend, using local storage cache:", e);
    }
}

// Database initializer
function initDatabase() {
    const CURRENT_VERSION = "2.3";
    if (localStorage.getItem("db_version") !== CURRENT_VERSION) {
        const keysToClear = ["users", "karyawan", "lahan", "panen", "absensi", "gudang", "distribusi", "keuangan", "jadwal", "tugas", "target", "activeUser", "riwayat_barang_masuk", "riwayat_barang_keluar"];
        keysToClear.forEach(k => localStorage.removeItem(k));
        localStorage.setItem("db_version", CURRENT_VERSION);
    }

    const dbs = {
        users: defaultUsers,
        karyawan: initialKaryawan,
        lahan: initialLahan,
        panen: initialPanen,
        absensi: initialAbsensi,
        gudang: initialGudang,
        distribusi: initialDistribusi,
        keuangan: initialKeuangan,
        jadwal: initialJadwal,
        tugas: initialTugas,
        target: initialTarget,
        riwayat_barang_masuk: defaultRiwayatMasuk,
        riwayat_barang_keluar: defaultRiwayatKeluar
    };
    for (const db in dbs) {
        if (!localStorage.getItem(db)) {
            // Save locally without firing network events during init
            localStorage.setItem(db, JSON.stringify(dbs[db]));
        }
    }
}
initDatabase();

// ================= AUTHENTICATION SERVICES =================

function login() {
    const uInput = document.getElementById("username").value.trim().toLowerCase();
    const pInput = document.getElementById("password").value.trim();

    if (!uInput || !pInput) {
        showAlertToast("warning", "Harap isi semua kolom login!");
        return;
    }

    const users = getData("users");
    const foundUser = users.find(u => (u.username || "").toLowerCase() === uInput && u.password === pInput);

    if (foundUser) {
        localStorage.setItem("activeUser", JSON.stringify(foundUser));
        // Force redirect to dashboard hash
        window.location.href = "dashboard.html#dashboard";
    } else {
        showAlertToast("danger", "Username atau password salah!");
    }
}

function logout() {
    localStorage.removeItem("activeUser");
    window.location.href = "index.html";
}

function checkAuth() {
    try {
        const user = localStorage.getItem("activeUser");
        if (!user || user === "null" || user === "undefined") {
            const loc = window.location.href;
            if (!loc.includes("index.html") && !loc.endsWith("/") && !loc.endsWith("/Zikri") && !loc.endsWith("/Zikri/")) {
                window.location.href = "index.html";
            }
            return null;
        }
        return JSON.parse(user);
    } catch (e) {
        console.error(e);
        window.location.href = "index.html";
        return null;
    }
}

function togglePasswordVisibility(inputId, iconEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = iconEl.querySelector("i");
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

function toggleForgotPasswordForm(show) {
    const loginSec = document.getElementById("login-section");
    const forgotSec = document.getElementById("forgot-password-section");
    if (show) {
        loginSec?.classList.add("hidden");
        forgotSec?.classList.remove("hidden");
    } else {
        forgotSec?.classList.add("hidden");
        loginSec?.classList.remove("hidden");
    }
}

function resetPassword() {
    const usernameInput = document.getElementById("reset-username").value.trim().toLowerCase();
    const newP = document.getElementById("reset-new-password").value.trim();
    const confP = document.getElementById("reset-confirm-password").value.trim();

    if (!usernameInput || !newP || !confP) {
        alert("Semua kolom harus diisi!");
        return;
    }
    if (newP !== confP) {
        alert("Konfirmasi kata sandi baru tidak cocok!");
        return;
    }

    const users = getData("users");
    const idx = users.findIndex(u => (u.username || "").toLowerCase() === usernameInput);
    if (idx === -1) {
        alert("Username tidak ditemukan!");
        return;
    }

    users[idx].password = newP;
    setData("users", users);
    alert("Kata sandi berhasil diperbarui! Silakan login.");
    toggleForgotPasswordForm(false);
}

// ================= ROLE-BASED ACCESS CONTROL (RBAC) & ROUTER =================

const menuItems = {
    "Admin": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Data Karyawan", icon: "fa-solid fa-user-group", hash: "#karyawan" },
        { name: "Data Lahan", icon: "fa-solid fa-map-location-dot", hash: "#lahan" },
        { name: "Absensi", icon: "fa-solid fa-calendar-check", hash: "#absensi" },
        { name: "Jadwal Kerja", icon: "fa-solid fa-clock", hash: "#jadwal" },
        { name: "Kelola Akun", icon: "fa-solid fa-users-gear", hash: "#users" },
        { name: "Laporan", icon: "fa-solid fa-file-invoice", hash: "#laporan" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ],
    "Mandor": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Pembagian Tugas", icon: "fa-solid fa-list-check", hash: "#tugas" },
        { name: "Target Harian", icon: "fa-solid fa-bullseye", hash: "#target" },
        { name: "Input Hasil Panen", icon: "fa-solid fa-tractor", hash: "#panen" },
        { name: "Riwayat Panen", icon: "fa-solid fa-clock-rotate-left", hash: "#riwayat-panen" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ],
    "Staff Gudang": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Stok Gudang", icon: "fa-solid fa-box-archive", hash: "#gudang" },
        { name: "Barang Masuk", icon: "fa-solid fa-file-import", hash: "#barang-masuk" },
        { name: "Barang Keluar", icon: "fa-solid fa-file-export", hash: "#barang-keluar" },
        { name: "Riwayat Barang Masuk", icon: "fa-solid fa-clock-rotate-left", hash: "#riwayat-barang-masuk" },
        { name: "Riwayat Barang Keluar", icon: "fa-solid fa-history", hash: "#riwayat-barang-keluar" },
        { name: "Distribusi", icon: "fa-solid fa-truck-fast", hash: "#distribusi" },
        { name: "Riwayat Distribusi", icon: "fa-solid fa-history", hash: "#riwayat-distribusi" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ],
    "Bagian Keuangan": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Pemasukan", icon: "fa-solid fa-wallet", hash: "#pemasukan" },
        { name: "Pengeluaran", icon: "fa-solid fa-receipt", hash: "#pengeluaran" },
        { name: "Penggajian", icon: "fa-solid fa-money-bill-wave", hash: "#penggajian" },
        { name: "Laporan Keuangan", icon: "fa-solid fa-file-shield", hash: "#laporan-keuangan" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ],
    "Manajer": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Laporan Produksi", icon: "fa-solid fa-file-contract", hash: "#laporan-produksi" },
        { name: "Laporan Keuangan", icon: "fa-solid fa-file-invoice-dollar", hash: "#laporan-keuangan" },
        { name: "Grafik Produksi", icon: "fa-solid fa-chart-line", hash: "#grafik-produksi" },
        { name: "Grafik Pendapatan", icon: "fa-solid fa-chart-bar", hash: "#grafik-pendapatan" },
        { name: "Cetak Laporan", icon: "fa-solid fa-print", hash: "#cetak-laporan" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ],
    "Karyawan": [
        { name: "Dashboard", icon: "fa-solid fa-border-all", hash: "#dashboard" },
        { name: "Absensi", icon: "fa-solid fa-calendar-check", hash: "#absensi" },
        { name: "Jadwal Kerja", icon: "fa-solid fa-calendar-days", hash: "#jadwal" },
        { name: "Riwayat Kehadiran", icon: "fa-solid fa-history", hash: "#riwayat-kehadiran" },
        { name: "Slip Gaji", icon: "fa-solid fa-file-invoice-dollar", hash: "#slip-gaji" },
        { name: "Profil Saya", icon: "fa-solid fa-user", hash: "#profil" },
        { name: "Pengaturan", icon: "fa-solid fa-gear", hash: "#settings" }
    ]
};

function displayUserInfo() {
    const user = checkAuth();
    if (!user) return;
    document.querySelectorAll(".profile-user-name").forEach(el => el.innerText = user.name);
    document.querySelectorAll(".profile-user-title").forEach(el => el.innerText = user.title || user.role);

    // Update dynamic profile pictures
    const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=113222&color=fff`;
    const avatarUrl = user.avatar || defaultAvatar;
    document.querySelectorAll(".profile-user-avatar").forEach(el => {
        el.src = avatarUrl;
        el.onerror = function () {
            this.src = defaultAvatar;
        };
    });
}

function renderSidebarLinks() {
    const user = checkAuth();
    if (!user) return;
    const nav = document.getElementById("sidebar-nav");
    if (!nav) return;

    const list = menuItems[user.role] || [];
    nav.innerHTML = "";
    list.forEach(item => {
        nav.innerHTML += `
            <a href="${item.hash}" class="sidebar-item flex items-center px-4 py-3 text-sm font-semibold text-[#94b5a2] hover:bg-[#1a3f2d] hover:text-white rounded-xl transition-all duration-200 gap-3">
                <i class="${item.icon} w-5 text-base text-emerald-300"></i>
                <span class="sidebar-text transition-all duration-300">${item.name}</span>
            </a>
        `;
    });
}

function routeChange() {
    const user = checkAuth();
    if (!user) return;

    let hash = window.location.hash || "#dashboard";
    const allowed = menuItems[user.role] || [];
    const hasPermission = allowed.some(item => item.hash === hash);

    if (!hasPermission) {
        showAlertToast("danger", "Akses ditolak: Peran Anda tidak diizinkan mengakses menu ini!");
        window.location.hash = "#dashboard";
        return;
    }

    // Set active class in sidebar
    document.querySelectorAll("#sidebar-nav a").forEach(link => {
        const itemHash = link.getAttribute("href");
        if (itemHash === hash) {
            link.classList.add("menu-active");
            link.classList.remove("text-[#94b5a2]", "hover:bg-[#1a3f2d]");
        } else {
            link.classList.remove("menu-active");
            link.classList.add("text-[#94b5a2]", "hover:bg-[#1a3f2d]");
        }
    });

    // Update Page Header Title
    const activeItem = allowed.find(item => item.hash === hash);
    const titleEl = document.getElementById("page-title");
    if (titleEl && activeItem) {
        titleEl.innerText = activeItem.name;
    }

    renderPageView(hash);

    // Restart page transition animation
    const mainBox = document.getElementById("main-content");
    if (mainBox) {
        mainBox.classList.remove("view-transition");
        void mainBox.offsetWidth; // Force layout recalculation
        mainBox.classList.add("view-transition");
    }

    // Auto-close sidebar on mobile after navigating
    if (window.innerWidth < 1024) {
        const sidebar = document.getElementById("sidebar");
        const overlay = document.getElementById("sidebar-overlay");
        if (sidebar && !sidebar.classList.contains("-translate-x-full")) {
            sidebar.classList.add("-translate-x-full");
        }
        if (overlay && !overlay.classList.contains("hidden")) {
            overlay.classList.add("hidden");
        }
    }
}

window.addEventListener("hashchange", routeChange);

// ================= GENERAL GLOBAL UI UTILITIES (Dark Mode, Collapse) =================

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    const icon = document.getElementById("theme-icon");
    if (icon) {
        icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
    showAlertToast("info", `Tema diubah ke Mode ${isDark ? 'Gelap' : 'Terang'}`);

    // Re-render dashboard graph to pick up styles
    if (window.location.hash === "#dashboard" || window.location.hash === "") {
        renderDashboardView(document.getElementById("main-content"), checkAuth());
    }
}

// Set correct initial dark mode icon
function initThemeIcon() {
    const icon = document.getElementById("theme-icon");
    if (icon) {
        const isDark = document.documentElement.classList.contains("dark");
        icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    if (sidebar) sidebar.classList.toggle("-translate-x-full");
    if (overlay) overlay.classList.toggle("hidden");
}

function toggleSidebarSize() {
    document.body.classList.toggle("sidebar-collapsed");
    const icon = document.getElementById("collapse-icon");
    if (icon) {
        const isCollapsed = document.body.classList.contains("sidebar-collapsed");
        icon.className = isCollapsed ? "fa-solid fa-angles-right w-5 text-sm" : "fa-solid fa-angles-left w-5 text-sm";
    }
}

function toggleSidebarOrSize() {
    if (window.innerWidth < 1024) {
        toggleSidebar();
    } else {
        toggleSidebarSize();
    }
}

// Floating Toast Alerts
function showAlertToast(type, text) {
    const container = document.getElementById("notification-container");
    if (!container) return;

    let bg = "bg-emerald-600 border-emerald-700";
    let icon = "fa-solid fa-circle-check";
    if (type === "warning") {
        bg = "bg-amber-500 border-amber-600";
        icon = "fa-solid fa-triangle-exclamation";
    } else if (type === "danger") {
        bg = "bg-rose-600 border-rose-700";
        icon = "fa-solid fa-circle-xmark";
    } else if (type === "info") {
        bg = "bg-[#c5a059] border-yellow-700";
        icon = "fa-solid fa-bell";
    }

    const toast = document.createElement("div");
    toast.className = `${bg} toast-alert text-white px-4 py-3 rounded-2xl flex items-center gap-3 border shadow-lg font-medium text-xs w-[calc(100vw-3rem)] sm:max-w-sm`;
    toast.innerHTML = `<i class="${icon} text-base"></i> <span>${text}</span>`;

    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-10px)";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Modal management
function showModal(contentHtml) {
    const frame = document.getElementById("modal-container");
    if (!frame) return;
    frame.innerHTML = contentHtml;
    frame.classList.replace("hidden", "flex");
}

function closeModal() {
    const frame = document.getElementById("modal-container");
    if (frame) {
        frame.classList.replace("flex", "hidden");
        frame.innerHTML = "";
    }
}

// Generic printer helper
function printReport(title) {
    const oldTitle = document.title;
    document.title = title + " - SIM Perkebunan Report";
    window.print();
    document.title = oldTitle;
}

function printReportDirectly(type) {
    const mainBox = document.getElementById("main-content");
    const user = checkAuth();
    if (!mainBox || !user) return;

    const oldScroll = window.scrollY;
    const currentHash = window.location.hash;

    if (type === 'produksi') {
        renderLaporanProduksiView(mainBox, user, true);
        setTimeout(() => {
            const oldTitle = document.title;
            document.title = "Laporan Rekapitulasi Produksi - SIM Perkebunan Report";
            window.print();
            document.title = oldTitle;
            if (currentHash === "#cetak-laporan") {
                renderCetakLaporanView(mainBox, user);
            } else {
                renderLaporanProduksiView(mainBox, user, false);
            }
            window.scrollTo(0, oldScroll);
        }, 200);
    } else if (type === 'keuangan') {
        renderLaporanKeuanganView(mainBox, user, true);
        setTimeout(() => {
            const oldTitle = document.title;
            document.title = "Laporan Keuangan Ledger - SIM Perkebunan Report";
            window.print();
            document.title = oldTitle;
            if (currentHash === "#cetak-laporan") {
                renderCetakLaporanView(mainBox, user);
            } else {
                renderLaporanKeuanganView(mainBox, user, false);
            }
            window.scrollTo(0, oldScroll);
        }, 200);
    }
}

function showSlipGajiModal(customName = "") {
    const user = checkAuth();
    if (!user) return;

    const queryName = customName || user.name;
    const targetUserRecord = getData("users").find(u => u.name === queryName) || { username: "karyawan", name: queryName };

    const listA = getData("absensi").filter(a => a.username === targetUserRecord.username);
    const presentCount = listA.filter(a => a.status === "HADIR").length;

    const kRecord = getData("karyawan").find(k => k.nama === queryName) || {
        kode: "EMP-00124",
        nama: queryName,
        jabatan: "Harvester",
        bagian: "Lapangan",
        status: "AKTIF",
        masaKerja: "3 Tahun",
        gaji: 4500000
    };

    const gajiPokok = kRecord.gaji || 0;
    const tunjanganKehadiran = presentCount * 50000;
    const tunjanganJabatan = 350000;
    const bonusKinerja = 250000;
    const bpjsKesehatan = Math.round(gajiPokok * 0.02);
    const bpjsKetenagakerjaan = Math.round(gajiPokok * 0.03);
    const pph21 = 50000;

    const totalPenerimaan = gajiPokok + tunjanganKehadiran + tunjanganJabatan + bonusKinerja;
    const totalPotongan = bpjsKesehatan + bpjsKetenagakerjaan + pph21;
    const gajiBersih = totalPenerimaan - totalPotongan;

    const listF = getData("keuangan");
    const paidThisMonth = listF.some(f => f.tipe === "Debit" && f.deskripsi.includes(`Gaji Bulanan - ${queryName}`));
    const paidStatusText = paidThisMonth ? "SUDAH DIBAYAR" : "MENUNGGU";
    const paidStatusClass = paidThisMonth ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";

    const modalHtml = `
        <div class="bg-white dark:bg-[#1e293b] rounded-2xl max-w-xl w-full p-6 relative shadow-2xl border border-slate-100 dark:border-slate-800/80 mx-auto transition-colors duration-300">
            <!-- Modal Actions (Close) -->
            <div class="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-4 no-print">
                <div>
                    <h3 class="text-lg font-bold text-gray-900 dark:text-white font-display">SLIP GAJI KARYAWAN</h3>
                    <p class="text-xs text-gray-400">PT Perkebunan Kelapa Sawit dan Getah</p>
                </div>
                <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600 dark:hover:text-slate-200">
                    <i class="fa-solid fa-xmark text-lg"></i>
                </button>
            </div>

            <!-- Print Area -->
            <div id="salary-slip-print-area">
                <div class="text-center mb-6">
                    <h2 class="text-xl font-extrabold text-[#1c4532] dark:text-[#c5a059] tracking-tight">PT PERKEBUNAN KELAPA SAWIT DAN GETAH</h2>
                    <p class="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">Sistem Informasi Manajemen Perkebunan (SIM-KU)</p>
                    <div class="w-full border-b border-dashed border-gray-200 dark:border-slate-700 my-3"></div>
                    <p class="text-xs font-bold text-gray-600 dark:text-slate-350">SLIP GAJI BULANAN (JUNI 2026)</p>
                </div>

                <!-- Slip Info -->
                <div class="grid grid-cols-2 gap-4 text-xs mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100/50 dark:border-slate-750">
                    <div>
                        <p class="text-gray-400">Kode Karyawan</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.kode}</p>
                        <p class="text-gray-400 mt-2">Nama Lengkap</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.nama}</p>
                    </div>
                    <div>
                        <p class="text-gray-400">Jabatan / Bagian</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.jabatan} / ${kRecord.bagian}</p>
                        <p class="text-gray-400 mt-2">Periode Gaji</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">Juni 2026</p>
                    </div>
                </div>

                <!-- Earnings & Deductions -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <!-- Penerimaan -->
                    <div>
                        <h4 class="text-xs font-bold text-[#1c4532] dark:text-[#c5a059] uppercase tracking-wider mb-2 border-b border-slate-100 dark:border-slate-850 pb-1">Penerimaan (+)</h4>
                        <div class="space-y-2 text-xs font-semibold">
                            <div class="flex justify-between">
                                <span class="text-gray-500">Gaji Pokok</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${gajiPokok.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Tunj. Kehadiran</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${tunjanganKehadiran.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Tunj. Jabatan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${tunjanganJabatan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Bonus Kinerja</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bonusKinerja.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between font-bold text-gray-850 dark:text-slate-100 pt-2 border-t border-dashed border-slate-200 dark:border-slate-700">
                                <span>Total Penerimaan</span>
                                <span>Rp ${totalPenerimaan.toLocaleString("id-ID")}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Potongan -->
                    <div>
                        <h4 class="text-xs font-bold text-rose-600 dark:text-rose-450 uppercase tracking-wider mb-2 border-b border-slate-100 dark:border-slate-850 pb-1">Potongan (-)</h4>
                        <div class="space-y-2 text-xs font-semibold">
                            <div class="flex justify-between">
                                <span class="text-gray-500">BPJS Kesehatan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bpjsKesehatan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">BPJS Ketenagakerjaan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bpjsKetenagakerjaan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">PPh Pasal 21</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${pph21.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between font-bold text-gray-850 dark:text-slate-100 pt-2 border-t border-dashed border-slate-200 dark:border-slate-700">
                                <span>Total Potongan</span>
                                <span>Rp ${totalPotongan.toLocaleString("id-ID")}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Net Salary -->
                <div class="p-4 rounded-xl bg-[#1c4532]/5 dark:bg-[#c5a059]/5 border border-[#1c4532]/10 dark:border-[#c5a059]/10 flex justify-between items-center mb-6">
                    <div>
                        <p class="text-[10px] font-bold text-[#1c4532] dark:text-[#c5a059] uppercase tracking-wider">Gaji Bersih (Take Home Pay)</p>
                        <p class="text-xl font-bold text-gray-800 dark:text-white mt-1">Rp ${gajiBersih.toLocaleString("id-ID")}</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[10px] font-bold ${paidStatusClass}">${paidStatusText}</span>
                </div>
            </div>

            <!-- Actions -->
            <div class="flex justify-end gap-3 no-print">
                <button onclick="closeModal()" class="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-700 dark:hover:text-slate-300">
                    Tutup
                </button>
                <button onclick="printSalarySlip()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                    <i class="fa-solid fa-print text-[#c5a059]"></i> Cetak Slip Gaji
                </button>
            </div>
        </div>
    `;
    showModal(modalHtml);
}

function printSalarySlip() {
    const printArea = document.getElementById("salary-slip-print-area");
    if (!printArea) return;
    const printContents = printArea.innerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <html>
        <head>
            <title>Slip Gaji - SIM Perkebunan</title>
            <link rel="stylesheet" href="style.css">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
                body { font-family: 'Inter', sans-serif; padding: 40px; background: white; color: black; }
                .text-[#1c4532] { color: #1c4532 !important; }
                .bg-[#1c4532]\\/5 { background-color: rgba(28, 69, 50, 0.05) !important; }
            </style>
        </head>
        <body onload="window.print(); window.close();">
            <div class="max-w-xl mx-auto border border-gray-200 p-8 rounded-2xl bg-white shadow-sm">
                ${printContents}
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// ================= DYNAMIC DATA GRID MANAGERS (Search, Filter, Paging) =================

let gridState = {
    search: "",
    filter: "Semua",
    page: 1,
    limit: 5
};

function resetGridState() {
    gridState.search = "";
    gridState.filter = "Semua";
    gridState.page = 1;
}

function paginate(list, page, limit) {
    const start = (page - 1) * limit;
    return list.slice(start, start + limit);
}

function renderPaginationControls(totalItems, targetId, callbackName) {
    const totalPages = Math.ceil(totalItems / gridState.limit) || 1;
    const ctrl = document.getElementById(targetId);
    if (!ctrl) return;

    if (gridState.page > totalPages) gridState.page = totalPages;

    let itemsHtml = `
        <button onclick="${callbackName}(${gridState.page - 1})" ${gridState.page === 1 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
            <i class="fa-solid fa-chevron-left text-[10px]"></i> Prev
        </button>
        <span class="text-xs text-gray-400 dark:text-slate-500 px-1 select-none">Halaman ${gridState.page} dari ${totalPages}</span>
        <button onclick="${callbackName}(${gridState.page + 1})" ${gridState.page === totalPages ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed">
            Next <i class="fa-solid fa-chevron-right text-[10px]"></i>
        </button>
    `;
    ctrl.innerHTML = itemsHtml;
}

// ================= EXPORTERS (CSV EXCEL & PRINT LAYOUT) =================

function exportToCSV(dbKey, filename) {
    const list = getData(dbKey);
    if (list.length === 0) {
        showAlertToast("warning", "Tidak ada data untuk diekspor!");
        return;
    }
    const headers = Object.keys(list[0]);
    
    // Set filename extension to .xls
    const exportFilename = (filename || `${dbKey}_export.csv`).replace(/\.csv$/, '.xls');

    // Helper to escape HTML characters
    const escapeHTML = (str) => {
        if (str === null || str === undefined) return '';
        return ('' + str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    };

    // Format headers from camelCase/snake_case to readable Title Case
    const formatHeader = (str) => {
        return str
            .replace(/_/g, ' ')
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, s => s.toUpperCase())
            .trim();
    };

    // Create styled HTML Excel report
    let html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
        <meta charset="utf-8">
        <!--[if gte mso 9]>
        <xml>
            <x:ExcelWorkbook>
                <x:ExcelWorksheets>
                    <x:ExcelWorksheet>
                        <x:Name>Laporan ${formatHeader(dbKey)}</x:Name>
                        <x:WorksheetOptions>
                            <x:DisplayGridlines/>
                        </x:WorksheetOptions>
                    </x:ExcelWorksheet>
                </x:ExcelWorksheets>
            </x:ExcelWorkbook>
        </xml>
        <![endif]-->
        <style>
            table {
                border-collapse: collapse;
                width: 100%;
                font-family: 'Segoe UI', Arial, sans-serif;
            }
            th {
                background-color: #113222;
                color: #ffffff;
                font-weight: bold;
                border: 1px solid #c5a059;
                padding: 10px;
                text-align: left;
                font-size: 12px;
            }
            td {
                border: 1px solid #cbd5e1;
                padding: 8px;
                text-align: left;
                font-size: 11px;
                color: #1e293b;
            }
            tr:nth-child(even) {
                background-color: #f8fafc;
            }
            .title-cell {
                font-size: 16px;
                font-weight: bold;
                color: #113222;
                text-align: center;
                height: 40px;
                vertical-align: middle;
            }
            .subtitle-cell {
                font-size: 10px;
                color: #64748b;
                text-align: center;
                height: 20px;
            }
        </style>
    </head>
    <body>
        <table>
            <tr>
                <td colspan="${headers.length}" class="title-cell">
                    LAPORAN DATA ${dbKey.toUpperCase()} - SIM PERKEBUNAN
                </td>
            </tr>
            <tr>
                <td colspan="${headers.length}" class="subtitle-cell">
                    Diekspor pada: ${new Date().toLocaleString('id-ID')} | Total Record: ${list.length}
                </td>
            </tr>
            <tr>
                <!-- Empty spacing row -->
                <td colspan="${headers.length}" style="height: 15px; border: none;"></td>
            </tr>
            <tr>
    `;

    // Add table headers
    headers.forEach(header => {
        html += `<th>${escapeHTML(formatHeader(header))}</th>`;
    });
    html += `</tr>`;

    // Add table rows
    list.forEach(row => {
        html += `<tr>`;
        headers.forEach(header => {
            let val = row[header];
            // Format numbers with commas/dots if appropriate (e.g. salary or weight)
            if (typeof val === 'number') {
                html += `<td style="text-align: right;">${val}</td>`;
            } else {
                html += `<td>${escapeHTML(val)}</td>`;
            }
        });
        html += `</tr>`;
    });

    html += `
        </table>
    </body>
    </html>
    `;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = exportFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showAlertToast("success", `Data ${dbKey} berhasil diekspor ke format Laporan Excel!`);
}

// ================= GLOBAL VARIABLE TO RETAIN CHART REFERENCES =================
let activeCharts = {};

// ================= VIEW VIEWS ROUTER IMPL =================

function renderPageView(hash) {
    const mainBox = document.getElementById("main-content");
    if (!mainBox) return;

    // Destory old charts to free memory
    for (const key in activeCharts) {
        if (activeCharts[key]) {
            activeCharts[key].destroy();
        }
    }
    activeCharts = {};

    const user = checkAuth();
    if (!user) return;

    resetGridState();

    switch (hash) {
        case "#dashboard":
            renderDashboardView(mainBox, user);
            break;
        case "#karyawan":
            renderKaryawanView(mainBox, user);
            break;
        case "#lahan":
            renderLahanView(mainBox, user);
            break;
        case "#absensi":
            renderAbsensiView(mainBox, user);
            break;
        case "#jadwal":
            renderJadwalView(mainBox, user);
            break;
        case "#users":
            renderUsersView(mainBox, user);
            break;
        case "#laporan":
            renderLaporanView(mainBox, user);
            break;
        case "#profil":
            renderProfilView(mainBox, user);
            break;
        case "#settings":
            renderSettingsView(mainBox, user);
            break;
        case "#tugas":
            renderTugasView(mainBox, user);
            break;
        case "#target":
            renderTargetView(mainBox, user);
            break;
        case "#panen":
            renderPanenView(mainBox, user);
            break;
        case "#riwayat-panen":
            renderRiwayatPanenView(mainBox, user);
            break;
        case "#gudang":
            renderGudangView(mainBox, user);
            break;
        case "#barang-masuk":
            renderBarangMasukView(mainBox, user);
            break;
        case "#barang-keluar":
            renderBarangKeluarView(mainBox, user);
            break;
        case "#riwayat-barang-masuk":
            renderRiwayatBarangMasukView(mainBox, user);
            break;
        case "#riwayat-barang-keluar":
            renderRiwayatBarangKeluarView(mainBox, user);
            break;
        case "#distribusi":
            renderDistribusiView(mainBox, user);
            break;
        case "#riwayat-distribusi":
            renderRiwayatDistribusiView(mainBox, user);
            break;
        case "#pemasukan":
            renderPemasukanView(mainBox, user);
            break;
        case "#pengeluaran":
            renderPengeluaranView(mainBox, user);
            break;
        case "#penggajian":
            renderPenggajianView(mainBox, user);
            break;
        case "#keuangan":
        case "#laporan-keuangan":
            renderLaporanKeuanganView(mainBox, user);
            break;
        case "#laporan-produksi":
            renderLaporanProduksiView(mainBox, user);
            break;
        case "#grafik-produksi":
            renderGrafikProduksiView(mainBox, user);
            break;
        case "#grafik-pendapatan":
            renderGrafikPendapatanView(mainBox, user);
            break;
        case "#cetak-laporan":
            renderCetakLaporanView(mainBox, user);
            break;
        case "#riwayat-kehadiran":
            renderRiwayatKehadiranView(mainBox, user);
            break;
        case "#slip-gaji":
            renderSlipGajiView(mainBox, user);
            break;
        default:
            mainBox.innerHTML = `
                <div class="card-premium p-6 rounded-2xl text-center">
                    <i class="fa-solid fa-triangle-exclamation text-4xl text-amber-500 mb-3"></i>
                    <h2 class="text-lg font-bold">Halaman Tidak Ditemukan</h2>
                    <p class="text-xs text-gray-400 mt-1">Gunakan tautan menu di sidebar.</p>
                </div>
            `;
    }
}

// ================= VIEW: DASHBOARD =================

function renderDashboardView(container, user) {
    const role = user.role;

    if (role === "Admin") {
        const countK = getData("karyawan").length;
        const countL = getData("lahan").length;
        const countU = getData("users").length;
        const totalP = (getData("panen").reduce((s, p) => s + (parseFloat(p.berat) || 0), 0) / 1000).toFixed(1);

        container.innerHTML = `
            <!-- Stats -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Jumlah Karyawan</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${countK}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 dark:bg-slate-800 text-[#1c4532] dark:text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-user-group"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Jumlah Lahan</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${countL}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 dark:bg-slate-800 text-[#1c4532] dark:text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-map-location-dot"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Total Hasil Panen</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${totalP} T</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 dark:bg-slate-800 text-[#1c4532] dark:text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-tractor"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Jumlah User</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${countU}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 dark:bg-slate-800 text-[#1c4532] dark:text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-users-gear"></i></div>
                </div>
            </div>

            <!-- Dashboard Analytics Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <!-- Chart -->
                <div class="lg:col-span-2 card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Grafik Aktivitas Perkebunan</h3>
                    <div class="h-[250px] w-full"><canvas id="admin-chart"></canvas></div>
                </div>
                <!-- Mini logs -->
                <div class="card-premium p-6 rounded-2xl space-y-4">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white">Absensi Terbaru</h3>
                    <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs" id="dash-absensi-box">
                        <!-- Loaded dynamically -->
                    </div>
                </div>
            </div>
        `;
        // Load latest absensi lists
        const listA = getData("absensi");
        const boxA = document.getElementById("dash-absensi-box");
        if (boxA) {
            boxA.innerHTML = listA.length === 0 ? '<div class="py-2 text-gray-400">Tidak ada absensi.</div>' : '';
            listA.slice(0, 4).forEach(a => {
                boxA.innerHTML += `
                    <div class="py-2.5 flex justify-between items-center">
                        <div>
                            <p class="font-bold text-gray-800 dark:text-slate-200">${a.nama}</p>
                            <p class="text-[10px] text-gray-400">${a.tanggal} | CheckIn: ${a.checkIn}</p>
                        </div>
                        <span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${a.status === 'HADIR' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'}">${a.status}</span>
                    </div>
                `;
            });
        }
        // Initialize admin chart
        setTimeout(() => {
            const ctx = document.getElementById("admin-chart")?.getContext("2d");
            if (ctx) {
                const listP = getData("panen");
                const getWeeklyPanenTotal = (startDay, endDay) => {
                    return listP
                        .filter(p => {
                            if (p.status !== 'VERIFIED') return false;
                            const datePart = p.waktu.split(" ")[0];
                            const day = parseInt(datePart.split("-")[2]);
                            return day >= startDay && day <= endDay;
                        })
                        .reduce((s, p) => s + (parseFloat(p.berat) || 0), 0);
                };
                const adminData = [
                    getWeeklyPanenTotal(1, 7),
                    getWeeklyPanenTotal(8, 14),
                    getWeeklyPanenTotal(15, 21),
                    getWeeklyPanenTotal(22, 31)
                ];

                const isDark = document.documentElement.classList.contains("dark");
                
                // Create a beautiful linear gradient for the line chart fill
                const chartGradient = ctx.createLinearGradient(0, 0, 0, 220);
                chartGradient.addColorStop(0, 'rgba(28, 69, 50, 0.4)');
                chartGradient.addColorStop(1, 'rgba(28, 69, 50, 0.0)');

                activeCharts.admin = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Min 1', 'Min 2', 'Min 3', 'Min 4'],
                        datasets: [{
                            label: 'Panen (KG)',
                            data: adminData,
                            borderColor: '#1c4532',
                            backgroundColor: chartGradient,
                            fill: true,
                            borderWidth: 2,
                            tension: 0.3
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                        scales: {
                            x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                            y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                        }
                    }
                });
            }
        }, 100);
    }
    else if (role === "Mandor") {
        const countW = getData("tugas").filter(t => t.status === "PROSES").length;
        const todayStr = new Date().toISOString().substring(0, 10);
        const totalP = getData("panen")
            .filter(p => p.status === "VERIFIED" && p.waktu && (p.waktu.startsWith(todayStr) || p.waktu.startsWith("2026-06-24")))
            .reduce((s, p) => s + (parseFloat(p.berat) || 0), 0);
        const totalVolume = getData("target")
            .filter(t => t.tanggal === todayStr || t.tanggal === "2026-06-24")
            .reduce((sum, t) => sum + (parseFloat(t.volume) || 0), 0);

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Pekerja Bertugas</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${countW} Orang</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-user-group"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Target Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${totalVolume.toFixed(1)} Ton</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-bullseye"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Total Panen Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${(totalP / 1000).toFixed(2)} Ton</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-tractor"></i></div>
                </div>
            </div>

            <!-- Target Progress & Table -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Progress Target Harian</h3>
                    <div class="space-y-4" id="mandor-target-progress-box">
                        <!-- Injected -->
                    </div>
                </div>
                <div class="lg:col-span-2 card-premium p-6 rounded-2xl">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-base font-bold text-gray-800 dark:text-white">Hasil Panen Terbaru</h3>
                        <a href="#panen" class="text-xs font-semibold text-[#c5a059] hover:underline">Kelola Panen <i class="fa-solid fa-angle-right"></i></a>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs font-medium">
                            <thead>
                                <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800">
                                    <th class="px-4 py-3">Waktu</th>
                                    <th class="px-4 py-3">Blok Lahan</th>
                                    <th class="px-4 py-3">Komoditas</th>
                                    <th class="px-4 py-3 text-right">Berat (KG)</th>
                                </tr>
                            </thead>
                            <tbody id="mandor-dash-table" class="divide-y divide-slate-100 dark:divide-slate-800"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        // Load target progress list
        const listT = getData("target");
        const listP = getData("panen");
        const progBox = document.getElementById("mandor-target-progress-box");
        if (progBox) {
            progBox.innerHTML = "";
            listT.forEach(t => {
                const targetDate = t.tanggal;
                const komoditas = t.komoditas;
                const totalPanenKg = listP
                    .filter(p => p.status === 'VERIFIED' && p.komoditas === komoditas && p.waktu.startsWith(targetDate))
                    .reduce((sum, p) => sum + (parseFloat(p.berat) || 0), 0);

                const totalPanenTon = totalPanenKg / 1000;
                const targetVolumeTon = parseFloat(t.volume) || 1;
                const progressPct = Math.min(100, Math.round((totalPanenTon / targetVolumeTon) * 100)) || 0;

                progBox.innerHTML += `
                    <div>
                        <div class="flex justify-between text-xs font-bold text-gray-500 mb-1">
                            <span>${t.komoditas} <span class="text-[9px] font-mono text-gray-400">(${t.tanggal})</span></span>
                            <span>${totalPanenTon.toFixed(2)} Ton / ${t.volume} (${progressPct}%)</span>
                        </div>
                        <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                            <div class="bg-[#1c4532] dark:bg-[#c5a059] h-2 rounded-full" style="width: ${progressPct}%"></div>
                        </div>
                    </div>
                `;
            });
        }
        // Load latest harvest logs
        const tBody = document.getElementById("mandor-dash-table");
        if (tBody) {
            tBody.innerHTML = listP.length === 0 ? '<tr><td colspan="4" class="px-4 py-3 text-center text-gray-400">Belum ada data.</td></tr>' : '';
            listP.slice(0, 4).forEach(p => {
                tBody.innerHTML += `
                    <tr class="table-row-interactive border-b border-gray-100 dark:border-slate-800">
                        <td class="px-4 py-3 text-gray-500">${p.waktu}</td>
                        <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-200">${p.blok}</td>
                        <td class="px-4 py-3">${p.komoditas}</td>
                        <td class="px-4 py-3 text-right font-bold text-gray-800 dark:text-slate-200">${p.berat} Kg</td>
                    </tr>
                `;
            });
        }
    }
    else if (role === "Staff Gudang") {
        const sawitStok = getData("gudang").filter(g => g.kategori === "Seeds" && g.nama.toLowerCase().includes("sawit")).reduce((s, g) => s + g.stok, 0);
        const karetStok = getData("gudang").filter(g => g.kategori === "Seeds" && g.nama.toLowerCase().includes("karet")).reduce((s, g) => s + g.stok, 0);

        const todayStr = new Date().toISOString().substring(0, 10);
        const todayMasuk = getData("riwayat_barang_masuk").filter(r => r.tanggal.startsWith(todayStr) || r.tanggal.startsWith("2026-06-24")).reduce((s, r) => s + r.jumlah, 0);
        const todayKeluar = getData("riwayat_barang_keluar").filter(r => r.tanggal.startsWith(todayStr) || r.tanggal.startsWith("2026-06-24")).reduce((s, r) => s + r.jumlah, 0);

        const masukText = todayMasuk >= 1000 ? `${(todayMasuk / 1000).toFixed(1)} Ton` : `${todayMasuk} Pcs/Kg`;
        const keluarText = todayKeluar >= 1000 ? `${(todayKeluar / 1000).toFixed(1)} Ton` : `${todayKeluar} Pcs/Kg`;

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Stok Bibit Sawit</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${sawitStok.toLocaleString("id-ID")} Pcs</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-seedling text-emerald-600"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Stok Bibit Karet</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${karetStok.toLocaleString("id-ID")} Pcs</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-tree text-emerald-600"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Barang Masuk Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-855 dark:text-white">${masukText}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-file-import text-emerald-600"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Barang Keluar Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-855 dark:text-white">${keluarText}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-file-export text-rose-500"></i></div>
                </div>
            </div>

            <!-- Charts & Tables -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Grafik Stok Gudang</h3>
                    <div class="h-[250px] w-full"><canvas id="gudang-chart"></canvas></div>
                </div>
                <div class="lg:col-span-2 card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Tabel Distribusi Terbaru</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs">
                            <thead>
                                <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                                    <th class="px-4 py-3">Kode</th>
                                    <th class="px-4 py-3">Driver</th>
                                    <th class="px-4 py-3">Tujuan</th>
                                    <th class="px-4 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody id="gudang-dash-table" class="divide-y divide-slate-100 dark:divide-slate-800 text-sm font-semibold"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        // Load latest shipment logs
        const listD = getData("distribusi");
        const bodyD = document.getElementById("gudang-dash-table");
        if (bodyD) {
            bodyD.innerHTML = listD.length === 0 ? '<tr><td colspan="4" class="px-4 py-3 text-center text-gray-400">Tidak ada distribusi aktif.</td></tr>' : '';
            listD.slice(0, 3).forEach(d => {
                const statusColor = d.status === "SAMPAI" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : d.status === "DIJALAN" ? "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";
                bodyD.innerHTML += `
                    <tr class="table-row-interactive border-b border-gray-100 dark:border-slate-800">
                        <td class="px-4 py-3 font-bold text-slate-500">${d.kode}</td>
                        <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-200">${d.driver}</td>
                        <td class="px-4 py-3 text-gray-500">${d.tujuan}</td>
                        <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${statusColor}">${d.status}</span></td>
                    </tr>
                `;
            });
        }
        // Initialize Gudang chart
        setTimeout(() => {
            const ctx = document.getElementById("gudang-chart")?.getContext("2d");
            if (ctx) {
                const items = getData("gudang");
                const labels = items.map(i => i.nama.substring(0, 12) + "..");
                const data = items.map(i => i.stok);
                const isDark = document.documentElement.classList.contains("dark");
                activeCharts.gudang = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: labels,
                        datasets: [{
                            label: 'Jumlah Kuantitas Stok',
                            data: data,
                            backgroundColor: '#1c4532',
                            borderColor: '#c5a059',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                        scales: {
                            x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                            y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                        }
                    }
                });
            }
        }, 100);
    }
    else if (role === "Bagian Keuangan") {
        const listF = getData("keuangan");
        const totalIn = listF.filter(f => f.tipe === "Kredit").reduce((s, f) => s + f.nominal, 0);
        const totalOut = listF.filter(f => f.tipe === "Debit").reduce((s, f) => s + f.nominal, 0);
        const totalGaji = getData("karyawan").reduce((s, k) => s + (k.gaji || 0), 0);
        const netProfit = totalIn - totalOut;

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Total Pemasukan</span>
                        <div class="text-2xl font-bold mt-1 text-emerald-600">Rp ${totalIn.toLocaleString("id-ID")}</div>
                    </div>
                    <div class="w-10 h-10 bg-emerald-50 text-emerald-650 rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-wallet"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Total Pengeluaran</span>
                        <div class="text-2xl font-bold mt-1 text-rose-600">Rp ${totalOut.toLocaleString("id-ID")}</div>
                    </div>
                    <div class="w-10 h-10 bg-rose-50 text-rose-650 rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-receipt"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Total Gaji Bulanan</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">Rp ${totalGaji.toLocaleString("id-ID")}</div>
                    </div>
                    <div class="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-gray-600 rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-money-bill-wave"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Laba Bersih</span>
                        <div class="text-2xl font-bold mt-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-650'}">Rp ${netProfit.toLocaleString("id-ID")}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#c5a059]/10 text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-sack-dollar"></i></div>
                </div>
            </div>

            <!-- Chart & Table -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Grafik Transaksi Bulanan</h3>
                    <div class="h-[250px] w-full"><canvas id="keuangan-chart"></canvas></div>
                </div>
                <div class="card-premium p-6 rounded-2xl space-y-4">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white">Daftar Transaksi Terbaru</h3>
                    <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs" id="keu-trans-list">
                        <!-- Loaded dynamically -->
                    </div>
                </div>
            </div>
        `;
        // Load latest transactions
        const boxF = document.getElementById("keu-trans-list");
        if (boxF) {
            boxF.innerHTML = listF.length === 0 ? '<div class="py-2 text-gray-400">Tidak ada transaksi.</div>' : '';
            listF.slice(0, 4).forEach(f => {
                const color = f.tipe === "Kredit" ? "text-emerald-600 font-semibold" : "text-rose-600";
                const isVerified = f.status === "VERIFIED";
                const sc = isVerified ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";
                boxF.innerHTML += `
                    <div class="py-2.5 flex justify-between items-center">
                        <div>
                            <p class="font-bold text-gray-800 dark:text-slate-200">${f.deskripsi}</p>
                            <p class="text-[10px] text-gray-400">${f.tanggal} | <span class="px-1.5 py-0.5 rounded-full text-[8px] font-bold ${sc}">${isVerified ? 'VERIFIED' : 'PENDING'}</span></p>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="${color}">${f.tipe === "Kredit" ? "+" : "-"} Rp ${f.nominal.toLocaleString("id-ID")}</span>
                            ${!isVerified ? `
                                <button onclick="verifyKeuangan('${f.tanggal}', '${f.deskripsi}')" class="px-1.5 py-1 rounded bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[9px] font-bold no-print" title="Verifikasi Transaksi"><i class="fa-solid fa-circle-check"></i></button>
                            ` : ''}
                        </div>
                    </div>
                `;
            });
        }
        // Initialize Keuangan chart
        setTimeout(() => {
            const ctx = document.getElementById("keuangan-chart")?.getContext("2d");
            if (ctx) {
                const isDark = document.documentElement.classList.contains("dark");
                activeCharts.keuangan = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Pemasukan', 'Pengeluaran'],
                        datasets: [{
                            label: 'Keuangan (Rupiah)',
                            data: [totalIn, totalOut],
                            backgroundColor: ['#10b981', '#f43f5e']
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                        scales: {
                            x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                            y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                        }
                    }
                });
            }
        }, 100);
    }
    else if (role === "Manajer") {
        const todayStr = new Date().toISOString().substring(0, 10);
        let currentMonthStr = todayStr.substring(0, 7); // e.g., "2026-07"
        const listP = getData("panen");
        const listF = getData("keuangan");

        // Fallback check: if there is no verified panen or keuangan data for the current calendar month,
        // we find the latest month in the database that has records to keep the dashboard populated.
        const hasCurrentMonthData = listP.some(p => p.status === "VERIFIED" && p.waktu.includes(currentMonthStr)) ||
                                    listF.some(f => f.tanggal.startsWith(currentMonthStr));
        if (!hasCurrentMonthData) {
            const allDates = [
                ...listP.filter(p => p.status === "VERIFIED").map(p => p.waktu.substring(0, 7)),
                ...listF.map(f => f.tanggal.substring(0, 7))
            ].filter(Boolean);
            if (allDates.length > 0) {
                allDates.sort((a, b) => b.localeCompare(a));
                currentMonthStr = allDates[0];
            } else {
                currentMonthStr = "2026-06"; // Default seed data month fallback
            }
        }

        const year = parseInt(currentMonthStr.substring(0, 4)) || 2026;
        const monthIdx = (parseInt(currentMonthStr.substring(5, 7)) || 6) - 1;
        const monthNamesIndo = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
        const resolvedMonthLabel = monthNamesIndo[monthIdx] + " " + year;

        // Generate list of the last 3 months up to the resolved currentMonthStr
        const last3Months = [];
        for (let i = 2; i >= 0; i--) {
            let m = monthIdx - i;
            let y = year;
            if (m < 0) {
                m += 12;
                y -= 1;
            }
            const mStr = String(m + 1).padStart(2, '0');
            last3Months.push({
                label: monthNamesIndo[m],
                queryStr: `${y}-${mStr}`
            });
        }

        const monthVerifiedPanen = listP.filter(p => p.status === "VERIFIED" && p.waktu.includes(currentMonthStr));
        const totalP = (monthVerifiedPanen.reduce((s, p) => s + (parseFloat(p.berat) || 0), 0) / 1000).toFixed(1);

        const countK = getData("karyawan").length;
        const totalIn = listF.filter(f => f.tipe === "Kredit" && f.tanggal.startsWith(currentMonthStr)).reduce((s, f) => s + f.nominal, 0);

        const listT = getData("target");
        const avgProgress = listT.length > 0 ? (listT.reduce((s, t) => s + (parseFloat(t.progress) || 0), 0) / listT.length).toFixed(1) : "0.0";

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Produksi (${resolvedMonthLabel})</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${totalP} Ton</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-box-open"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Pendapatan (${resolvedMonthLabel})</span>
                        <div class="text-2xl font-bold mt-1 text-emerald-600">Rp ${totalIn.toLocaleString("id-ID")}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#c5a059]/10 text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-wallet"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Jumlah Karyawan</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${countK} Orang</div>
                    </div>
                    <div class="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-gray-500 rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-user-tie"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Target Tercapai</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${avgProgress}%</div>
                    </div>
                    <div class="w-10 h-10 bg-[#c5a059]/10 text-[#c5a059] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-circle-check"></i></div>
                </div>
            </div>

            <!-- Charts Section -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div class="card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Grafik Hasil Panen per Bulan</h3>
                    <div class="h-[250px] w-full"><canvas id="manager-chart-1"></canvas></div>
                </div>
                <div class="card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Grafik Keuangan Bulanan</h3>
                    <div class="h-[250px] w-full"><canvas id="manager-chart-2"></canvas></div>
                </div>
            </div>
        `;
        // Initialize Manager Charts
        setTimeout(() => {
            const ctx1 = document.getElementById("manager-chart-1")?.getContext("2d");
            const ctx2 = document.getElementById("manager-chart-2")?.getContext("2d");
            const isDark = document.documentElement.classList.contains("dark");
            if (ctx1) {
                const getMonthlyPanenTotal = (monthQuery) => {
                    return listP
                        .filter(p => p.status === 'VERIFIED' && p.waktu.includes(monthQuery))
                        .reduce((s, p) => s + (parseFloat(p.berat) || 0), 0) / 1000;
                };
                const m1Labels = last3Months.map(m => m.label);
                const m1Data = last3Months.map(m => getMonthlyPanenTotal(m.queryStr));

                activeCharts.m1 = new Chart(ctx1, {
                    type: 'line',
                    data: {
                        labels: m1Labels,
                        datasets: [{
                            label: 'Total Panen (Ton)',
                            data: m1Data,
                            borderColor: '#1c4532',
                            backgroundColor: 'rgba(28, 69, 50, 0.1)',
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                        scales: {
                            x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                            y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                        }
                    }
                });
            }
            if (ctx2) {
                const getMonthlyFinance = (monthQuery, tipe) => {
                    return listF
                        .filter(f => f.tipe === tipe && f.tanggal.startsWith(monthQuery))
                        .reduce((s, f) => s + f.nominal, 0);
                };
                const m2Labels = last3Months.map(m => m.label);
                const m2Inflow = last3Months.map(m => getMonthlyFinance(m.queryStr, 'Kredit'));
                const m2Outflow = last3Months.map(m => getMonthlyFinance(m.queryStr, 'Debit'));

                activeCharts.m2 = new Chart(ctx2, {
                    type: 'bar',
                    data: {
                        labels: m2Labels,
                        datasets: [
                            {
                                label: 'Pemasukan',
                                data: m2Inflow,
                                backgroundColor: '#10b981'
                            },
                            {
                                label: 'Pengeluaran',
                                data: m2Outflow,
                                backgroundColor: '#f43f5e'
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                        scales: {
                            x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                            y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                        }
                    }
                });
            }
        }, 100);
    }
    else if (role === "Karyawan") {
        const listA = getData("absensi").filter(a => a.username === user.username);
        const presentCount = listA.filter(a => a.status === "HADIR").length;

        const todayStr = new Date().toISOString().substring(0, 10);
        const userTask = getData("tugas").find(t => t.nama === user.name && (t.tanggal === todayStr || t.tanggal === "2026-06-24"));
        const targetText = userTask ? userTask.target : "Tidak ada";

        const todayAbs = listA.find(a => a.tanggal === todayStr || a.tanggal === "2026-06-24");
        let jamKerjaText = "0 Jam";
        if (todayAbs && todayAbs.status === "HADIR") {
            jamKerjaText = todayAbs.checkOut !== "--:--" ? "8 Jam" : "Sedang Bekerja";
        }

        const listJ = getData("jadwal");
        const defaultJadwal = listJ[0] || { shift: "Shift Pagi", jam: "07:00 - 15:00", aktivitas: "Pemanenan & Pemeliharaan Sektor Utama" };

        const kRecord = getData("karyawan").find(k => k.nama === user.name) || {
            kode: "EMP-00124",
            nama: user.name,
            jabatan: "Harvester",
            bagian: "Lapangan",
            status: "AKTIF",
            gaji: 4500000
        };
        const gajiPokok = kRecord.gaji || 0;
        const listF = getData("keuangan");
        const paidThisMonth = listF.some(f => f.tipe === "Debit" && f.deskripsi.includes(`Gaji Bulanan - ${user.name}`));
        const paidStatusText = paidThisMonth ? "SUDAH DIBAYAR" : "MENUNGGU";
        const paidStatusClass = paidThisMonth ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Kehadiran Bulan Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${presentCount} Hari</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-calendar-day"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Target Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${targetText}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-bullseye"></i></div>
                </div>
                <div class="card-premium p-5 rounded-2xl flex justify-between items-center border-accent-left">
                    <div>
                        <span class="text-[10px] font-bold text-gray-400 dark:text-slate-400 uppercase tracking-wider">Jam Kerja Hari Ini</span>
                        <div class="text-2xl font-bold mt-1 text-gray-800 dark:text-white">${jamKerjaText}</div>
                    </div>
                    <div class="w-10 h-10 bg-[#1c4532]/10 text-[#1c4532] rounded-xl flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-business-time"></i></div>
                </div>
            </div>

            <!-- Schedule & Attendance list -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Jadwal Kerja Hari Ini</h3>
                    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs font-semibold text-gray-500">
                        <p class="text-[#c5a059] font-bold text-sm uppercase">${defaultJadwal.shift}</p>
                        <p><i class="fa-regular fa-clock text-[#1c4532] dark:text-[#c5a059] mr-2"></i> Jam: ${defaultJadwal.jam}</p>
                        <p><i class="fa-solid fa-location-arrow text-[#1c4532] dark:text-[#c5a059] mr-2"></i> Aktivitas: ${defaultJadwal.aktivitas}</p>
                    </div>
                </div>
                <div class="lg:col-span-2 card-premium p-6 rounded-2xl">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white mb-4">Riwayat Kehadiran Terbaru</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs font-semibold">
                            <thead>
                                <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800">
                                    <th class="px-4 py-3">Tanggal</th>
                                    <th class="px-4 py-3">Check In</th>
                                    <th class="px-4 py-3">Check Out</th>
                                    <th class="px-4 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody id="karyawan-dash-absensi" class="divide-y divide-slate-100 dark:divide-slate-800 text-sm"></tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Informasi & Slip Gaji Section -->
            <div class="card-premium p-6 rounded-2xl">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-base font-bold text-gray-800 dark:text-white">Informasi & Slip Gaji</h3>
                    <button onclick="showSlipGajiModal()" class="bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059] dark:hover:bg-[#b38f48] dark:text-[#090d16] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                        <i class="fa-solid fa-file-invoice-dollar text-[#c5a059] dark:text-emerald-950 text-sm"></i> Lihat Slip Gaji
                    </button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-gray-500">
                    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 space-y-1">
                        <p class="text-gray-450 dark:text-slate-400">Gaji Pokok</p>
                        <p class="text-sm font-bold text-gray-850 dark:text-white">Rp ${gajiPokok.toLocaleString("id-ID")}</p>
                    </div>
                    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 space-y-1">
                        <p class="text-gray-450 dark:text-slate-400">Status Pembayaran (Bulan Ini)</p>
                        <div>
                            <span class="inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold ${paidStatusClass}">${paidStatusText}</span>
                        </div>
                    </div>
                    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 space-y-1">
                        <p class="text-gray-450 dark:text-slate-400">Metode Pembayaran</p>
                        <p class="text-sm font-bold text-gray-850 dark:text-white">Transfer Bank (Mandiri)</p>
                    </div>
                </div>
            </div>
        `;
        // Load latest employee attendance
        const kAbs = document.getElementById("karyawan-dash-absensi");
        if (kAbs) {
            kAbs.innerHTML = listA.length === 0 ? '<tr><td colspan="4" class="px-4 py-3 text-center text-gray-400">Belum ada riwayat absensi.</td></tr>' : '';
            listA.slice(0, 4).forEach(a => {
                kAbs.innerHTML += `
                    <tr class="table-row-interactive border-b border-gray-100 dark:border-slate-800">
                        <td class="px-4 py-3 text-gray-500">${a.tanggal}</td>
                        <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-200">${a.checkIn}</td>
                        <td class="px-4 py-3 text-gray-500">${a.checkOut}</td>
                        <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400">${a.status}</span></td>
                    </tr>
                `;
            });
        }
    }
}

// ================= VIEW: DATA KARYAWAN (Admin) =================

function renderKaryawanView(container, user) {
    const list = getData("karyawan");
    const filter = gridState.filter;
    const query = gridState.search.toLowerCase();

    let filtered = list.filter(k => {
        const matchesSearch = k.nama.toLowerCase().includes(query) || k.kode.toLowerCase().includes(query) || k.jabatan.toLowerCase().includes(query);
        const matchesFilter = filter === "Semua" || k.bagian === filter;
        return matchesSearch && matchesFilter;
    });

    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Kelola Data Karyawan</h2>
                <p class="text-xs text-gray-400">Daftar personel aktif perkebunan.</p>
            </div>
            <div class="flex gap-2">
                <button onclick="exportToCSV('karyawan', 'karyawan_export.csv')" class="bg-white border dark:bg-slate-850 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm hover:bg-slate-50">
                    <i class="fa-solid fa-file-csv text-sm"></i> Export Excel
                </button>
                <button onclick="openKaryawanModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                    <i class="fa-solid fa-user-plus text-sm text-[#c5a059]"></i> Tambah Karyawan
                </button>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="flex flex-col sm:flex-row justify-between gap-4">
                <div class="relative w-full sm:w-72">
                    <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                    <input type="text" id="karyawan-search" value="${gridState.search}" oninput="searchKaryawan(this.value)" placeholder="Cari karyawan..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#c5a059] focus:bg-white transition-all text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
                </div>
                <select id="karyawan-filter" onchange="filterKaryawan(this.value)" class="bg-[#f1f5f9] dark:bg-slate-800 border-none focus:ring-1 focus:ring-[#c5a059] text-xs font-bold text-gray-600 dark:text-slate-350 rounded-xl px-4 py-2.5 focus:outline-none">
                    <option value="Semua" ${filter === "Semua" ? 'selected' : ''}>Semua Bagian</option>
                    <option value="Lapangan" ${filter === "Lapangan" ? 'selected' : ''}>Lapangan</option>
                    <option value="Admin" ${filter === "Admin" ? 'selected' : ''}>Admin</option>
                    <option value="Logistik" ${filter === "Logistik" ? 'selected' : ''}>Logistik</option>
                </select>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Kode</th>
                            <th class="px-4 py-3">Karyawan</th>
                            <th class="px-4 py-3">Jabatan</th>
                            <th class="px-4 py-3">Masa Kerja</th>
                            <th class="px-4 py-3 text-right">Gaji Bulanan</th>
                            <th class="px-4 py-3 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada data karyawan.</td></tr>' : ''}
                        ${paginated.map(k => {
                            const listU = getData("users");
                            const account = listU.find(u => u.name === k.nama);
                            const accountBadge = account ? 
                                `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-250/20 mt-1" title="Username: ${account.username}"><i class="fa-solid fa-circle-check text-[9px]"></i> Akun Web Aktif (${account.username})</span>` :
                                `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450 border border-amber-250/20 mt-1"><i class="fa-solid fa-triangle-exclamation text-[9px]"></i> Belum Ada Akun</span>`;
                            return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${k.kode}</td>
                                    <td class="px-4 py-3">
                                        <div class="font-bold text-gray-800 dark:text-slate-100">${k.nama}</div>
                                        <div class="text-[10px] text-[#c5a059] font-mono font-normal uppercase tracking-wider">${k.bagian}</div>
                                        <div class="flex flex-wrap gap-1">${accountBadge}</div>
                                    </td>
                                    <td class="px-4 py-3 text-gray-500">${k.jabatan}</td>
                                    <td class="px-4 py-3 text-gray-500">${k.masaKerja}</td>
                                    <td class="px-4 py-3 text-right text-gray-800 dark:text-slate-200">Rp ${(k.gaji || 0).toLocaleString("id-ID")}</td>
                                    <td class="px-4 py-3 text-center space-x-1 whitespace-nowrap">
                                        <button onclick="showSlipGajiModal('${k.nama}')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400 hover:bg-blue-100 text-[10px]"><i class="fa-solid fa-file-invoice-dollar"></i> Slip</button>
                                        ${!account ? `<button onclick="createAccountForEmployee('${k.nama}', '${k.jabatan}')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450 hover:bg-amber-100 text-[10px]"><i class="fa-solid fa-user-plus"></i> Akun</button>` : ''}
                                        <button onclick="openKaryawanModal('${k.kode}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-405 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
                                        <button onclick="deleteKaryawan('${k.kode}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-455 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                    </td>
                                </tr>
                            `;
                        }).join("")}
                    </tbody>
                </table>
            </div>

            <!-- Footer Pagination -->
            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="karyawan-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "karyawan-pag", "changePageKaryawan");
}

function searchKaryawan(val) {
    gridState.search = val;
    gridState.page = 1;
    renderKaryawanView(document.getElementById("main-content"));
}

function filterKaryawan(val) {
    gridState.filter = val;
    gridState.page = 1;
    renderKaryawanView(document.getElementById("main-content"));
}

function changePageKaryawan(page) {
    gridState.page = page;
    renderKaryawanView(document.getElementById("main-content"));
}

function openKaryawanModal(kode = "") {
    const list = getData("karyawan");
    const k = list.find(item => item.kode === kode) || { kode: `EMP-${Math.floor(10000 + Math.random() * 90000)}`, nama: "", jabatan: "", bagian: "Lapangan", status: "AKTIF", masaKerja: "", gaji: 4000000 };

    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">${kode ? 'Ubah Data Karyawan' : 'Tambah Karyawan Baru'}</h3>
            <form onsubmit="saveKaryawan(event, '${kode}')" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Kode Karyawan</label>
                    <input type="text" id="k-kode" value="${k.kode}" readonly class="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-500 font-mono">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Nama Lengkap</label>
                    <input type="text" id="k-nama" value="${k.nama}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Bagian</label>
                        <select id="k-bagian" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs">
                            <option value="Lapangan" ${k.bagian === "Lapangan" ? 'selected' : ''}>Lapangan</option>
                            <option value="Admin" ${k.bagian === "Admin" ? 'selected' : ''}>Admin</option>
                            <option value="Logistik" ${k.bagian === "Logistik" ? 'selected' : ''}>Logistik</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Masa Kerja</label>
                        <input type="text" id="k-masa" value="${k.masaKerja}" placeholder="e.g. 2 Tahun" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Jabatan / Peran</label>
                    <input type="text" id="k-jabatan" value="${k.jabatan}" placeholder="e.g. Harvester, Driver" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Gaji Bulanan (Rp)</label>
                    <input type="number" id="k-gaji" value="${k.gaji}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white font-bold">
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveKaryawan(e, existingKode) {
    e.preventDefault();
    const list = getData("karyawan");
    const namaInput = document.getElementById("k-nama").value.trim();

    // Prevent duplicate employee names
    const isDuplicate = list.some(item => 
        item.nama.trim().toLowerCase() === namaInput.toLowerCase() && item.kode !== existingKode
    );
    if (isDuplicate) {
        alert("Gagal: Nama karyawan '" + namaInput + "' sudah terdaftar di sistem!");
        return;
    }

    // Check if employee has a registered website account
    const usersList = getData("users");
    const hasAccount = usersList.some(user => user.name.trim().toLowerCase() === namaInput.toLowerCase());
    if (!hasAccount) {
        alert("Gagal: Nama '" + namaInput + "' belum memiliki akun website! Silakan daftarkan akun tersebut terlebih dahulu di menu Kelola Akun.");
        return;
    }

    const k = {
        kode: document.getElementById("k-kode").value,
        nama: namaInput,
        bagian: document.getElementById("k-bagian").value,
        masaKerja: document.getElementById("k-masa").value,
        jabatan: document.getElementById("k-jabatan").value,
        gaji: parseFloat(document.getElementById("k-gaji").value) || 0,
        status: "AKTIF"
    };

    if (existingKode) {
        const idx = list.findIndex(item => item.kode === existingKode);
        list[idx] = k;
        showAlertToast("success", "Data karyawan berhasil diubah!");
    } else {
        list.push(k);
        showAlertToast("success", "Karyawan baru berhasil ditambahkan!");
    }
    setData("karyawan", list);
    closeModal();
    renderKaryawanView(document.getElementById("main-content"));
}

function deleteKaryawan(kode) {
    if (!confirm("Apakah Anda yakin ingin menghapus karyawan ini?")) return;
    const list = getData("karyawan");
    const target = list.find(item => item.kode === kode);
    const filtered = list.filter(item => item.kode !== kode);
    setData("karyawan", filtered);
    
    // Also delete their web account if they have one
    if (target) {
        const users = getData("users");
        const filteredUsers = users.filter(u => u.name !== target.nama);
        setData("users", filteredUsers);
    }
    
    showAlertToast("success", "Karyawan berhasil dihapus!");
    renderKaryawanView(document.getElementById("main-content"));
}

function createAccountForEmployee(nama, jabatan) {
    const listU = getData("users");
    // Generate simple username from name
    const username = nama.toLowerCase().replace(/[^a-z0-9]/g, "");
    const password = username + "123";
    
    // Add new user
    listU.push({
        username: username,
        password: password,
        role: "Karyawan",
        name: nama,
        title: jabatan || "Karyawan Lapangan"
    });
    setData("users", listU);
    showAlertToast("success", `Akun berhasil dibuat untuk ${nama}! Username: ${username}, Password: ${password}`);
    renderKaryawanView(document.getElementById("main-content"));
}

// ================= VIEW: DATA LAHAN (Admin) =================

function renderLahanView(container, user) {
    const list = getData("lahan");
    const query = gridState.search.toLowerCase();
    const filter = gridState.filter;

    let filtered = list.filter(l => {
        const matchesSearch = l.nama.toLowerCase().includes(query) || l.kode.toLowerCase().includes(query);
        const matchesFilter = filter === "Semua" || l.status === filter;
        return matchesSearch && matchesFilter;
    });

    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Kelola Data Lahan</h2>
                <p class="text-xs text-gray-400">Monitoring real-time blok perkebunan.</p>
            </div>
            <div class="flex gap-2">
                <button onclick="exportToCSV('lahan', 'lahan_export.csv')" class="bg-white border dark:bg-slate-850 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm hover:bg-slate-50">
                    <i class="fa-solid fa-file-csv text-sm"></i> Export Excel
                </button>
                <button onclick="openLahanModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                    <i class="fa-solid fa-circle-plus text-sm text-[#c5a059]"></i> Tambah Lahan
                </button>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="flex flex-col sm:flex-row justify-between gap-4">
                <div class="relative w-full sm:w-72">
                    <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                    <input type="text" id="lahan-search" value="${gridState.search}" oninput="searchLahan(this.value)" placeholder="Cari blok..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#c5a059] focus:bg-white transition-all text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
                </div>
                <select id="lahan-filter" onchange="filterLahan(this.value)" class="bg-[#f1f5f9] dark:bg-slate-800 border-none focus:ring-1 focus:ring-[#c5a059] text-xs font-bold text-gray-600 dark:text-slate-350 rounded-xl px-4 py-2.5 focus:outline-none">
                    <option value="Semua" ${filter === "Semua" ? 'selected' : ''}>Semua Status</option>
                    <option value="PRODUCTIVE" ${filter === "PRODUCTIVE" ? 'selected' : ''}>PRODUCTIVE</option>
                    <option value="RESTING" ${filter === "RESTING" ? 'selected' : ''}>RESTING</option>
                    <option value="IN-PREPARATION" ${filter === "IN-PREPARATION" ? 'selected' : ''}>IN-PREPARATION</option>
                </select>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Kode Blok</th>
                            <th class="px-4 py-3">Nama Lahan</th>
                            <th class="px-4 py-3">Luas (HA)</th>
                            <th class="px-4 py-3">Yield %</th>
                            <th class="px-4 py-3">Status</th>
                            <th class="px-4 py-3 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada data lahan.</td></tr>' : ''}
                        ${paginated.map(l => {
        const sc = l.status === "PRODUCTIVE" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450" : l.status === "RESTING" ? "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450" : "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-450";
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 font-mono font-bold text-gray-500">${l.kode}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${l.nama}</td>
                                    <td class="px-4 py-3 text-gray-500">${l.luas} HA</td>
                                    <td class="px-4 py-3 text-gray-500">${l.yield}%</td>
                                    <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${sc}">${l.status}</span></td>
                                    <td class="px-4 py-3 text-center space-x-1 whitespace-nowrap">
                                        <button onclick="openLahanModal('${l.kode}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
                                        <button onclick="deleteLahan('${l.kode}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                    </td>
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>

            <!-- Footer Pagination -->
            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="lahan-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "lahan-pag", "changePageLahan");
}

function searchLahan(val) {
    gridState.search = val;
    gridState.page = 1;
    renderLahanView(document.getElementById("main-content"));
}

function filterLahan(val) {
    gridState.filter = val;
    gridState.page = 1;
    renderLahanView(document.getElementById("main-content"));
}

function changePageLahan(page) {
    gridState.page = page;
    renderLahanView(document.getElementById("main-content"));
}

function openLahanModal(kode = "") {
    const list = getData("lahan");
    const l = list.find(item => item.kode === kode) || { kode: `BLK-${Math.floor(100 + Math.random() * 900)}`, nama: "", luas: 10, yield: 0, status: "PRODUCTIVE", phase: "" };

    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">${kode ? 'Ubah Data Lahan' : 'Tambah Lahan Baru'}</h3>
            <form onsubmit="saveLahan(event, '${kode}')" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Kode Lahan</label>
                    <input type="text" id="l-kode" value="${l.kode}" readonly class="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-500 font-mono">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Nama Lahan / Blok</label>
                    <input type="text" id="l-nama" value="${l.nama}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Luas (HA)</label>
                        <input type="number" step="0.1" id="l-luas" value="${l.luas}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Status</label>
                        <select id="l-status" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs">
                            <option value="PRODUCTIVE" ${l.status === "PRODUCTIVE" ? 'selected' : ''}>PRODUCTIVE</option>
                            <option value="RESTING" ${l.status === "RESTING" ? 'selected' : ''}>RESTING</option>
                            <option value="IN-PREPARATION" ${l.status === "IN-PREPARATION" ? 'selected' : ''}>IN-PREPARATION</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Estimasi Yield (%)</label>
                    <input type="number" step="0.1" id="l-yield" value="${l.yield}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Fase / Deskripsi</label>
                    <textarea id="l-phase" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white h-20">${l.phase}</textarea>
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveLahan(e, existingKode) {
    e.preventDefault();
    const list = getData("lahan");

    const l = {
        kode: document.getElementById("l-kode").value,
        nama: document.getElementById("l-nama").value,
        luas: parseFloat(document.getElementById("l-luas").value) || 0,
        status: document.getElementById("l-status").value,
        yield: parseFloat(document.getElementById("l-yield").value) || 0,
        phase: document.getElementById("l-phase").value
    };

    if (existingKode) {
        const idx = list.findIndex(item => item.kode === existingKode);
        list[idx] = l;
        showAlertToast("success", "Blok lahan berhasil diubah!");
    } else {
        list.push(l);
        showAlertToast("success", "Blok lahan baru berhasil terdaftar!");
    }
    setData("lahan", list);
    closeModal();
    renderLahanView(document.getElementById("main-content"));
}

function deleteLahan(kode) {
    if (!confirm("Apakah Anda yakin ingin menghapus blok lahan ini?")) return;
    const list = getData("lahan");
    const filtered = list.filter(item => item.kode !== kode);
    setData("lahan", filtered);
    showAlertToast("success", "Blok lahan berhasil dihapus!");
    renderLahanView(document.getElementById("main-content"));
}

// ================= VIEW: ABSENSI (Admin, Karyawan) =================

function renderAbsensiView(container, user) {
    const list = getData("absensi");
    const query = gridState.search.toLowerCase();

    let filtered = list;
    if (user.role === "Karyawan") {
        filtered = list.filter(a => a.username === user.username);
    }

    filtered = filtered.filter(a => a.nama.toLowerCase().includes(query) || a.tanggal.includes(query) || a.status.toLowerCase().includes(query));
    const paginated = paginate(filtered, gridState.page, gridState.limit);

    const isClockedInToday = list.some(a => a.username === user.username && a.tanggal === new Date().toISOString().split("T")[0]);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Sistem Absensi</h2>
                <p class="text-xs text-gray-400">Pencatatan dan monitoring jam kehadiran karyawan.</p>
            </div>
            ${user.role === "Karyawan" ? `
                <div>
                    <button onclick="clockInSelf('${user.username}', '${user.name}')" ${isClockedInToday ? 'disabled class="bg-gray-250 opacity-60 cursor-not-allowed text-gray-400"' : 'class="bg-[#1c4532] hover:bg-[#25523c] text-white"'} class="font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                        <i class="fa-solid fa-clock-open text-[#c5a059]"></i> ${isClockedInToday ? 'Sudah Absen Hari Ini' : 'Clock In Sekarang'}
                    </button>
                </div>
            ` : `
                <div class="flex gap-2">
                    <button onclick="exportToCSV('absensi', 'absensi_export.csv')" class="bg-white border dark:bg-slate-850 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm hover:bg-slate-50 flex items-center gap-1">
                        <i class="fa-solid fa-file-csv text-sm"></i> Export Excel
                    </button>
                    <button onclick="openAbsensiModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                        <i class="fa-solid fa-calendar-check text-[#c5a059]"></i> Input Absen Manual
                    </button>
                </div>
            `}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="flex flex-col sm:flex-row justify-between gap-4">
                <div class="relative w-full sm:w-72">
                    <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                    <input type="text" id="absensi-search" value="${gridState.search}" oninput="searchAbsensi(this.value)" placeholder="Cari logs absensi..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#c5a059] focus:bg-white transition-all text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Nama Karyawan</th>
                            <th class="px-4 py-3">Check In</th>
                            <th class="px-4 py-3">Check Out</th>
                            <th class="px-4 py-3">Status</th>
                            ${user.role === 'Admin' ? '<th class="px-4 py-3 text-center">Aksi</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Belum ada logs kehadiran.</td></tr>' : ''}
                        ${paginated.map(a => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 text-gray-500 font-mono">${a.tanggal}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${a.nama}</td>
                                <td class="px-4 py-3 font-bold text-emerald-600">${a.checkIn}</td>
                                <td class="px-4 py-3 text-gray-500">${a.checkOut}</td>
                                <td class="px-4 py-3"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${a.status === 'HADIR' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450' : a.status === 'SAKIT' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450'}">${a.status}</span></td>
                                ${user.role === 'Admin' ? `
                                    <td class="px-4 py-3 text-center whitespace-nowrap">
                                        <button onclick="deleteAbsensi('${a.tanggal}', '${a.nama}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                    </td>
                                ` : ''}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="absensi-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "absensi-pag", "changePageAbsensi");
}

function searchAbsensi(val) {
    gridState.search = val;
    gridState.page = 1;
    renderAbsensiView(document.getElementById("main-content"), checkAuth());
}

function changePageAbsensi(page) {
    gridState.page = page;
    renderAbsensiView(document.getElementById("main-content"), checkAuth());
}

function clockInSelf(username, name) {
    const list = getData("absensi");
    const today = new Date().toISOString().split("T")[0];

    // Check duplication again
    if (list.some(a => a.username === username && a.tanggal === today)) {
        showAlertToast("warning", "Anda sudah mengisi absensi hari ini!");
        return;
    }

    const time = new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' });
    list.unshift({
        tanggal: today,
        username: username,
        nama: name,
        checkIn: time,
        checkOut: "--:--",
        status: "HADIR"
    });
    setData("absensi", list);
    showAlertToast("success", "Clock-in kehadiran berhasil disimpan!");
    renderAbsensiView(document.getElementById("main-content"), checkAuth());
}

function openAbsensiModal() {
    const employees = getData("karyawan");
    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">Input Absensi Manual</h3>
            <form onsubmit="saveAbsensi(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Pilih Karyawan</label>
                    <select id="a-nama" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold">
                        ${employees.map(e => `<option value="${e.nama}">${e.nama} (${e.jabatan})</option>`).join("")}
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Tanggal</label>
                        <input type="date" id="a-tanggal" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Status</label>
                        <select id="a-status" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-bold">
                            <option>HADIR</option>
                            <option>SAKIT</option>
                            <option>IZIN</option>
                            <option>ALPA</option>
                        </select>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Check In</label>
                        <input type="text" id="a-in" value="07:00 AM" placeholder="07:00 AM" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs font-mono font-bold">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Check Out</label>
                        <input type="text" id="a-out" value="04:00 PM" placeholder="04:00 PM" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs font-mono font-bold">
                    </div>
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
    document.getElementById("a-tanggal").value = new Date().toISOString().split("T")[0];
}

function saveAbsensi(e) {
    e.preventDefault();
    const list = getData("absensi");
    const name = document.getElementById("a-nama").value;
    const date = document.getElementById("a-tanggal").value;
    const stat = document.getElementById("a-status").value;

    const existIdx = list.findIndex(a => a.nama === name && a.tanggal === date);
    const item = {
        tanggal: date,
        username: "manual",
        nama: name,
        checkIn: stat === "HADIR" ? document.getElementById("a-in").value : "--:--",
        checkOut: stat === "HADIR" ? document.getElementById("a-out").value : "--:--",
        status: stat
    };

    if (existIdx !== -1) {
        list[existIdx] = item;
    } else {
        list.unshift(item);
    }
    setData("absensi", list);
    showAlertToast("success", "Data absensi berhasil disimpan!");
    closeModal();
    renderAbsensiView(document.getElementById("main-content"), checkAuth());
}

function deleteAbsensi(tanggal, nama) {
    if (!confirm("Hapus log absensi ini?")) return;
    const list = getData("absensi");
    const filtered = list.filter(a => !(a.tanggal === tanggal && a.nama === nama));
    setData("absensi", filtered);
    showAlertToast("success", "Log absensi berhasil dihapus!");
    renderAbsensiView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: JADWAL KERJA (Admin, Karyawan) =================

function renderJadwalView(container, user) {
    const list = getData("jadwal");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(j => j.hari.toLowerCase().includes(query) || j.shift.toLowerCase().includes(query) || j.aktivitas.toLowerCase().includes(query));

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Jadwal Shift Kerja</h2>
                <p class="text-xs text-gray-400">Pembagian waktu operasional perkebunan.</p>
            </div>
            ${user.role === "Admin" ? `
                <button onclick="openJadwalModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                    <i class="fa-solid fa-plus text-sm text-[#c5a059]"></i> Tambah Jadwal
                </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="jadwal-search" value="${gridState.search}" oninput="searchJadwal(this.value)" placeholder="Cari shift..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${filtered.length === 0 ? '<div class="text-gray-450 p-4">Tidak ada jadwal ditemukan.</div>' : ''}
                ${filtered.map((j, idx) => `
                    <div class="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 relative space-y-3">
                        <div class="flex justify-between items-start">
                            <div>
                                <span class="bg-[#c5a059]/10 text-[#c5a059] px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider font-mono">${j.shift}</span>
                                <h4 class="text-sm font-bold text-gray-800 dark:text-slate-200 mt-2">${j.hari}</h4>
                            </div>
                            <span class="text-xs font-mono font-bold text-gray-400">${j.jam}</span>
                        </div>
                        <p class="text-xs font-semibold text-gray-500">${j.aktivitas}</p>
                        ${user.role === "Admin" ? `
                            <div class="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                                <button onclick="deleteJadwal(${idx})" class="text-[10px] text-rose-500 hover:text-rose-700 font-bold"><i class="fa-solid fa-trash"></i> Hapus</button>
                            </div>
                        ` : ''}
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function searchJadwal(val) {
    gridState.search = val;
    renderJadwalView(document.getElementById("main-content"), checkAuth());
}

function openJadwalModal() {
    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">Tambah Jadwal Kerja</h3>
            <form onsubmit="saveJadwal(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Hari Kerja</label>
                    <input type="text" id="j-hari" value="Senin - Sabtu" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Shift</label>
                        <input type="text" id="j-shift" placeholder="e.g. Shift Malam" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Waktu / Jam</label>
                        <input type="text" id="j-jam" placeholder="07:00 - 15:00" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white font-mono">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Aktivitas</label>
                    <textarea id="j-aktivitas" required placeholder="e.g. Pemeliharaan dan patroli lapangan" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white h-20"></textarea>
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveJadwal(e) {
    e.preventDefault();
    const list = getData("jadwal");
    list.push({
        hari: document.getElementById("j-hari").value,
        shift: document.getElementById("j-shift").value,
        jam: document.getElementById("j-jam").value,
        aktivitas: document.getElementById("j-aktivitas").value
    });
    setData("jadwal", list);
    showAlertToast("success", "Jadwal kerja baru terdaftar!");
    closeModal();
    renderJadwalView(document.getElementById("main-content"), checkAuth());
}

function deleteJadwal(idx) {
    if (!confirm("Hapus jadwal ini?")) return;
    const list = getData("jadwal");
    list.splice(idx, 1);
    setData("jadwal", list);
    showAlertToast("success", "Jadwal berhasil dihapus.");
    renderJadwalView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: KELOLA AKUN PENGGUNA (Admin) =================

function renderUsersView(container, user) {
    const list = getData("users");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(u => u.name.toLowerCase().includes(query) || u.username.toLowerCase().includes(query) || u.role.toLowerCase().includes(query));

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Kelola Akun Pengguna</h2>
                <p class="text-xs text-gray-400">Atur hak akses login sistem SIM Perkebunan.</p>
            </div>
            <button onclick="openUserModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-user-plus text-sm text-[#c5a059]"></i> Registrasi User
            </button>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="users-search" value="${gridState.search}" oninput="searchUsers(this.value)" placeholder="Cari nama/username..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Nama</th>
                            <th class="px-4 py-3">Username</th>
                            <th class="px-4 py-3">Kata Sandi</th>
                            <th class="px-4 py-3">Role Akses</th>
                            <th class="px-4 py-3">Jabatan</th>
                            <th class="px-4 py-3 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${filtered.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada user ditemukan.</td></tr>' : ''}
                        ${filtered.map(u => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${u.name}</td>
                                <td class="px-4 py-3 text-gray-500 font-mono">${u.username}</td>
                                <td class="px-4 py-3 text-gray-500 font-mono whitespace-nowrap">
                                    <span class="password-text select-all font-semibold" id="pass-${u.username}" data-hidden="true" style="-webkit-text-security: disc; text-security: disc;">${u.password}</span>
                                    <button onclick="toggleUserPasswordVisibility('${u.username}')" class="text-gray-400 hover:text-gray-600 dark:hover:text-slate-350 ml-1.5 focus:outline-none"><i class="fa-solid fa-eye text-xs"></i></button>
                                </td>
                                <td class="px-4 py-3"><span class="bg-[#c5a059]/15 text-[#b38f48] px-2.5 py-0.5 rounded-full text-[10px] font-bold">${u.role}</span></td>
                                <td class="px-4 py-3 text-gray-500">${u.title || "-"}</td>
                                <td class="px-4 py-3 text-center space-x-1 whitespace-nowrap">
                                    <button onclick="deleteUser('${u.username}')" ${u.username === 'admin' ? 'disabled class="opacity-40 cursor-not-allowed"' : ''} class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-455 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function searchUsers(val) {
    gridState.search = val;
    renderUsersView(document.getElementById("main-content"), checkAuth());
}

function toggleUserPasswordVisibility(username) {
    const el = document.getElementById(`pass-${username}`);
    const btn = el.nextElementSibling.querySelector('i');
    if (el.getAttribute("data-hidden") === "true") {
        el.style.webkitTextSecurity = "none";
        el.style.textSecurity = "none";
        el.setAttribute("data-hidden", "false");
        btn.className = "fa-solid fa-eye-slash text-xs text-[#c5a059]";
    } else {
        el.style.webkitTextSecurity = "disc";
        el.style.textSecurity = "disc";
        el.setAttribute("data-hidden", "true");
        btn.className = "fa-solid fa-eye text-xs";
    }
}

function openUserModal() {
    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">Registrasi User Baru</h3>
            <form onsubmit="saveUser(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Nama Lengkap</label>
                    <input type="text" id="u-name" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Username</label>
                        <input type="text" id="u-username" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white font-mono">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Role</label>
                        <select id="u-role" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold">
                            <option>Admin</option>
                            <option>Mandor</option>
                            <option>Staff Gudang</option>
                            <option>Bagian Keuangan</option>
                            <option>Manajer</option>
                            <option>Karyawan</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Password</label>
                    <div class="relative">
                        <input type="password" id="u-pass" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl pl-4 pr-10 py-2.5 text-xs">
                        <span onclick="togglePasswordVisibility('u-pass', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 text-xs cursor-pointer hover:text-gray-600">
                            <i class="fa-regular fa-eye"></i>
                        </span>
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Title / Jabatan</label>
                    <input type="text" id="u-title" placeholder="e.g. Staf Keuangan Utama" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Daftar</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveUser(e) {
    e.preventDefault();
    const list = getData("users");
    const u = document.getElementById("u-username").value.trim().toLowerCase();
    const n = document.getElementById("u-name").value.trim();

    if (list.some(user => user.username.toLowerCase() === u)) {
        alert("Username ini sudah digunakan!");
        return;
    }

    // Prevent duplicate full names in accounts
    if (list.some(user => user.name.trim().toLowerCase() === n.toLowerCase())) {
        alert("Gagal: Nama lengkap '" + n + "' sudah digunakan oleh akun lain!");
        return;
    }

    list.push({
        username: u,
        password: document.getElementById("u-pass").value,
        role: document.getElementById("u-role").value,
        name: document.getElementById("u-name").value,
        title: document.getElementById("u-title").value
    });
    setData("users", list);
    showAlertToast("success", "Akun pengguna baru berhasil diregistrasi!");
    closeModal();
    renderUsersView(document.getElementById("main-content"), checkAuth());
}

function deleteUser(username) {
    if (!confirm(`Hapus akun '${username}'?`)) return;
    const list = getData("users");
    const targetUser = list.find(u => u.username === username);
    const filtered = list.filter(u => u.username !== username);
    setData("users", filtered);
    
    // Also delete corresponding employee from karyawan database
    if (targetUser) {
        const karyawanList = getData("karyawan");
        const filteredKaryawan = karyawanList.filter(k => k.nama !== targetUser.name);
        setData("karyawan", filteredKaryawan);
    }
    
    showAlertToast("success", "Akun user berhasil dihapus.");
    renderUsersView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: LAPORAN (Admin) =================

function renderLaporanView(container, user) {
    const totalP = (getData("panen").reduce((s, p) => s + (parseFloat(p.berat) || 0), 0) / 1000).toFixed(1);
    const totalF = getData("keuangan").filter(f => f.tipe === "Kredit").reduce((s, f) => s + f.nominal, 0);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Laporan Administrasi Perkebunan</h2>
                <p class="text-xs text-gray-400">Ringkasan operasional dan keuangan perkebunan.</p>
            </div>
            <button onclick="printReport('Laporan Administrasi')" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-print text-[#c5a059]"></i> Cetak Laporan
            </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 print-full-width">
            <div class="card-premium p-6 rounded-2xl space-y-4">
                <h3 class="text-base font-bold text-[#1c4532] dark:text-[#c5a059] border-b pb-2">Produksi Kelapa Sawit & Karet</h3>
                <div class="text-xs space-y-2 font-semibold">
                    <div class="flex justify-between"><span>Estimasi Yield Lahan</span> <span class="text-gray-800 dark:text-slate-200">92.5%</span></div>
                    <div class="flex justify-between"><span>Total Tonase Panen</span> <span class="text-gray-800 dark:text-slate-200">${totalP} Ton</span></div>
                    <div class="flex justify-between"><span>Status Pengiriman</span> <span class="text-emerald-600">Aman Terkendali</span></div>
                </div>
            </div>
            <div class="card-premium p-6 rounded-2xl space-y-4">
                <h3 class="text-base font-bold text-[#1c4532] dark:text-[#c5a059] border-b pb-2">Keuangan & Kas Utama</h3>
                <div class="text-xs space-y-2 font-semibold">
                    <div class="flex justify-between"><span>Pemasukan Penjualan</span> <span class="text-emerald-600">Rp ${totalF.toLocaleString("id-ID")}</span></div>
                    <div class="flex justify-between"><span>Gaji Karyawan Lapangan</span> <span class="text-gray-800 dark:text-slate-200">Terbayar Sesuai Jadwal</span></div>
                    <div class="flex justify-between"><span>Kondisi Likuiditas</span> <span class="text-emerald-600">Sangat Likuid</span></div>
                </div>
            </div>
        </div>
    `;
}

// ================= VIEW: PROFIL SAYA =================

// ================= TEMPORARY AVATAR STORAGE =================
let tempAvatarBase64 = "";

function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 1024 * 1024) { // 1MB Limit
        showAlertToast("danger", "Ukuran gambar terlalu besar! Maksimal 1MB.");
        event.target.value = "";
        return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
        tempAvatarBase64 = e.target.result;
        const preview = document.getElementById("profile-preview-img");
        if (preview) preview.src = tempAvatarBase64;
        showAlertToast("success", "Foto kustom berhasil diunggah!");
    };
    reader.readAsDataURL(file);
}

function selectPresetAvatar(url) {
    tempAvatarBase64 = url;
    const preview = document.getElementById("profile-preview-img");
    if (preview) preview.src = url;
    showAlertToast("info", "Preset avatar dipilih!");
}

function syncNameChange(username, oldName, newName, newTitle) {
    // 1. Karyawan Table
    const karyawanList = getData("karyawan");
    let karyawanChanged = false;
    karyawanList.forEach(k => {
        if (k.nama === oldName) {
            k.nama = newName;
            if (newTitle) k.jabatan = newTitle;
            karyawanChanged = true;
        }
    });
    if (karyawanChanged) {
        setData("karyawan", karyawanList);
    }

    // 2. Absensi Table
    const absensiList = getData("absensi");
    let absensiChanged = false;
    absensiList.forEach(a => {
        if (a.username === username || a.nama === oldName) {
            a.nama = newName;
            absensiChanged = true;
        }
    });
    if (absensiChanged) {
        setData("absensi", absensiList);
    }

    // 3. Tugas Table
    const tugasList = getData("tugas");
    let tugasChanged = false;
    tugasList.forEach(t => {
        if (t.nama === oldName) {
            t.nama = newName;
            tugasChanged = true;
        }
    });
    if (tugasChanged) {
        setData("tugas", tugasList);
    }
}

function updateUserProfile() {
    const user = checkAuth();
    if (!user) return;

    const newName = document.getElementById("edit-profile-name").value.trim();
    const newTitle = document.getElementById("edit-profile-title").value.trim();

    if (!newName) {
        showAlertToast("warning", "Nama tidak boleh kosong!");
        return;
    }

    const oldName = user.name;

    // Update active user object
    user.name = newName;
    user.title = newTitle;
    if (tempAvatarBase64) {
        user.avatar = tempAvatarBase64;
    }

    // Save to activeUser in localStorage
    localStorage.setItem("activeUser", JSON.stringify(user));

    // Save to users array database in localStorage
    const users = getData("users");
    const idx = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
    if (idx !== -1) {
        users[idx].name = newName;
        users[idx].title = newTitle;
        if (tempAvatarBase64) {
            users[idx].avatar = tempAvatarBase64;
        }
        setData("users", users);
    }

    // Sync name changes to all tables (karyawan, absensi, tugas)
    syncNameChange(user.username, oldName, newName, newTitle);

    showAlertToast("success", "Profil Anda berhasil diperbarui!");
    tempAvatarBase64 = "";
    displayUserInfo();
    routeChange(); // Re-render view
}

// ================= VIEW: PROFIL SAYA =================

function renderProfilView(container, user) {
    const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=113222&color=fff`;
    const currentAvatar = user.avatar || defaultAvatar;
    tempAvatarBase64 = ""; // Reset temporary cache

    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <!-- Left Side: Profile Card Preview -->
            <div class="card-premium p-6 rounded-2xl flex flex-col items-center justify-center space-y-6 text-center">
                <div class="relative group w-28 h-28">
                    <div class="w-28 h-28 rounded-3xl bg-emerald-50 dark:bg-slate-800 border-2 border-[#c5a059] overflow-hidden flex items-center justify-center shadow-lg">
                        <img id="profile-preview-img" src="${currentAvatar}" onerror="this.src='${defaultAvatar}'" class="w-full h-full object-cover">
                    </div>
                    <label for="edit-profile-avatar-file" class="absolute inset-0 bg-black/45 rounded-3xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-[10px] font-bold">
                        <i class="fa-solid fa-camera text-lg mb-1"></i>Ubah Foto
                    </label>
                </div>
                <div>
                    <h3 class="text-lg font-bold text-gray-800 dark:text-slate-100">${user.name}</h3>
                    <p class="text-xs text-[#c5a059] font-mono tracking-widest uppercase font-bold mt-1">${user.role}</p>
                    <p class="text-[10px] text-gray-400 mt-0.5">${user.title || "-"}</p>
                </div>

                <div class="w-full border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3 text-xs text-left">
                    <div class="flex justify-between py-1">
                        <span class="text-gray-400">Username</span>
                        <span class="font-mono text-gray-855 dark:text-slate-200 font-bold">${user.username}</span>
                    </div>
                    <div class="flex justify-between py-1">
                        <span class="text-gray-400">Status Akses</span>
                        <span class="text-emerald-600 font-bold flex items-center gap-1"><i class="fa-solid fa-circle-check text-[10px]"></i> Terverifikasi</span>
                    </div>
                </div>

                <button onclick="logout()" class="w-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-455 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2">
                    <i class="fa-solid fa-arrow-right-from-bracket"></i> Logout dari SIM
                </button>
            </div>

            <!-- Right Side: Edit Form -->
            <div class="lg:col-span-2 card-premium p-6 rounded-2xl space-y-6">
                <div>
                    <h2 class="text-lg font-bold tracking-tight">Sunting Profil Saya</h2>
                    <p class="text-xs text-gray-400">Ubah informasi pribadi dan foto profil Anda.</p>
                </div>

                <div class="space-y-4">
                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">Nama Lengkap</label>
                        <input type="text" id="edit-profile-name" value="${user.name}" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl px-4 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">Jabatan / Title</label>
                        <input type="text" id="edit-profile-title" value="${user.title || ''}" placeholder="e.g. Mandor Lapangan Utama" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl px-4 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">Foto Profil Kustom</label>
                        <div class="flex items-center gap-3">
                            <input type="file" id="edit-profile-avatar-file" accept="image/*" class="hidden" onchange="handleAvatarUpload(event)">
                            <button onclick="document.getElementById('edit-profile-avatar-file').click()" class="bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059]/10 dark:hover:bg-[#c5a059]/20 text-white dark:text-[#c5a059] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-2">
                                <i class="fa-solid fa-upload text-[#c5a059]"></i> Unggah Gambar Baru
                            </button>
                            <span class="text-[10px] text-gray-400">Format PNG/JPG, Maksimal 1MB</span>
                        </div>
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-2">Atau Pilih Preset Avatar</label>
                        <div class="grid grid-cols-6 gap-2">
                            ${[
            { name: 'Sprout', bg: '113222', fg: 'fff' },
            { name: 'Gold', bg: 'c5a059', fg: 'fff' },
            { name: 'Navy', bg: '0f172a', fg: 'fff' },
            { name: 'Mint', bg: '0f766e', fg: 'fff' },
            { name: 'Orchid', bg: '6d28d9', fg: 'fff' },
            { name: 'Amber', bg: 'b45309', fg: 'fff' }
        ].map(p => {
            const url = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=${p.bg}&color=${p.fg}&bold=true`;
            return `
                                    <button onclick="selectPresetAvatar('${url}')" class="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-[#c5a059] transition-all relative group flex items-center justify-center">
                                        <img src="${url}" class="w-full h-full object-cover">
                                        <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center"><i class="fa-solid fa-check text-[10px] text-white"></i></div>
                                    </button>
                                `;
        }).join("")}
                        </div>
                    </div>
                </div>

                <div class="flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 pt-4 mt-6">
                    <button onclick="routeChange()" class="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-gray-500 dark:text-slate-400 font-bold text-xs transition-all">Batal</button>
                    <button onclick="updateUserProfile()" class="px-5 py-2.5 rounded-xl bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059]/10 dark:hover:bg-[#c5a059]/20 text-white dark:text-[#c5a059] font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
                        <i class="fa-solid fa-floppy-disk text-[#c5a059]"></i> Simpan Perubahan
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ================= VIEW: PENGATURAN (Settings) =================

function changeSettingsPassword() {
    const user = checkAuth();
    if (!user) return;

    const oldP = document.getElementById("settings-old-pass").value.trim();
    const newP = document.getElementById("settings-new-pass").value.trim();
    const confP = document.getElementById("settings-confirm-pass").value.trim();

    if (!oldP || !newP || !confP) {
        showAlertToast("warning", "Semua kolom kata sandi harus diisi!");
        return;
    }

    if (newP !== confP) {
        showAlertToast("warning", "Konfirmasi kata sandi baru tidak cocok!");
        return;
    }

    // Retrieve active user from database
    const users = getData("users");
    const idx = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());

    if (idx === -1 || users[idx].password !== oldP) {
        showAlertToast("danger", "Kata sandi lama salah!");
        return;
    }

    // Update password
    users[idx].password = newP;
    setData("users", users);

    // Update activeUser
    user.password = newP;
    localStorage.setItem("activeUser", JSON.stringify(user));

    showAlertToast("success", "Kata sandi berhasil diubah!");

    // Clear inputs
    document.getElementById("settings-old-pass").value = "";
    document.getElementById("settings-new-pass").value = "";
    document.getElementById("settings-confirm-pass").value = "";
}

function changeSettingsUsername() {
    const user = checkAuth();
    if (!user) return;

    const newUsername = document.getElementById("settings-new-username").value.trim().toLowerCase();
    const currentPass = document.getElementById("settings-user-pass").value.trim();

    if (!newUsername || !currentPass) {
        showAlertToast("warning", "Semua kolom harus diisi!");
        return;
    }

    if (newUsername.length < 3) {
        showAlertToast("warning", "Username minimal 3 karakter!");
        return;
    }

    const users = getData("users");
    const idx = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());

    if (idx === -1 || users[idx].password !== currentPass) {
        showAlertToast("danger", "Kata sandi saat ini salah!");
        return;
    }

    const usernameExists = users.some((u, i) => i !== idx && u.username.toLowerCase() === newUsername);
    if (usernameExists) {
        showAlertToast("danger", "Username baru sudah digunakan!");
        return;
    }

    const oldUsername = user.username;

    // 1. Update in users database
    users[idx].username = newUsername;
    setData("users", users);

    // 2. Update activeUser in session
    user.username = newUsername;
    localStorage.setItem("activeUser", JSON.stringify(user));

    // 3. Sync username references in absensi
    const absensiList = getData("absensi");
    let absensiChanged = false;
    absensiList.forEach(a => {
        if ((a.username || "").toLowerCase() === oldUsername.toLowerCase()) {
            a.username = newUsername;
            absensiChanged = true;
        }
    });
    if (absensiChanged) {
        setData("absensi", absensiList);
    }

    // 4. Sync username references in panen (for Mandor)
    const panenList = getData("panen");
    let panenChanged = false;
    panenList.forEach(p => {
        if ((p.mandor || "").toLowerCase() === oldUsername.toLowerCase()) {
            p.mandor = newUsername;
            panenChanged = true;
        }
    });
    if (panenChanged) {
        setData("panen", panenList);
    }

    showAlertToast("success", "Username berhasil diubah!");

    // Clear inputs
    document.getElementById("settings-new-username").value = "";
    document.getElementById("settings-user-pass").value = "";

    // Refresh header/sidebar display & page
    displayUserInfo();
    renderPageView('#settings');
}

function resetDatabaseToSeeds() {
    if (confirm("Apakah Anda yakin ingin me-reset seluruh database ke kondisi awal? Semua data input baru akan dihapus.")) {
        localStorage.removeItem("db_version");
        initDatabase();
        showAlertToast("success", "Database berhasil di-reset! Memuat ulang halaman...");
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    }
}

function updatePrefCheckbox() {
    const emailVal = document.getElementById("pref-email").checked;
    const taskVal = document.getElementById("pref-task").checked;
    const stockVal = document.getElementById("pref-stock").checked;

    const prefs = { emailNotif: emailVal, taskNotif: taskVal, stockNotif: stockVal };
    localStorage.setItem("user_prefs", JSON.stringify(prefs));
    showAlertToast("info", "Preferensi notifikasi berhasil disimpan!");
}

function renderSettingsView(container, user) {
    const isDark = document.documentElement.classList.contains("dark");
    const isCollapsed = document.body.classList.contains("sidebar-collapsed");

    // Load preferences or default them
    const prefs = JSON.parse(localStorage.getItem("user_prefs") || '{"emailNotif":true,"taskNotif":true,"stockNotif":false}');

    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto font-sans">
            <!-- Left Side: Security Settings -->
            <div class="space-y-6">
                <!-- Change Password Card -->
                <div class="card-premium p-6 rounded-2xl space-y-6">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-key"></i></div>
                        <div>
                            <h2 class="text-base font-bold">Ganti Kata Sandi</h2>
                            <p class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Amankan akun Anda dengan mengganti kata sandi secara berkala.</p>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Kata Sandi Lama</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 text-xs"><i class="fa-solid fa-lock"></i></span>
                                <input type="password" id="settings-old-pass" placeholder="Masukkan kata sandi saat ini" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl pl-10 pr-10 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                                <span onclick="togglePasswordVisibility('settings-old-pass', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 dark:text-slate-500 text-sm cursor-pointer hover:text-gray-600 dark:hover:text-slate-350">
                                    <i class="fa-regular fa-eye"></i>
                                </span>
                            </div>
                        </div>

                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Kata Sandi Baru</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 text-xs"><i class="fa-solid fa-key"></i></span>
                                <input type="password" id="settings-new-pass" placeholder="Masukkan kata sandi baru" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl pl-10 pr-10 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                                <span onclick="togglePasswordVisibility('settings-new-pass', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 dark:text-slate-500 text-sm cursor-pointer hover:text-gray-600 dark:hover:text-slate-350">
                                    <i class="fa-regular fa-eye"></i>
                                </span>
                            </div>
                        </div>

                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Konfirmasi Kata Sandi Baru</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 text-xs"><i class="fa-solid fa-shield-halved"></i></span>
                                <input type="password" id="settings-confirm-pass" placeholder="Ulangi kata sandi baru" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl pl-10 pr-10 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                                <span onclick="togglePasswordVisibility('settings-confirm-pass', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 dark:text-slate-500 text-sm cursor-pointer hover:text-gray-600 dark:hover:text-slate-350">
                                    <i class="fa-regular fa-eye"></i>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                        <button onclick="changeSettingsPassword()" class="px-5 py-2.5 rounded-xl bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059]/10 dark:hover:bg-[#c5a059]/20 text-white dark:text-[#c5a059] font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
                            <i class="fa-solid fa-check"></i> Perbarui Kata Sandi
                        </button>
                    </div>
                </div>

                <!-- Change Username Card -->
                <div class="card-premium p-6 rounded-2xl space-y-6">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-user-gear"></i></div>
                        <div>
                            <h2 class="text-base font-bold">Ganti Username</h2>
                            <p class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Ubah nama unik ID/username untuk akses masuk Anda.</p>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Username Baru</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-450 dark:text-slate-500 text-sm"><i class="fa-regular fa-user"></i></span>
                                <input type="text" id="settings-new-username" placeholder="Masukkan username baru" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl pl-10 pr-4 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                            </div>
                        </div>

                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">Kata Sandi Saat Ini</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-450 dark:text-slate-500 text-sm"><i class="fa-solid fa-lock"></i></span>
                                <input type="password" id="settings-user-pass" placeholder="Masukkan kata sandi untuk verifikasi" class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs rounded-xl pl-10 pr-10 py-3 text-gray-700 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-[#1c4532]">
                                <span onclick="togglePasswordVisibility('settings-user-pass', this)" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-450 text-sm cursor-pointer hover:text-gray-600">
                                    <i class="fa-regular fa-eye"></i>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                        <button onclick="changeSettingsUsername()" class="px-5 py-2.5 rounded-xl bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059]/10 dark:hover:bg-[#c5a059]/20 text-white dark:text-[#c5a059] font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
                            <i class="fa-solid fa-check"></i> Perbarui Username
                        </button>
                    </div>
                </div>
            </div>

            <!-- Right Side: Preferences & System tools -->
            <div class="space-y-6">
                <!-- Preferences Card -->
                <div class="card-premium p-6 rounded-2xl space-y-6">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-sliders"></i></div>
                        <div>
                            <h2 class="text-base font-bold">Tampilan & Notifikasi</h2>
                            <p class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Atur preferensi tampilan dashboard dan sistem Anda.</p>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <!-- Theme Toggle Row -->
                        <div class="flex items-center justify-between py-1.5 border-b border-slate-50 dark:border-slate-800">
                            <div>
                                <span class="text-xs font-bold text-gray-800 dark:text-slate-100">Mode Gelap (Dark Mode)</span>
                                <p class="text-[10px] text-gray-400">Aktifkan tema gelap untuk kenyamanan mata.</p>
                            </div>
                            <button onclick="toggleTheme(); renderPageView('#settings');" class="px-3.5 py-1.5 rounded-lg text-[10px] font-bold ${isDark ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-350'} transition-all flex items-center gap-1">
                                <i class="${isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}"></i> ${isDark ? 'Gelap' : 'Terang'}
                            </button>
                        </div>

                        <!-- Sidebar Toggle Row -->
                        <div class="flex items-center justify-between py-1.5 border-b border-slate-50 dark:border-slate-800">
                            <div>
                                <span class="text-xs font-bold text-gray-800 dark:text-slate-100">Perkecil Menu Sidebar</span>
                                <p class="text-[10px] text-gray-400">Sembunyikan teks label untuk memperluas area kerja.</p>
                            </div>
                            <button onclick="toggleSidebarSize(); renderPageView('#settings');" class="px-3.5 py-1.5 rounded-lg text-[10px] font-bold ${isCollapsed ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-350'} transition-all flex items-center gap-1">
                                <i class="fa-solid fa-table-columns"></i> ${isCollapsed ? 'Minimalkan' : 'Penuh'}
                            </button>
                        </div>

                        <!-- Notification Settings -->
                        <div class="space-y-3">
                            <span class="block text-[10px] font-bold text-gray-450 dark:text-slate-500 uppercase tracking-wider mb-2">Simulasi Pengaturan Notifikasi</span>
                            
                            <label class="flex items-start gap-3 cursor-pointer py-1">
                                <input type="checkbox" id="pref-email" ${prefs.emailNotif ? 'checked' : ''} onchange="updatePrefCheckbox()" class="mt-1 w-4 h-4 text-emerald-655 bg-slate-100 border-slate-300 rounded focus:ring-emerald-500">
                                <div>
                                    <span class="text-xs font-semibold text-gray-700 dark:text-slate-200">Notifikasi Laporan Bulanan via Email</span>
                                    <p class="text-[9px] text-gray-400">Kirim rangkuman produksi kelapa sawit & keuangan ke email terdaftar.</p>
                                </div>
                            </label>

                            <label class="flex items-start gap-3 cursor-pointer py-1">
                                <input type="checkbox" id="pref-task" ${prefs.taskNotif ? 'checked' : ''} onchange="updatePrefCheckbox()" class="mt-1 w-4 h-4 text-emerald-655 bg-slate-100 border-slate-300 rounded focus:ring-emerald-500">
                                <div>
                                    <span class="text-xs font-semibold text-gray-700 dark:text-slate-200">Notifikasi Pembagian Tugas</span>
                                    <p class="text-[9px] text-gray-400">Kirim alert instan ketika mandor membagikan tugas lapangan baru.</p>
                                </div>
                            </label>

                            <label class="flex items-start gap-3 cursor-pointer py-1">
                                <input type="checkbox" id="pref-stock" ${prefs.stockNotif ? 'checked' : ''} onchange="updatePrefCheckbox()" class="mt-1 w-4 h-4 text-emerald-655 bg-slate-100 border-slate-300 rounded focus:ring-emerald-500">
                                <div>
                                    <span class="text-xs font-semibold text-gray-700 dark:text-slate-200">Peringatan Kritis Stok Gudang</span>
                                    <p class="text-[9px] text-gray-400">Tampilkan notifikasi darurat jika persediaan pupuk/alat berada di bawah batas minimum.</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Danger Zone / Developer Tools -->
                ${user.role === "Admin" ? `
                <div class="card-premium p-6 rounded-2xl space-y-4 border-l-4 border-rose-500 font-sans">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center text-sm shadow-inner"><i class="fa-solid fa-circle-exclamation"></i></div>
                        <div>
                            <h2 class="text-base font-bold text-rose-500">Zona Bahaya / Pengembang</h2>
                            <p class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">Perkakas untuk keperluan demonstrasi atau pengujian sistem.</p>
                        </div>
                    </div>

                    <p class="text-xs text-gray-500">Jika Anda melakukan banyak perubahan data dan ingin mengembalikannya ke kondisi bawaan pabrik, Anda dapat melakukan reset total di bawah ini.</p>

                    <button onclick="resetDatabaseToSeeds()" class="w-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-455 font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                        <i class="fa-solid fa-rotate-left"></i> Reset Seluruh Database Ke Awal
                    </button>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}

// ================= VIEW: PEMBAGIAN TUGAS (Mandor) =================

function renderTugasView(container, user) {
    const list = getData("tugas");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(t => t.nama.toLowerCase().includes(query) || t.tugas.toLowerCase().includes(query));

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Pembagian Tugas Lapangan</h2>
                <p class="text-xs text-gray-400">Delegasi pekerjaan kepada buruh tani perkebunan.</p>
            </div>
            <button onclick="openTugasModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-clipboard-list text-[#c5a059]"></i> Bagikan Tugas Baru
            </button>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="tugas-search" value="${gridState.search}" oninput="searchTugas(this.value)" placeholder="Cari nama pekerja..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Nama Pekerja</th>
                            <th class="px-4 py-3">Tugas</th>
                            <th class="px-4 py-3">Target</th>
                            <th class="px-4 py-3">Status</th>
                            <th class="px-4 py-3 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${filtered.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada penugasan hari ini.</td></tr>' : ''}
                        ${filtered.map((t, idx) => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 text-gray-500 font-mono">${t.tanggal}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${t.nama}</td>
                                <td class="px-4 py-3 text-gray-500">${t.tugas}</td>
                                <td class="px-4 py-3 text-gray-500">${t.target}</td>
                                <td class="px-4 py-3"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${t.status === 'SELESAI' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}">${t.status}</span></td>
                                <td class="px-4 py-3 text-center whitespace-nowrap">
                                    ${t.status !== 'SELESAI' ? `<button onclick="completeTugas(${idx})" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-circle-check"></i> Selesai</button>` : '<span class="text-gray-400 text-xs">Done</span>'}
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function searchTugas(val) {
    gridState.search = val;
    renderTugasView(document.getElementById("main-content"), checkAuth());
}

function openTugasModal() {
    const workers = getData("karyawan").filter(e => e.bagian === "Lapangan");
    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">Bagikan Tugas Baru</h3>
            <form onsubmit="saveTugas(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Pilih Pekerja</label>
                    <select id="t-nama" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold">
                        ${workers.map(w => `<option value="${w.nama}">${w.nama} (${w.jabatan})</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Detail Tugas / Aktivitas</label>
                    <input type="text" id="t-tugas" placeholder="e.g. Panen Sektor 2 Lahan Utama" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Volume Target</label>
                    <input type="text" id="t-target" placeholder="e.g. 1.2 Ton" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Bagikan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveTugas(e) {
    e.preventDefault();
    const list = getData("tugas");
    list.unshift({
        tanggal: new Date().toISOString().split("T")[0],
        nama: document.getElementById("t-nama").value,
        tugas: document.getElementById("t-tugas").value,
        target: document.getElementById("t-target").value,
        status: "PROSES"
    });
    setData("tugas", list);
    showAlertToast("success", "Tugas baru didelegasikan ke pekerja!");
    closeModal();
    renderTugasView(document.getElementById("main-content"), checkAuth());
}

function completeTugas(idx) {
    const list = getData("tugas");
    list[idx].status = "SELESAI";
    setData("tugas", list);
    showAlertToast("success", "Tugas selesai dikerjakan!");
    renderTugasView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: TARGET HARIAN (Mandor) =================

function renderTargetView(container, user) {
    const list = getData("target");
    const listP = getData("panen");

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Kelola Target Harian</h2>
                <p class="text-xs text-gray-400">Atur kuota hasil bumi harian perkebunan.</p>
            </div>
            <button onclick="openTargetModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-bullseye text-[#c5a059]"></i> Pasang Target Baru
            </button>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${list.length === 0 ? '<div class="py-6 text-center text-gray-400 col-span-2 font-semibold text-xs">Belum ada target harian terpasang.</div>' : ''}
                ${list.map((t, idx) => {
        const targetDate = t.tanggal;
        const komoditas = t.komoditas;
        const totalPanenKg = listP
            .filter(p => p.status === 'VERIFIED' && p.komoditas === komoditas && p.waktu.startsWith(targetDate))
            .reduce((sum, p) => sum + (parseFloat(p.berat) || 0), 0);

        const totalPanenTon = totalPanenKg / 1000;
        const targetVolumeTon = parseFloat(t.volume) || 1;
        const progressPct = Math.min(100, Math.round((totalPanenTon / targetVolumeTon) * 100)) || 0;

        return `
                        <div class="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 relative space-y-4">
                            <div>
                                <div class="flex justify-between items-center text-xs font-bold text-gray-400">
                                    <span class="font-mono">${t.tanggal}</span>
                                    <span class="text-[#c5a059] uppercase">${t.komoditas}</span>
                                </div>
                                <h4 class="text-lg font-bold text-gray-800 dark:text-slate-100 mt-2">${totalPanenTon.toFixed(2)} Ton / ${t.volume}</h4>
                            </div>
                            <div class="space-y-1">
                                <div class="flex justify-between text-[10px] font-bold text-gray-400">
                                    <span>Progress Pencapaian</span>
                                    <span>${progressPct}%</span>
                                </div>
                                <div class="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                                    <div class="bg-[#1c4532] dark:bg-[#c5a059] h-2 rounded-full" style="width: ${progressPct}%"></div>
                                </div>
                            </div>
                            <div class="flex justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] font-bold">
                                <button onclick="openTargetModal(${idx})" class="text-emerald-600 hover:text-emerald-700"><i class="fa-solid fa-pen"></i> Sunting Target</button>
                                <button onclick="deleteTarget(${idx})" class="text-rose-500 hover:text-rose-700"><i class="fa-solid fa-trash"></i> Hapus</button>
                            </div>
                        </div>
                    `;
    }).join("")}
            </div>
        </div>
    `;
}

function openTargetModal(existingIndex = "") {
    const list = getData("target");
    const t = existingIndex !== "" ? list[existingIndex] : { tanggal: new Date().toISOString().split("T")[0], komoditas: "Kelapa Sawit", volume: "10.0 Ton" };

    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">${existingIndex !== "" ? 'Sunting Target Harian' : 'Buat Target Harian Baru'}</h3>
            <form onsubmit="saveTarget(event, '${existingIndex}')" class="space-y-4 font-semibold text-xs text-gray-500 dark:text-slate-400">
                <div>
                    <label class="block mb-1.5">Tanggal Target</label>
                    <input type="date" id="t-tanggal" value="${t.tanggal}" required class="w-full bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white font-bold">
                </div>
                <div>
                    <label class="block mb-1.5">Komoditas</label>
                    <select id="t-komoditas" class="w-full bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-700 dark:text-white">
                        <option value="Kelapa Sawit" ${t.komoditas === 'Kelapa Sawit' ? 'selected' : ''}>Kelapa Sawit</option>
                        <option value="Karet" ${t.komoditas === 'Karet' ? 'selected' : ''}>Karet</option>
                    </select>
                </div>
                <div>
                    <label class="block mb-1.5">Target Volume (Ton)</label>
                    <input type="number" step="0.1" id="t-volume" value="${parseFloat(t.volume) || ''}" placeholder="e.g. 10.0" required class="w-full bg-slate-50 dark:bg-slate-855 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white font-bold">
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveTarget(e, existingIndex) {
    e.preventDefault();
    const list = getData("target");

    const volVal = parseFloat(document.getElementById("t-volume").value) || 0;
    const t = {
        tanggal: document.getElementById("t-tanggal").value,
        komoditas: document.getElementById("t-komoditas").value,
        volume: volVal.toFixed(1) + " Ton",
        tercapai: "0.0 Ton",
        progress: 0
    };

    if (existingIndex !== "") {
        list[existingIndex] = t;
    } else {
        list.unshift(t);
    }
    setData("target", list);
    showAlertToast("success", "Target harian berhasil disimpan!");
    closeModal();
    renderTargetView(document.getElementById("main-content"), checkAuth());
}

function deleteTarget(idx) {
    if (!confirm("Hapus target harian ini?")) return;
    const list = getData("target");
    list.splice(idx, 1);
    setData("target", list);
    showAlertToast("success", "Target harian berhasil dihapus.");
    renderTargetView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: INPUT HASIL PANEN & RIWAYAT PANEN (Mandor) =================

function renderPanenView(container, user) {
    const lands = getData("lahan");
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-tractor text-[#c5a059] mr-2"></i> Input Hasil Panen Baru</h2>
            <form onsubmit="savePanen(event)" class="space-y-4 text-xs font-semibold">
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Pilih Blok Lahan</label>
                    <select id="p-blok" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 font-bold">
                        ${lands.map(l => `<option value="${l.kode}">${l.kode} - ${l.nama}</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Komoditas</label>
                    <select id="p-komoditas" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 font-bold">
                        <option>Kelapa Sawit</option>
                        <option>Karet</option>
                    </select>
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Berat Timbangan Hasil (KG)</label>
                    <input type="number" id="p-berat" placeholder="e.g. 1500" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-800 dark:text-white">
                </div>
                <button type="submit" class="w-full bg-[#1c4532] text-white font-bold py-3 rounded-xl border-b-2 border-[#c5a059] hover:bg-[#25523c] transition-all">
                    Simpan Hasil Panen & Laporkan
                </button>
            </form>
        </div>
    `;
}

function savePanen(e) {
    e.preventDefault();
    const list = getData("panen");
    const p = {
        waktu: new Date().toISOString().replace("T", " ").substring(0, 16),
        blok: document.getElementById("p-blok").value,
        komoditas: document.getElementById("p-komoditas").value,
        berat: parseFloat(document.getElementById("p-berat").value) || 0,
        status: "PENDING",
        mandor: checkAuth().username
    };
    list.unshift(p);
    setData("panen", list);
    showAlertToast("success", "Hasil panen berhasil diinput! Menunggu verifikasi admin.");
    window.location.hash = "#riwayat-panen";
}

function renderRiwayatPanenView(container, user) {
    const list = getData("panen");
    const query = gridState.search.toLowerCase();

    let filtered = list;
    if (user.role === "Mandor") {
        filtered = list.filter(p => p.mandor === user.username);
    }
    filtered = filtered.filter(p => p.blok.toLowerCase().includes(query) || p.komoditas.toLowerCase().includes(query) || p.status.toLowerCase().includes(query));

    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Riwayat Hasil Panen</h2>
                <p class="text-xs text-gray-400">Log hasil timbangan panen per blok.</p>
            </div>
            ${user.role === "Admin" ? `
                <button onclick="exportToCSV('panen', 'panen_export.csv')" class="bg-white border dark:bg-slate-850 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm hover:bg-slate-50 flex items-center gap-1.5">
                    <i class="fa-solid fa-file-csv text-sm"></i> Export Excel
                </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="panen-search" value="${gridState.search}" oninput="searchPanen(this.value)" placeholder="Cari blok..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Waktu</th>
                            <th class="px-4 py-3">Blok Lahan</th>
                            <th class="px-4 py-3">Komoditas</th>
                            <th class="px-4 py-3 text-right">Berat (KG)</th>
                            <th class="px-4 py-3">Status</th>
                            ${user.role === "Admin" || user.role === "Mandor" ? '<th class="px-4 py-3 text-center">Aksi</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Belum ada riwayat logs.</td></tr>' : ''}
                        ${paginated.map(p => {
        const sc = p.status === "VERIFIED" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450";
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${p.waktu}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${p.blok}</td>
                                    <td class="px-4 py-3">${p.komoditas}</td>
                                    <td class="px-4 py-3 text-right font-bold text-gray-800 dark:text-slate-200">${p.berat} Kg</td>
                                    <td class="px-4 py-3"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${sc}">${p.status}</span></td>
                                    ${user.role === "Admin" || user.role === "Mandor" ? `
                                        <td class="px-4 py-3 text-center whitespace-nowrap space-x-1">
                                            ${p.status !== 'VERIFIED' ? `<button onclick="verifyPanen('${p.waktu}', '${p.blok}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-circle-check"></i> Verifikasi</button>` : ''}
                                            <button onclick="deletePanen('${p.waktu}', '${p.blok}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                        </td>
                                    ` : ''}
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>
            
            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="riwayat-panen-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "riwayat-panen-pag", "changePageRiwayatPanen");
}

function searchPanen(val) {
    gridState.search = val;
    gridState.page = 1;
    renderRiwayatPanenView(document.getElementById("main-content"), checkAuth());
}

function changePageRiwayatPanen(page) {
    gridState.page = page;
    renderRiwayatPanenView(document.getElementById("main-content"), checkAuth());
}

function verifyPanen(waktu, blok) {
    const list = getData("panen");
    const idx = list.findIndex(p => p.waktu === waktu && p.blok === blok);
    if (idx !== -1) {
        list[idx].status = "VERIFIED";
        setData("panen", list);
        showAlertToast("success", "Capaian panen berhasil terverifikasi!");
        renderRiwayatPanenView(document.getElementById("main-content"), checkAuth());
    }
}

function deletePanen(waktu, blok) {
    if (!confirm("Hapus log panen ini?")) return;
    const list = getData("panen");
    const filtered = list.filter(p => !(p.waktu === waktu && p.blok === blok));
    setData("panen", filtered);
    showAlertToast("success", "Log panen berhasil dihapus.");
    renderRiwayatPanenView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: STOK GUDANG & BARANG MASUK (Staff Gudang) =================

function renderGudangView(container, user) {
    const list = getData("gudang");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(g => g.nama.toLowerCase().includes(query) || g.kategori.toLowerCase().includes(query) || g.kode.toLowerCase().includes(query));
    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Persediaan Logistik & Gudang</h2>
                <p class="text-xs text-gray-400">Monitoring level ketersediaan pupuk, pestisida, dan perkakas.</p>
            </div>
            ${user.role !== "Manajer" ? `
                <button onclick="openGudangModal()" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                    <i class="fa-solid fa-circle-plus text-sm text-[#c5a059]"></i> Registrasi Barang
                </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="gudang-search" value="${gridState.search}" oninput="searchGudang(this.value)" placeholder="Cari nama barang..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Kode</th>
                            <th class="px-4 py-3">Nama Item</th>
                            <th class="px-4 py-3">Kategori</th>
                            <th class="px-4 py-3 text-right">Stok Kuantitas</th>
                            <th class="px-4 py-3">Status</th>
                            ${user.role !== "Manajer" ? '<th class="px-4 py-3 text-center">Aksi</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada item terdaftar.</td></tr>' : ''}
                        ${paginated.map(g => {
        const sc = g.status === "AMAN" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450" : "bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450";
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${g.kode}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${g.nama}</td>
                                    <td class="px-4 py-3 text-gray-400 font-normal uppercase tracking-wider">${g.kategori}</td>
                                    <td class="px-4 py-3 text-right font-bold text-gray-800 dark:text-slate-200">${g.stok.toLocaleString("id-ID")} ${g.satuan}</td>
                                    <td class="px-4 py-3"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${sc}">${g.status}</span></td>
                                    ${user.role !== "Manajer" ? `
                                        <td class="px-4 py-3 text-center whitespace-nowrap space-x-1">
                                            <button onclick="openGudangModal('${g.kode}')" class="px-2 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
                                            <button onclick="deleteGudang('${g.kode}')" class="px-2 py-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-450 hover:bg-rose-100 text-[10px]"><i class="fa-solid fa-trash-can"></i> Hapus</button>
                                        </td>
                                    ` : ''}
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="gudang-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "gudang-pag", "changePageGudang");
}

function searchGudang(val) {
    gridState.search = val;
    gridState.page = 1;
    renderGudangView(document.getElementById("main-content"), checkAuth());
}

function changePageGudang(page) {
    gridState.page = page;
    renderGudangView(document.getElementById("main-content"), checkAuth());
}

function openGudangModal(kode = "") {
    const list = getData("gudang");
    const g = list.find(item => item.kode === kode) || { kode: `BRG-${Math.floor(100 + Math.random() * 900)}`, nama: "", kategori: "Fertilizer", stok: 100, satuan: "Kg", status: "AMAN" };

    const modalHtml = `
        <div class="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto m-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 font-display">${kode ? 'Ubah Data Barang' : 'Registrasi Barang Baru'}</h3>
            <form onsubmit="saveGudang(event, '${kode}')" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Kode Barang</label>
                    <input type="text" id="g-kode" value="${g.kode}" readonly class="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-500 font-mono">
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Nama Barang</label>
                    <input type="text" id="g-nama" value="${g.nama}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Kategori</label>
                        <select id="g-kategori" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs">
                            <option value="Fertilizer" ${g.kategori === 'Fertilizer' ? 'selected' : ''}>Fertilizer</option>
                            <option value="Tools" ${g.kategori === 'Tools' ? 'selected' : ''}>Tools</option>
                            <option value="Seeds" ${g.kategori === 'Seeds' ? 'selected' : ''}>Seeds</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Satuan</label>
                        <input type="text" id="g-satuan" value="${g.satuan}" placeholder="e.g. Kg, Unit" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs text-gray-700 dark:text-white">
                    </div>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-500 dark:text-slate-400 mb-1.5">Stok Saat Ini</label>
                    <input type="number" id="g-stok" value="${g.stok}" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs font-bold text-gray-800 dark:text-white">
                </div>
                <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <button type="button" onclick="closeModal()" class="flex-1 bg-slate-100 dark:bg-slate-800 text-gray-600 dark:text-slate-400 font-bold text-xs py-3 rounded-xl">Batal</button>
                    <button type="submit" class="flex-1 bg-[#1c4532] text-white font-bold text-xs py-3 rounded-xl border-b-2 border-[#c5a059]">Simpan</button>
                </div>
            </form>
            <button onclick="closeModal()" class="absolute top-6 right-6 text-gray-400 hover:text-gray-600"><i class="fa-solid fa-xmark text-lg"></i></button>
        </div>
    `;
    showModal(modalHtml);
}

function saveGudang(e, existingKode) {
    e.preventDefault();
    const list = getData("gudang");
    const stok = parseInt(document.getElementById("g-stok").value) || 0;

    const g = {
        kode: document.getElementById("g-kode").value,
        nama: document.getElementById("g-nama").value,
        kategori: document.getElementById("g-kategori").value,
        stok: stok,
        satuan: document.getElementById("g-satuan").value,
        status: stok <= 20 ? "KRITIS" : "AMAN"
    };

    if (existingKode) {
        const idx = list.findIndex(item => item.kode === existingKode);
        list[idx] = g;
        showAlertToast("success", "Informasi barang diubah!");
    } else {
        list.push(g);
        showAlertToast("success", "Barang baru terdaftar dalam gudang!");
    }
    setData("gudang", list);
    closeModal();
    renderGudangView(document.getElementById("main-content"), checkAuth());
}

function deleteGudang(kode) {
    if (!confirm("Hapus item barang ini dari gudang?")) return;
    const list = getData("gudang");
    const filtered = list.filter(item => item.kode !== kode);
    setData("gudang", filtered);
    showAlertToast("success", "Barang berhasil dihapus.");
    renderGudangView(document.getElementById("main-content"), checkAuth());
}

function renderBarangMasukView(container, user) {
    const list = getData("gudang");
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-file-import text-[#c5a059] mr-2"></i> Input Barang Masuk (Restock)</h2>
            <form onsubmit="saveBarangMasuk(event)" class="space-y-4 text-xs font-semibold">
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Pilih Barang</label>
                    <select id="bm-kode" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 font-bold">
                        ${list.map(item => `<option value="${item.kode}">${item.kode} - ${item.nama}</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Jumlah Kuantitas Tambahan</label>
                    <input type="number" id="bm-jumlah" placeholder="e.g. 500" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-800 dark:text-white">
                </div>
                <button type="submit" class="w-full bg-[#1c4532] text-white font-bold py-3 rounded-xl border-b-2 border-[#c5a059] hover:bg-[#25523c] transition-all">
                    Tambahkan Stok Barang
                </button>
            </form>
        </div>
    `;
}

function saveBarangMasuk(e) {
    e.preventDefault();
    const list = getData("gudang");
    const kode = document.getElementById("bm-kode").value;
    const addVal = parseInt(document.getElementById("bm-jumlah").value) || 0;

    const idx = list.findIndex(item => item.kode === kode);
    if (idx !== -1) {
        list[idx].stok += addVal;
        list[idx].status = list[idx].stok <= 20 ? "KRITIS" : "AMAN";
        setData("gudang", list);

        // Record history
        const activeUser = checkAuth();
        const riwayat = getData("riwayat_barang_masuk");
        const now = new Date();
        const formatTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        riwayat.unshift({
            tanggal: formatTime,
            kode: kode,
            nama: list[idx].nama,
            jumlah: addVal,
            satuan: list[idx].satuan,
            pic: activeUser ? activeUser.name : "System User"
        });
        setData("riwayat_barang_masuk", riwayat);

        showAlertToast("success", `Stok ${list[idx].nama} berhasil ditambahkan sebanyak ${addVal} ${list[idx].satuan}!`);
        window.location.hash = "#gudang";
    }
}

function renderBarangKeluarView(container, user) {
    const list = getData("gudang");
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-file-export text-rose-500 mr-2"></i> Input Barang Keluar (Penggunaan)</h2>
            <form onsubmit="saveBarangKeluar(event)" class="space-y-4 text-xs font-semibold">
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Pilih Barang</label>
                    <select id="bk-kode" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 font-bold">
                        ${list.map(item => `<option value="${item.kode}">${item.kode} - ${item.nama} (Stok: ${item.stok} ${item.satuan})</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Jumlah Kuantitas Keluar</label>
                    <input type="number" id="bk-jumlah" placeholder="e.g. 50" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-800 dark:text-white">
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Nama Penerima / Unit</label>
                    <input type="text" id="bk-penerima" placeholder="e.g. Dio Tri Firnanda (Lapangan)" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-800 dark:text-white">
                </div>
                <button type="submit" class="w-full bg-rose-600 text-white font-bold py-3 rounded-xl border-b-2 border-rose-700 hover:bg-rose-700 transition-all">
                    Keluarkan Barang dari Gudang
                </button>
            </form>
        </div>
    `;
}

function saveBarangKeluar(e) {
    e.preventDefault();
    const list = getData("gudang");
    const kode = document.getElementById("bk-kode").value;
    const subVal = parseInt(document.getElementById("bk-jumlah").value) || 0;
    const penerima = document.getElementById("bk-penerima").value.trim();

    const idx = list.findIndex(item => item.kode === kode);
    if (idx !== -1) {
        if (list[idx].stok < subVal) {
            showAlertToast("danger", `Stok tidak mencukupi! Ketersediaan saat ini hanya ${list[idx].stok} ${list[idx].satuan}.`);
            return;
        }

        // Decrease stock
        list[idx].stok -= subVal;
        list[idx].status = list[idx].stok <= 20 ? "KRITIS" : "AMAN";
        setData("gudang", list);

        // Record history
        const activeUser = checkAuth();
        const riwayat = getData("riwayat_barang_keluar");
        const now = new Date();
        const formatTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        riwayat.unshift({
            tanggal: formatTime,
            kode: kode,
            nama: list[idx].nama,
            jumlah: subVal,
            satuan: list[idx].satuan,
            penerima: penerima,
            pic: activeUser ? activeUser.name : "System User"
        });
        setData("riwayat_barang_keluar", riwayat);

        showAlertToast("success", `Stok ${list[idx].nama} berhasil dikurangi sebanyak ${subVal} ${list[idx].satuan}!`);
        window.location.hash = "#gudang";
    }
}

function renderRiwayatBarangMasukView(container, user) {
    const list = getData("riwayat_barang_masuk");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(r => r.nama.toLowerCase().includes(query) || r.kode.toLowerCase().includes(query));
    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Riwayat Barang Masuk</h2>
                <p class="text-xs text-gray-400">Log penambahan persediaan dan restock barang gudang.</p>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="bm-hist-search" value="${gridState.search}" oninput="searchRiwayatMasuk(this.value)" placeholder="Cari nama barang..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs font-semibold">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Kode</th>
                            <th class="px-4 py-3">Nama Barang</th>
                            <th class="px-4 py-3 text-right">Kuantitas</th>
                            <th class="px-4 py-3">Penanggung Jawab (PIC)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="5" class="px-4 py-4 text-center text-gray-400 font-normal">Tidak ada riwayat masuk.</td></tr>' : ''}
                        ${paginated.map(r => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 text-gray-500 font-mono">${r.tanggal}</td>
                                <td class="px-4 py-3 text-gray-500 font-mono">${r.kode}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${r.nama}</td>
                                <td class="px-4 py-3 text-right text-emerald-600 font-bold">+${r.jumlah.toLocaleString("id-ID")} ${r.satuan}</td>
                                <td class="px-4 py-3 text-gray-700 dark:text-slate-350">${r.pic}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="riwayat-bm-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "riwayat-bm-pag", "changePageRiwayatMasuk");
}

function searchRiwayatMasuk(val) {
    gridState.search = val;
    gridState.page = 1;
    renderRiwayatBarangMasukView(document.getElementById("main-content"), checkAuth());
}

function changePageRiwayatMasuk(page) {
    gridState.page = page;
    renderRiwayatBarangMasukView(document.getElementById("main-content"), checkAuth());
}

function renderRiwayatBarangKeluarView(container, user) {
    const list = getData("riwayat_barang_keluar");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(r => r.nama.toLowerCase().includes(query) || r.kode.toLowerCase().includes(query));
    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Riwayat Barang Keluar</h2>
                <p class="text-xs text-gray-400">Log pengambilan, pendistribusian, dan penggunaan barang gudang.</p>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="bk-hist-search" value="${gridState.search}" oninput="searchRiwayatKeluar(this.value)" placeholder="Cari nama barang..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs font-semibold">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Kode</th>
                            <th class="px-4 py-3">Nama Barang</th>
                            <th class="px-4 py-3 text-right">Kuantitas</th>
                            <th class="px-4 py-3">Penerima</th>
                            <th class="px-4 py-3">PIC Gudang</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400 font-normal">Tidak ada riwayat keluar.</td></tr>' : ''}
                        ${paginated.map(r => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 text-gray-500 font-mono">${r.tanggal}</td>
                                <td class="px-4 py-3 text-gray-500 font-mono">${r.kode}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${r.nama}</td>
                                <td class="px-4 py-3 text-right text-rose-600 font-bold">-${r.jumlah.toLocaleString("id-ID")} ${r.satuan}</td>
                                <td class="px-4 py-3 text-gray-700 dark:text-slate-350">${r.penerima}</td>
                                <td class="px-4 py-3 text-gray-700 dark:text-slate-350">${r.pic}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="riwayat-bk-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "riwayat-bk-pag", "changePageRiwayatKeluar");
}

function searchRiwayatKeluar(val) {
    gridState.search = val;
    gridState.page = 1;
    renderRiwayatBarangKeluarView(document.getElementById("main-content"), checkAuth());
}

function changePageRiwayatKeluar(page) {
    gridState.page = page;
    renderRiwayatBarangKeluarView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: DISTRIBUSI & RIWAYAT (Staff Gudang) =================

function renderDistribusiView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-truck-fast text-[#c5a059] mr-2"></i> Buat Pengiriman Distribusi Baru</h2>
            <form onsubmit="saveDistribusi(event)" class="space-y-4 text-xs font-semibold">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-500 dark:text-slate-400 mb-1.5">No Kendaraan (Truck)</label>
                        <input type="text" id="d-truck" value="TRK-A103" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-gray-800 dark:text-white font-bold">
                    </div>
                    <div>
                        <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Nama Sopir / Driver</label>
                        <input type="text" id="d-driver" required placeholder="e.g. Mulyono" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-gray-800 dark:text-white">
                    </div>
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Komoditas Yang Dikirim</label>
                    <select id="d-komoditas" class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 font-bold">
                        <option>Kelapa Sawit</option>
                        <option>Karet</option>
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Volume Muatan</label>
                        <input type="text" id="d-volume" placeholder="e.g. 10.5 Ton" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2">
                    </div>
                    <div>
                        <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Destinasi / Tujuan</label>
                        <input type="text" id="d-tujuan" placeholder="e.g. Pabrik Kelapa Sawit" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2">
                    </div>
                </div>
                <button type="submit" class="w-full bg-[#1c4532] text-white font-bold py-3 rounded-xl border-b-2 border-[#c5a059] hover:bg-[#25523c] transition-all">
                    Daftarkan Pengiriman Kendaraan
                </button>
            </form>
        </div>
    `;
}

function saveDistribusi(e) {
    e.preventDefault();
    const list = getData("distribusi");
    list.unshift({
        kode: `#TRX-${Math.floor(8000 + Math.random() * 1999)}`,
        kendaraan: document.getElementById("d-truck").value,
        driver: document.getElementById("d-driver").value,
        tujuan: document.getElementById("d-tujuan").value,
        volume: document.getElementById("d-volume").value,
        komoditas: document.getElementById("d-komoditas").value,
        status: "DIKEMAS"
    });
    setData("distribusi", list);
    showAlertToast("success", "Pengiriman berhasil dijadwalkan!");
    window.location.hash = "#riwayat-distribusi";
}

function renderRiwayatDistribusiView(container, user) {
    const list = getData("distribusi");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(d => d.kode.toLowerCase().includes(query) || d.driver.toLowerCase().includes(query) || d.tujuan.toLowerCase().includes(query) || d.status.toLowerCase().includes(query));
    const paginated = paginate(filtered, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Log Pengiriman & Distribusi</h2>
                <p class="text-xs text-gray-400">Daftar rekaman pengiriman cargo perkebunan.</p>
            </div>
            ${user.role === "Admin" ? `
                <button onclick="exportToCSV('distribusi', 'distribusi_export.csv')" class="bg-white border dark:bg-slate-850 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm hover:bg-slate-50 flex items-center gap-1.5">
                    <i class="fa-solid fa-file-csv text-sm"></i> Export Excel
                </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="distribusi-search" value="${gridState.search}" oninput="searchDistribusi(this.value)" placeholder="Cari driver..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Kode</th>
                            <th class="px-4 py-3">Kendaraan</th>
                            <th class="px-4 py-3">Driver</th>
                            <th class="px-4 py-3">Komoditas & Volume</th>
                            <th class="px-4 py-3">Tujuan</th>
                            <th class="px-4 py-3">Status</th>
                            ${user.role !== "Manajer" ? '<th class="px-4 py-3 text-center">Aksi</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="7" class="px-4 py-4 text-center text-gray-400">Tidak ada pengiriman.</td></tr>' : ''}
                        ${paginated.map((d, idx) => {
        const sc = d.status === "SAMPAI" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450" : d.status === "DIJALAN" ? "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-450" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-450";
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${d.kode}</td>
                                    <td class="px-4 py-3 font-mono font-bold text-gray-800 dark:text-slate-100">${d.kendaraan}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${d.driver}</td>
                                    <td class="px-4 py-3">
                                        <div class="font-bold">${d.komoditas}</div>
                                        <div class="text-[10px] text-gray-400 font-normal">${d.volume}</div>
                                    </td>
                                    <td class="px-4 py-3 text-gray-500">${d.tujuan}</td>
                                    <td class="px-4 py-3"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${sc}">${d.status}</span></td>
                                    ${user.role !== "Manajer" ? `
                                        <td class="px-4 py-3 text-center whitespace-nowrap space-x-1">
                                            ${d.status === 'DIKEMAS' ? `<button onclick="updateDistStatus('${d.kode}', 'DIJALAN')" class="px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-[10px]"><i class="fa-solid fa-truck"></i> Kirim</button>` : ''}
                                            ${d.status === 'DIJALAN' ? `<button onclick="updateDistStatus('${d.kode}', 'SAMPAI')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-[10px]"><i class="fa-solid fa-box"></i> Sampai</button>` : ''}
                                            <button onclick="deleteDistribusi('${d.kode}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-[10px]"><i class="fa-solid fa-trash"></i></button>
                                        </td>
                                    ` : ''}
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="riwayat-dist-pag"></div>
        </div>
    `;
    renderPaginationControls(filtered.length, "riwayat-dist-pag", "changePageRiwayatDist");
}

function searchDistribusi(val) {
    gridState.search = val;
    gridState.page = 1;
    renderRiwayatDistribusiView(document.getElementById("main-content"), checkAuth());
}

function changePageRiwayatDist(page) {
    gridState.page = page;
    renderRiwayatDistribusiView(document.getElementById("main-content"), checkAuth());
}

function updateDistStatus(kode, newStatus) {
    const list = getData("distribusi");
    const idx = list.findIndex(d => d.kode === kode);
    if (idx !== -1) {
        list[idx].status = newStatus;
        setData("distribusi", list);
        showAlertToast("success", `Status pengiriman diperbarui menjadi ${newStatus}!`);
        renderRiwayatDistribusiView(document.getElementById("main-content"), checkAuth());
    }
}

function deleteDistribusi(kode) {
    if (!confirm("Hapus log pengiriman ini?")) return;
    const list = getData("distribusi");
    const filtered = list.filter(d => d.kode !== kode);
    setData("distribusi", filtered);
    showAlertToast("success", "Log pengiriman berhasil dihapus.");
    renderRiwayatDistribusiView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: PEMASUKAN & PENGELUARAN (Keuangan) =================

function renderPemasukanView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-wallet text-emerald-600 mr-2"></i> Tambah Transaksi Pemasukan</h2>
            <form onsubmit="saveKeuangan(event, 'Kredit')" class="space-y-4 text-xs font-semibold">
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Deskripsi Pemasukan</label>
                    <input type="text" id="f-deskripsi" placeholder="e.g. Penjualan CPO Kontrak Sektor 3" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-bold">
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Nominal Uang (Rp)</label>
                    <input type="number" id="f-nominal" placeholder="e.g. 50000000" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-emerald-650">
                </div>
                <button type="submit" class="w-full bg-[#1c4532] text-white font-bold py-3 rounded-xl border-b-2 border-[#c5a059] hover:bg-[#25523c] transition-all">
                    Simpan Transaksi Kas Masuk
                </button>
            </form>
        </div>
    `;
}

function renderPengeluaranView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-md mx-auto space-y-5">
            <h2 class="text-lg font-bold border-b pb-2"><i class="fa-solid fa-receipt text-rose-600 mr-2"></i> Tambah Transaksi Pengeluaran</h2>
            <form onsubmit="saveKeuangan(event, 'Debit')" class="space-y-4 text-xs font-semibold">
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Deskripsi Pengeluaran</label>
                    <input type="text" id="f-deskripsi" placeholder="e.g. Pembelian Solar Genset Blok C" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-gray-800 dark:text-white font-bold">
                </div>
                <div>
                    <label class="block text-gray-500 dark:text-slate-400 mb-1.5">Nominal Uang (Rp)</label>
                    <input type="number" id="f-nominal" placeholder="e.g. 1500000" required class="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-rose-650">
                </div>
                <button type="submit" class="w-full bg-[#1c4532] text-white font-bold py-3 rounded-xl border-b-2 border-[#c5a059] hover:bg-[#25523c] transition-all">
                    Simpan Transaksi Kas Keluar
                </button>
            </form>
        </div>
    `;
}

function saveKeuangan(e, type) {
    e.preventDefault();
    const list = getData("keuangan");
    const desc = document.getElementById("f-deskripsi").value;
    const nominal = parseFloat(document.getElementById("f-nominal").value) || 0;

    list.unshift({
        tanggal: new Date().toISOString().split("T")[0],
        tipe: type,
        deskripsi: desc,
        nominal: nominal
    });
    setData("keuangan", list);
    showAlertToast("success", `Transaksi ${type === 'Kredit' ? 'Pemasukan' : 'Pengeluaran'} baru berhasil dibukukan!`);
    window.location.hash = "#laporan-keuangan";
}

// ================= VIEW: PENGGAJIAN (Keuangan) =================

function renderPenggajianView(container, user) {
    const list = getData("karyawan");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(k => k.nama.toLowerCase().includes(query) || k.kode.toLowerCase().includes(query));

    container.innerHTML = `
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Manajemen Penggajian</h2>
                <p class="text-xs text-gray-400">Pembayaran upah bulanan karyawan terintegrasi.</p>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="relative w-full sm:w-72">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="gaji-search" value="${gridState.search}" oninput="searchGaji(this.value)" placeholder="Cari karyawan..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Kode Karyawan</th>
                            <th class="px-4 py-3">Nama</th>
                            <th class="px-4 py-3">Jabatan</th>
                            <th class="px-4 py-3 text-right">Gaji Pokok</th>
                            <th class="px-4 py-3 text-center">Status Pembayaran</th>
                            <th class="px-4 py-3 text-center">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${filtered.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400">Tidak ada data.</td></tr>' : ''}
                        ${filtered.map((k, idx) => {
        const listF = getData("keuangan");
        const isPaid = listF.some(f => f.tipe === "Debit" && f.deskripsi === `Gaji Bulanan - ${k.nama}`);
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${k.kode}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${k.nama}</td>
                                    <td class="px-4 py-3 text-gray-450">${k.jabatan}</td>
                                    <td class="px-4 py-3 text-right font-bold">Rp ${(k.gaji || 0).toLocaleString("id-ID")}</td>
                                    <td class="px-4 py-3 text-center">
                                        <span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${isPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}">${isPaid ? 'SUDAH DIBAYAR' : 'MENUNGGU'}</span>
                                    </td>
                                    <td class="px-4 py-3 text-center">
                                        <button onclick="paySalary('${k.nama}', ${k.gaji || 0})" ${isPaid ? 'disabled class="opacity-50 text-gray-400 cursor-not-allowed bg-slate-100"' : 'class="bg-emerald-50 text-emerald-600 hover:bg-emerald-100"'} class="px-2.5 py-1.5 rounded-lg text-[10px] font-bold"><i class="fa-solid fa-paper-plane"></i> Bayar Gaji</button>
                                    </td>
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function searchGaji(val) {
    gridState.search = val;
    renderPenggajianView(document.getElementById("main-content"), checkAuth());
}

function paySalary(nama, nominal) {
    const list = getData("keuangan");
    list.unshift({
        tanggal: new Date().toISOString().split("T")[0],
        tipe: "Debit",
        deskripsi: `Gaji Bulanan - ${nama}`,
        nominal: nominal
    });
    setData("keuangan", list);
    showAlertToast("success", `Gaji bulanan ${nama} sebesar Rp ${nominal.toLocaleString("id-ID")} berhasil dibayarkan!`);
    renderPenggajianView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: LAPORAN KEUANGAN (Keuangan, Manajer) =================

function renderLaporanKeuanganView(container, user, fullPrint = false) {
    const list = getData("keuangan");
    const query = gridState.search.toLowerCase();
    const filtered = list.filter(f => f.deskripsi.toLowerCase().includes(query) || f.tanggal.includes(query) || f.tipe.toLowerCase().includes(query));
    const itemsToRender = fullPrint ? filtered : paginate(filtered, gridState.page, gridState.limit);

    const printHeaderHTML = `
        <!-- PRINT ONLY HEADER (KOP SURAT) -->
        <div class="print-only mb-6 border-b-4 border-double border-[#113222] pb-4">
            <table class="w-full" style="border: none !important; margin: 0 !important; width: 100% !important;">
                <tr style="background: transparent !important; border: none !important;">
                    <td style="width: 10%; border: none !important; text-align: left; padding: 0 !important; vertical-align: middle;">
                        <span style="font-size: 32px; color: #113222; font-weight: bold; display: block;"><i class="fa-solid fa-leaf"></i></span>
                    </td>
                    <td style="width: 80%; border: none !important; text-align: center; padding: 0 !important; vertical-align: middle;">
                        <h1 style="font-size: 18px; font-weight: bold; color: #113222; margin: 0; text-transform: uppercase; letter-spacing: 1px;">PT Perkebunan Kelapa Sawit dan Getah</h1>
                        <p style="font-size: 10px; color: #64748b; margin: 2px 0 0 0;">Sistem Informasi Manajemen Perkebunan (SIM-KU)</p>
                    </td>
                    <td style="width: 10%; border: none !important; text-align: right; padding: 0 !important; vertical-align: middle;">
                        <span style="font-size: 24px; color: #c5a059; font-weight: bold; display: block;">★</span>
                    </td>
                </tr>
            </table>
        </div>
    `;

    const printFooterHTML = `
        <!-- PRINT ONLY SIGNATURE BLOCK -->
        <div class="print-only print-avoid-break mt-10" style="margin-top: 40px !important;">
            <table class="w-full" style="border: none !important; margin-top: 40px !important; width: 100% !important;">
                <tr style="background: transparent !important; border: none !important;">
                    <td style="width: 50%; border: none !important; text-align: center; padding: 0 !important;">
                        <p style="margin: 0; font-size: 11px;">Dibuat oleh,</p>
                        <p style="margin-top: 60px; margin-bottom: 0; font-weight: bold; text-decoration: underline;">${user.name || 'Staf Administrasi'}</p>
                        <p style="margin: 0; font-size: 9px; color: #64748b;">${user.role || 'Staf Adm'}</p>
                    </td>
                    <td style="width: 50%; border: none !important; text-align: center; padding: 0 !important;">
                        <p style="margin: 0; font-size: 11px;">Disetujui oleh,</p>
                        <p style="margin-top: 60px; margin-bottom: 0; font-weight: bold; text-decoration: underline;">Ahmad Suherman</p>
                        <p style="margin: 0; font-size: 9px; color: #64748b;">Estate Director (Manajer)</p>
                    </td>
                </tr>
            </table>
            <div style="text-align: center; font-size: 9px; color: #94a3b8; margin-top: 40px; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
                Dokumen laporan ini dicetak secara otomatis melalui aplikasi SIM-KU. Segala bentuk manipulasi data fisik di luar sistem tidak menjadi tanggung jawab administrator.
            </div>
        </div>
    `;

    container.innerHTML = `
        ${fullPrint ? printHeaderHTML : ''}

        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Laporan & Ledger Keuangan</h2>
                <p class="text-xs text-gray-400">Jurnal umum pemasukan dan pengeluaran kas.</p>
            </div>
            ${!fullPrint ? `
            <button onclick="printReportDirectly('keuangan')" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-print text-[#c5a059]"></i> Cetak Laporan
            </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4 print-full-width">
            ${!fullPrint ? `
            <div class="relative w-full sm:w-72 no-print">
                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-450"><i class="fa-solid fa-magnifying-glass text-xs"></i></span>
                <input type="text" id="ledger-search" value="${gridState.search}" oninput="searchLedger(this.value)" placeholder="Cari logs deskripsi..." class="w-full bg-[#f1f5f9] dark:bg-slate-800 text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none text-gray-700 dark:text-white border border-transparent dark:border-slate-700">
            </div>
            ` : ''}

            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Deskripsi Transaksi</th>
                            <th class="px-4 py-3 text-right">Debit (Keluar)</th>
                            <th class="px-4 py-3 text-right">Kredit (Masuk)</th>
                            <th class="px-4 py-3 text-center">Status</th>
                            ${!fullPrint && (user.role === "Bagian Keuangan" || user.role === "Admin" || user.role === "Manajer") ? '<th class="px-4 py-3 text-center no-print">Aksi</th>' : ''}
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-sm">
                        ${itemsToRender.length === 0 ? '<tr><td colspan="6" class="px-4 py-4 text-center text-gray-400 font-normal">Tidak ada transaksi ditemukan.</td></tr>' : ''}
                        ${itemsToRender.map(f => {
        const isDeb = f.tipe === "Debit";
        const isVerified = f.status === "VERIFIED";
        const sc = isVerified ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";
        return `
                                <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                    <td class="px-4 py-3 text-gray-500 font-mono">${f.tanggal}</td>
                                    <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${f.deskripsi}</td>
                                    <td class="px-4 py-3 text-right font-bold text-rose-600">${isDeb ? 'Rp ' + f.nominal.toLocaleString("id-ID") : '-'}</td>
                                    <td class="px-4 py-3 text-right font-bold text-emerald-600">${!isDeb ? 'Rp ' + f.nominal.toLocaleString("id-ID") : '-'}</td>
                                    <td class="px-4 py-3 text-center"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold ${sc}">${isVerified ? 'VERIFIED' : 'PENDING'}</span></td>
                                    ${!fullPrint && (user.role === "Bagian Keuangan" || user.role === "Admin" || user.role === "Manajer") ? `
                                        <td class="px-4 py-3 text-center no-print whitespace-nowrap">
                                            ${!isVerified ? `<button onclick="verifyKeuangan('${f.tanggal}', '${f.deskripsi}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-[10px]"><i class="fa-solid fa-circle-check"></i> Verifikasi</button>` : '<span class="text-gray-400 text-xs">Done</span>'}
                                        </td>
                                    ` : ''}
                                </tr>
                            `;
    }).join("")}
                    </tbody>
                </table>
            </div>

            ${!fullPrint ? `
            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold no-print" id="ledger-pag"></div>
            ` : ''}
        </div>

        ${fullPrint ? printFooterHTML : ''}
    `;
    if (!fullPrint) {
        renderPaginationControls(filtered.length, "ledger-pag", "changePageLedger");
    }
}

function searchLedger(val) {
    gridState.search = val;
    gridState.page = 1;
    renderLaporanKeuanganView(document.getElementById("main-content"), checkAuth());
}

function changePageLedger(page) {
    gridState.page = page;
    renderLaporanKeuanganView(document.getElementById("main-content"), checkAuth());
}

function verifyKeuangan(tanggal, deskripsi) {
    const list = getData("keuangan");
    const idx = list.findIndex(f => f.tanggal === tanggal && f.deskripsi === deskripsi);
    if (idx !== -1) {
        list[idx].status = "VERIFIED";
        setData("keuangan", list);
        showAlertToast("success", "Transaksi berhasil diverifikasi!");
        if (window.location.hash === "#dashboard" || !window.location.hash) {
            renderDashboardView(document.getElementById("main-content"), checkAuth());
        } else {
            renderLaporanKeuanganView(document.getElementById("main-content"), checkAuth());
        }
    }
}

// ================= VIEW: MANAJER PAGES (Laporan Produksi, Grafik Produksi, Grafik Pendapatan, Cetak Laporan) =================

function renderLaporanProduksiView(container, user, fullPrint = false) {
    const listP = getData("panen");

    const printHeaderHTML = `
        <!-- PRINT ONLY HEADER (KOP SURAT) -->
        <div class="print-only mb-6 border-b-4 border-double border-[#113222] pb-4">
            <table class="w-full" style="border: none !important; margin: 0 !important; width: 100% !important;">
                <tr style="background: transparent !important; border: none !important;">
                    <td style="width: 10%; border: none !important; text-align: left; padding: 0 !important; vertical-align: middle;">
                        <span style="font-size: 32px; color: #113222; font-weight: bold; display: block;"><i class="fa-solid fa-leaf"></i></span>
                    </td>
                    <td style="width: 80%; border: none !important; text-align: center; padding: 0 !important; vertical-align: middle;">
                        <h1 style="font-size: 18px; font-weight: bold; color: #113222; margin: 0; text-transform: uppercase; letter-spacing: 1px;">PT Perkebunan Kelapa Sawit dan Getah</h1>
                        <p style="font-size: 10px; color: #64748b; margin: 2px 0 0 0;">Sistem Informasi Manajemen Perkebunan (SIM-KU)</p>
                    </td>
                    <td style="width: 10%; border: none !important; text-align: right; padding: 0 !important; vertical-align: middle;">
                        <span style="font-size: 24px; color: #c5a059; font-weight: bold; display: block;">★</span>
                    </td>
                </tr>
            </table>
        </div>
    `;

    const printFooterHTML = `
        <!-- PRINT ONLY SIGNATURE BLOCK -->
        <div class="print-only print-avoid-break mt-10" style="margin-top: 40px !important;">
            <table class="w-full" style="border: none !important; margin-top: 40px !important; width: 100% !important;">
                <tr style="background: transparent !important; border: none !important;">
                    <td style="width: 50%; border: none !important; text-align: center; padding: 0 !important;">
                        <p style="margin: 0; font-size: 11px;">Dibuat oleh,</p>
                        <p style="margin-top: 60px; margin-bottom: 0; font-weight: bold; text-decoration: underline;">${user.name || 'Staf Administrasi'}</p>
                        <p style="margin: 0; font-size: 9px; color: #64748b;">${user.role || 'Staf Adm'}</p>
                    </td>
                    <td style="width: 50%; border: none !important; text-align: center; padding: 0 !important;">
                        <p style="margin: 0; font-size: 11px;">Disetujui oleh,</p>
                        <p style="margin-top: 60px; margin-bottom: 0; font-weight: bold; text-decoration: underline;">Ahmad Suherman</p>
                        <p style="margin: 0; font-size: 9px; color: #64748b;">Estate Director (Manajer)</p>
                    </td>
                </tr>
            </table>
            <div style="text-align: center; font-size: 9px; color: #94a3b8; margin-top: 40px; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
                Dokumen laporan ini dicetak secara otomatis melalui aplikasi SIM-KU. Segala bentuk manipulasi data fisik di luar sistem tidak menjadi tanggung jawab administrator.
            </div>
        </div>
    `;

    container.innerHTML = `
        ${fullPrint ? printHeaderHTML : ''}

        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Laporan Rekapitulasi Produksi</h2>
                <p class="text-xs text-gray-400">Total berat komoditas yang dipanen per sektor.</p>
            </div>
            ${!fullPrint ? `
            <button onclick="printReportDirectly('produksi')" class="bg-[#1c4532] hover:bg-[#25523c] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-print text-[#c5a059]"></i> Cetak
            </button>
            ` : ''}
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4 print-full-width">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs font-semibold">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Blok Lahan</th>
                            <th class="px-4 py-3">Komoditas</th>
                            <th class="px-4 py-3 text-right">Estimasi Total Panen</th>
                            <th class="px-4 py-3 text-center">Status Verifikasi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        ${listP.map(p => `
                            <tr class="border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 font-mono text-gray-500">${p.waktu}</td>
                                <td class="px-4 py-3 font-mono font-bold text-gray-500">${p.blok}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${p.komoditas}</td>
                                <td class="px-4 py-3 text-right font-bold text-gray-850 dark:text-slate-200">${p.berat} Kg</td>
                                <td class="px-4 py-3 text-center"><span class="px-2 py-0.5 rounded-full text-[9px] font-bold ${p.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}">${p.status}</span></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>

        ${fullPrint ? printFooterHTML : ''}
    `;
}

function renderGrafikProduksiView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl space-y-6">
            <div>
                <h3 class="text-base font-bold text-gray-800 dark:text-white">Tren Hasil Produksi Lahan</h3>
                <p class="text-xs text-gray-450 mt-0.5">Analisis hasil panen komoditas per bulan.</p>
            </div>
            <div class="h-[300px] w-full"><canvas id="prod-line-chart"></canvas></div>
        </div>
    `;
    setTimeout(() => {
        const ctx = document.getElementById("prod-line-chart")?.getContext("2d");
        if (ctx) {
            const listP = getData("panen");
            const getMonthlyTotal = (monthStr, komoditas) => {
                return listP
                    .filter(p => p.status === 'VERIFIED' && p.komoditas === komoditas && p.waktu.includes(`-${monthStr}-`))
                    .reduce((s, p) => s + (parseFloat(p.berat) || 0), 0) / 1000;
            };

            const sawitData = [
                getMonthlyTotal('03', 'Kelapa Sawit'),
                getMonthlyTotal('04', 'Kelapa Sawit'),
                getMonthlyTotal('05', 'Kelapa Sawit'),
                getMonthlyTotal('06', 'Kelapa Sawit')
            ];

            const karetData = [
                getMonthlyTotal('03', 'Karet'),
                getMonthlyTotal('04', 'Karet'),
                getMonthlyTotal('05', 'Karet'),
                getMonthlyTotal('06', 'Karet')
            ];

            const isDark = document.documentElement.classList.contains("dark");
            
            // Create gradients for the production lines
            const gradientSawit = ctx.createLinearGradient(0, 0, 0, 220);
            gradientSawit.addColorStop(0, 'rgba(28, 69, 50, 0.4)');
            gradientSawit.addColorStop(1, 'rgba(28, 69, 50, 0.0)');
            
            const gradientKaret = ctx.createLinearGradient(0, 0, 0, 220);
            gradientKaret.addColorStop(0, 'rgba(197, 160, 89, 0.4)');
            gradientKaret.addColorStop(1, 'rgba(197, 160, 89, 0.0)');

            activeCharts.pLine = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Maret', 'April', 'Mei', 'Juni'],
                    datasets: [
                        { label: 'Kelapa Sawit (Ton)', data: sawitData, borderColor: '#1c4532', backgroundColor: gradientSawit, fill: true, borderWidth: 2, tension: 0.3 },
                        { label: 'Karet (Ton)', data: karetData, borderColor: '#c5a059', backgroundColor: gradientKaret, fill: true, borderWidth: 2, tension: 0.3 }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                    scales: {
                        x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                        y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                    }
                }
            });
        }
    }, 100);
}

function renderGrafikPendapatanView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl space-y-6">
            <div>
                <h3 class="text-base font-bold text-gray-800 dark:text-white">Grafik Arus Pemasukan Perusahaan</h3>
                <p class="text-xs text-gray-450 mt-0.5">Pendapatan bulanan kotor hasil bumi.</p>
            </div>
            <div class="h-[300px] w-full"><canvas id="rev-bar-chart"></canvas></div>
        </div>
    `;
    setTimeout(() => {
        const ctx = document.getElementById("rev-bar-chart")?.getContext("2d");
        if (ctx) {
            const listK = getData("keuangan");
            const getMonthlyRevenue = (monthStr) => {
                return listK
                    .filter(f => f.tipe === 'Kredit' && f.tanggal.includes(`-${monthStr}-`))
                    .reduce((s, f) => s + f.nominal, 0) / 1000000;
            };

            const revData = [
                getMonthlyRevenue('01'),
                getMonthlyRevenue('02'),
                getMonthlyRevenue('03'),
                getMonthlyRevenue('04'),
                getMonthlyRevenue('05'),
                getMonthlyRevenue('06')
            ];

            const isDark = document.documentElement.classList.contains("dark");
            activeCharts.revBar = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                    datasets: [{
                        label: 'Pendapatan (Juta Rp)',
                        data: revData,
                        backgroundColor: '#1c4532',
                        borderColor: '#c5a059',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: isDark ? '#94a3b8' : '#64748b' } } },
                    scales: {
                        x: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                        y: { grid: { color: isDark ? '#334155' : '#f1f5f9' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                    }
                }
            });
        }
    }, 100);
}

function renderCetakLaporanView(container, user) {
    container.innerHTML = `
        <div class="card-premium p-6 rounded-2xl max-w-sm mx-auto text-center space-y-5">
            <i class="fa-solid fa-print text-4xl text-[#c5a059]"></i>
            <div>
                <h3 class="text-lg font-bold">Menu Pencetakan Laporan SIM</h3>
                <p class="text-xs text-gray-450 mt-1">Cetak berkas rekapitulasi data resmi perusahaan secara instan.</p>
            </div>
            <div class="flex flex-col gap-3 font-bold text-xs pt-4 border-t border-slate-100 dark:border-slate-800">
                <button onclick="printReportDirectly('produksi')" class="w-full bg-[#1c4532] text-white py-3 rounded-xl hover:bg-[#22543d] transition-all">Cetak Laporan Produksi</button>
                <button onclick="printReportDirectly('keuangan')" class="w-full bg-[#c5a059] text-white py-3 rounded-xl hover:bg-[#b08b40] transition-all">Cetak Laporan Keuangan</button>
            </div>
        </div>
    `;
}

// ================= VIEW: RIWAYAT KEHADIRAN (Karyawan) =================

function renderRiwayatKehadiranView(container, user) {
    const list = getData("absensi").filter(a => a.username === user.username);
    const paginated = paginate(list, gridState.page, gridState.limit);

    container.innerHTML = `
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Riwayat Absensi Kehadiran Saya</h2>
                <p class="text-xs text-gray-400">Log clock-in/out aktivitas kerja harian.</p>
            </div>
        </div>

        <div class="card-premium p-6 rounded-2xl space-y-4">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-xs font-semibold">
                    <thead>
                        <tr class="bg-slate-50 dark:bg-slate-800 text-gray-400 border-b border-slate-100 dark:border-slate-800 font-bold uppercase tracking-wider">
                            <th class="px-4 py-3">Tanggal</th>
                            <th class="px-4 py-3">Check In</th>
                            <th class="px-4 py-3">Check Out</th>
                            <th class="px-4 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        ${paginated.length === 0 ? '<tr><td colspan="4" class="px-4 py-4 text-center text-gray-400">Belum ada riwayat logs.</td></tr>' : ''}
                        ${paginated.map(a => `
                            <tr class="table-row-interactive border-b border-slate-100 dark:border-slate-800">
                                <td class="px-4 py-3 text-gray-500 font-mono">${a.tanggal}</td>
                                <td class="px-4 py-3 font-bold text-gray-800 dark:text-slate-100">${a.checkIn}</td>
                                <td class="px-4 py-3 text-gray-500">${a.checkOut}</td>
                                <td class="px-4 py-3"><span class="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450">${a.status}</span></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
            
            <div class="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800 font-bold" id="riwayat-kehadiran-pag"></div>
        </div>
    `;
    renderPaginationControls(list.length, "riwayat-kehadiran-pag", "changePageRiwayatKehadiran");
}

function changePageRiwayatKehadiran(page) {
    gridState.page = page;
    renderRiwayatKehadiranView(document.getElementById("main-content"), checkAuth());
}

// ================= VIEW: SLIP GAJI (Karyawan) =================

function renderSlipGajiView(container, user) {
    const listA = getData("absensi").filter(a => a.username === user.username);
    const presentCount = listA.filter(a => a.status === "HADIR").length;

    const kRecord = getData("karyawan").find(k => k.nama === user.name) || {
        kode: "EMP-00124",
        nama: user.name,
        jabatan: "Harvester",
        bagian: "Lapangan",
        status: "AKTIF",
        gaji: 4500000
    };

    const gajiPokok = kRecord.gaji || 0;
    const tunjanganKehadiran = presentCount * 50000;
    const tunjanganJabatan = 350000;
    const bonusKinerja = 250000;
    const bpjsKesehatan = Math.round(gajiPokok * 0.02);
    const bpjsKetenagakerjaan = Math.round(gajiPokok * 0.03);
    const pph21 = 50000;

    const totalPenerimaan = gajiPokok + tunjanganKehadiran + tunjanganJabatan + bonusKinerja;
    const totalPotongan = bpjsKesehatan + bpjsKetenagakerjaan + pph21;
    const gajiBersih = totalPenerimaan - totalPotongan;

    const listF = getData("keuangan");
    const paidThisMonth = listF.some(f => f.tipe === "Debit" && f.deskripsi.includes(`Gaji Bulanan - ${user.name}`));
    const paidStatusText = paidThisMonth ? "SUDAH DIBAYAR" : "MENUNGGU";
    const paidStatusClass = paidThisMonth ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" : "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400";

    container.innerHTML = `
        <div class="flex justify-between items-center">
            <div>
                <h2 class="text-xl font-bold tracking-tight">Slip Gaji Saya</h2>
                <p class="text-xs text-gray-400">Rincian upah dan slip gaji bulanan resmi Anda.</p>
            </div>
            <button onclick="printSalarySlip()" class="bg-[#1c4532] hover:bg-[#25523c] dark:bg-[#c5a059] dark:hover:bg-[#b38f48] dark:text-[#090d16] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all">
                <i class="fa-solid fa-print text-[#c5a059] dark:text-emerald-950"></i> Cetak Slip Gaji
            </button>
        </div>

        <div class="card-premium p-6 rounded-2xl max-w-2xl mx-auto mt-6">
            <div id="salary-slip-print-area">
                <div class="text-center mb-6">
                    <h2 class="text-xl font-extrabold text-[#1c4532] dark:text-[#c5a059] tracking-tight">PERKEBUNAN SAWIT</h2>
                    <div class="w-full border-b border-dashed border-gray-200 dark:border-slate-700 my-3"></div>
                    <p class="text-xs font-bold text-gray-600 dark:text-slate-350">SLIP GAJI BULANAN (JUNI 2026)</p>
                </div>

                <!-- Slip Info -->
                <div class="grid grid-cols-2 gap-4 text-xs mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100/50 dark:border-slate-750">
                    <div>
                        <p class="text-gray-400">Kode Karyawan</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.kode}</p>
                        <p class="text-gray-400 mt-2">Nama Lengkap</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.nama}</p>
                    </div>
                    <div>
                        <p class="text-gray-400">Jabatan / Bagian</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">${kRecord.jabatan} / ${kRecord.bagian}</p>
                        <p class="text-gray-400 mt-2">Periode Gaji</p>
                        <p class="font-bold text-gray-800 dark:text-slate-200">Juni 2026</p>
                    </div>
                </div>

                <!-- Earnings & Deductions -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <!-- Penerimaan -->
                    <div>
                        <h4 class="text-xs font-bold text-[#1c4532] dark:text-[#c5a059] uppercase tracking-wider mb-2 border-b border-slate-100 dark:border-slate-850 pb-1">Penerimaan (+)</h4>
                        <div class="space-y-2 text-xs font-semibold">
                            <div class="flex justify-between">
                                <span class="text-gray-500">Gaji Pokok</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${gajiPokok.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Tunj. Kehadiran</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${tunjanganKehadiran.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Tunj. Jabatan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${tunjanganJabatan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">Bonus Kinerja</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bonusKinerja.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between font-bold text-gray-850 dark:text-slate-100 pt-2 border-t border-dashed border-slate-200 dark:border-slate-700">
                                <span>Total Penerimaan</span>
                                <span>Rp ${totalPenerimaan.toLocaleString("id-ID")}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Potongan -->
                    <div>
                        <h4 class="text-xs font-bold text-rose-600 dark:text-rose-450 uppercase tracking-wider mb-2 border-b border-slate-100 dark:border-slate-850 pb-1">Potongan (-)</h4>
                        <div class="space-y-2 text-xs font-semibold">
                            <div class="flex justify-between">
                                <span class="text-gray-500">BPJS Kesehatan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bpjsKesehatan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">BPJS Ketenagakerjaan</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${bpjsKetenagakerjaan.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-500">PPh Pasal 21</span>
                                <span class="text-gray-800 dark:text-slate-200">Rp ${pph21.toLocaleString("id-ID")}</span>
                            </div>
                            <div class="flex justify-between font-bold text-gray-850 dark:text-slate-100 pt-2 border-t border-dashed border-slate-200 dark:border-slate-700">
                                <span>Total Potongan</span>
                                <span>Rp ${totalPotongan.toLocaleString("id-ID")}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Net Salary -->
                <div class="p-4 rounded-xl bg-[#1c4532]/5 dark:bg-[#c5a059]/5 border border-[#1c4532]/10 dark:border-[#c5a059]/10 flex justify-between items-center">
                    <div>
                        <p class="text-[10px] font-bold text-[#1c4532] dark:text-[#c5a059] uppercase tracking-wider">Gaji Bersih (Take Home Pay)</p>
                        <p class="text-xl font-bold text-gray-800 dark:text-white mt-1">Rp ${gajiBersih.toLocaleString("id-ID")}</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-[10px] font-bold ${paidStatusClass}">${paidStatusText}</span>
                </div>
            </div>
        </div>
    `;
}

// ================= GENERAL INITIALIZATION ON WINDOW LOAD =================

window.onload = async () => {
    try {
        await syncFromBackend();
    } catch (e) {
        console.error(e);
    }
    try { displayUserInfo(); } catch (e) { console.error(e); }
    try { renderSidebarLinks(); } catch (e) { console.error(e); }
    try { initThemeIcon(); } catch (e) { console.error(e); }
    try { routeChange(); } catch (e) { console.error(e); }
};
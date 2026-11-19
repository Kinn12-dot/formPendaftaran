// ==========================================
// 1. FUNGSI NAVIGASI ANTAR HALAMAN (SPA)
// ==========================================
function gantiHalaman(idHalaman) {
    // Sembunyikan semua halaman terlebih dahulu
    const semuaHalaman = document.querySelectorAll('.halaman-app');
    semuaHalaman.forEach(hal => {
        hal.classList.remove('aktif');
    });

    // Tampilkan halaman yang dipilih berdasarkan ID-nya
    const halamanTujuan = document.getElementById(idHalaman);
    if (halamanTujuan) {
        halamanTujuan.classList.add('aktif');
    }

    // Atur status tombol menu aktif di navbar atas
    const navBeranda = document.getElementById('navBeranda');
    const navProfil = document.getElementById('navProfil');
    const navPendaftaran = document.getElementById('navPendaftaran');

    if (navBeranda) navBeranda.classList.remove('active');
    if (navProfil) navProfil.classList.remove('active');
    if (navPendaftaran) navPendaftaran.classList.remove('active');

    if (idHalaman === 'halamanBeranda' && navBeranda) {
        navBeranda.classList.add('active');
    } else if (idHalaman === 'halamanProfil' && navProfil) {
        navProfil.classList.add('active');
    } else if (idHalaman === 'halamanPendaftaran' && navPendaftaran) {
        navPendaftaran.classList.add('active');
    }
}

// ==========================================
// 2. EVENT LISTENER UTAMA SETELAH HALAMAN DIMUAT
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    
    // ------------------------------------------
    // JAM DIGITAL WIB
    // ------------------------------------------
    function updateClock() {
        const now = new Date();
        const time = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(now);

        const date = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(now);

        const clockEl = document.getElementById("clock");
        const dateEl = document.getElementById("date");
        if (clockEl) clockEl.textContent = time;
        if (dateEl) dateEl.textContent = date + " WIB";
    }

    updateClock();
    setInterval(updateClock, 1000);

    // ------------------------------------------
    // MODAL TENTANG SAYA
    // ------------------------------------------
    const openAboutBtn = document.getElementById("openAboutBtn");
    const aboutModal = document.getElementById("aboutModal");
    const closeAboutModal = document.getElementById("closeAboutModal");

    if (openAboutBtn && aboutModal && closeAboutModal) {
        openAboutBtn.addEventListener("click", () => aboutModal.style.display = "flex");
        closeAboutModal.addEventListener("click", () => aboutModal.style.display = "none");
    }

    // ------------------------------------------
    // MODAL PROYEK SAYA
    // ------------------------------------------
    const openBtn = document.getElementById("openProjectBtn");
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("closeModal");

    if (openBtn && modal && closeBtn) {
        openBtn.addEventListener("click", () => modal.style.display = "flex");
        closeBtn.addEventListener("click", () => modal.style.display = "none");
    }

    // Tutup modal otomatis saat pengguna mengklik area luar kotak modal
    window.addEventListener("click", function (event) {
        if (event.target === modal) modal.style.display = "none";
        if (event.target === aboutModal) aboutModal.style.display = "none";
    });

    // ------------------------------------------
    // ANIMASI KETIK (TYPING EFFECT)
    // ------------------------------------------
    function typeEffect(elementId, text, speed, callback) {
        const element = document.getElementById(elementId);
        if (!element) return;
        let i = 0;
        element.innerHTML = "";
        function typing() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(typing, speed);
            } else if (callback) {
                callback();
            }
        }
        typing();
    }

    typeEffect("typing-title", "about me", 100, function() {
        typeEffect("typing-desc", "Saya adalah seorang developer yang berfokus pada pembuatan aplikasi web yang user-friendly dan efisien.", 40);
    });

    // ------------------------------------------
    // MODE TERANG & GELAP (DARK MODE)
    // ------------------------------------------
    const themeButton = document.getElementById("themeButton");
    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateButton() {
        if (!themeButton) return;
        if (document.body.classList.contains("dark-mode")) {
            themeButton.innerHTML = "☀️ Mode Terang";
        } else {
            themeButton.innerHTML = "🌙 Mode Gelap";
        }
    }

    updateButton();

    if (themeButton) {
        themeButton.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
            } else {
                localStorage.setItem("theme", "light");
            }
            updateButton();
        });
    }
});
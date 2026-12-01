// =========================================
// 1. FUNGSI NAVIGASI ANTAR HALAMAN (SPA)
// =========================================
function gantiHalaman(idHalaman) {
    const semuaHalaman = document.querySelectorAll('.halaman-app');
    semuaHalaman.forEach(hal => {
        hal.classList.remove('aktif');
    });

    // Tampilkan halaman yang dipilih berdasarkan ID-nya
    const halamanTujuan = document.getElementById(idHalaman);
    if (halamanTujuan) {
        halamanTujuan.classList.add('aktif');
    }

    const navBeranda = document.getElementById('navBeranda');
    const navProfil = document.getElementById('navProfil');
    const navPendaftaran = document.getElementById('navPendaftaran');

    if (navBeranda) navBeranda.classList.remove('active');
    if (navProfil) navProfil.classList.remove('active');
    if (navPendaftaran) navPendaftaran.classList.remove('active');

    if (idHalaman === 'halamanProfil' && navBeranda) {
        navBeranda.classList.add('active');
    } else if (idHalaman === 'halamanProfil' && navProfil) {
        navProfil.classList.add('active');
    } else if (idHalaman === 'halamanPendaftaran' && navPendaftaran) {
        navPendaftaran.classList.add('active');
    }
}

// ==========================================
// 2. SISTEM NOTIFIKASI & MANAJEMEN DATA
// ==========================================

// Sistem Notifikasi Toast
function tampilkanNotifikasi(pesan, tipe = 'sukses') {
    let notifEl = document.getElementById('appNotification');
    if (!notifEl) {
        notifEl = document.createElement('div');
        notifEl.id = 'appNotification';
        notifEl.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; 
            padding: 12px 20px; border-radius: 8px; color: #fff; 
            font-weight: bold; z-index: 9999; transition: opacity 0.3s ease;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        `;
        document.body.appendChild(notifEl);
    }

    notifEl.style.backgroundColor = tipe === 'sukses' ? '#2ecc71' : '#e74c3c';
    notifEl.textContent = pesan;
    notifEl.style.opacity = '1';

    setTimeout(() => {
        notifEl.style.opacity = '0';
    }, 3000);
}

// Variabel Array & JSON.parse untuk mengambil data dari localStorage
let daftarPendaftaran = JSON.parse(localStorage.getItem('dataPendaftaran')) || [];

// Fungsi Menampilkan Data ke Halaman HTML (Render)
function renderDaftarPendaftaran() {
    const wadahList = document.getElementById('listPendaftaran');
    if (!wadahList) return;

    wadahList.innerHTML = "";

    if (daftarPendaftaran.length === 0) {
        wadahList.innerHTML = "<p>Belum ada data pendaftaran.</p>";
        return;
    }

    daftarPendaftaran.forEach((item) => {
        const card = document.createElement('div');
        card.style.cssText = "border: 1px solid #ccc; padding: 10px; margin-bottom: 8px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center;";
        card.innerHTML = `
            <div>
                <strong>${item.nama}</strong> (${item.email})<br>
                <small>Terdaftar: ${item.tanggal}</small>
            </div>
            <button onclick="hapusPendaftaran(${item.id})" style="background: #e74c3c; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer;">
                Hapus
            </button>
        `;
        wadahList.appendChild(card);
    });
}

// Fungsi Tambah Data (Objek & Array + JSON.stringify)
function tambahPendaftaran(nama, email) {
    const dataBaru = {
        id: Date.now(),
        nama: nama,
        email: email,
        tanggal: new Date().toLocaleDateString('id-ID')
    };

    daftarPendaftaran.push(dataBaru);
    localStorage.setItem('dataPendaftaran', JSON.stringify(daftarPendaftaran));
    
    tampilkanNotifikasi("Data berhasil ditambahkan!", "sukses");
    renderDaftarPendaftaran();
}

// Fungsi Hapus Data dengan Dialog Konfirmasi (confirm)
function hapusPendaftaran(id) {
    const konfirmasi = confirm("Apakah Anda yakin ingin menghapus data ini?");
    
    if (konfirmasi) {
        daftarPendaftaran = daftarPendaftaran.filter(item => item.id !== id);
        localStorage.setItem('dataPendaftaran', JSON.stringify(daftarPendaftaran));
        
        tampilkanNotifikasi("Data berhasil dihapus!", "sukses");
        renderDaftarPendaftaran();
    } else {
        tampilkanNotifikasi("Penghapusan dibatalkan.", "gagal");
    }
}

// ==========================================
// 3. EVENT LISTENER UTAMA SETELAH HALAMAN DIMUAT
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    let formatlogin = 'anda sedang masuk ke halaman web';

    if (formatlogin != null) {
        formatlogin = 'sudah masuk';
    } else {
        formatlogin = 'belum masuk';
    }

    console.log(`sudah masuk: ${formatlogin}`);

    // Set agar Halaman Pendaftaran muncul pertama kali saat website dibuka
    gantiHalaman('halamanPendaftaran');
    renderDaftarPendaftaran();

    alert(`selamat datang di halaman web saya, ${formatlogin}.`);

    // Memunculkan notifikasi dengan teks "login kembali"
    tampilkanNotifikasi("login kembali", "gagal");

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

    // ------------------------------------------
    // INISIALISASI FORM PENDAFTARAN
    // ------------------------------------------
    const formPendaftaran = document.getElementById("formPendaftaran");
    if (formPendaftaran) {
        formPendaftaran.addEventListener("submit", function (e) {
            e.preventDefault();
            const inputNama = document.getElementById("inputNama");
            const inputEmail = document.getElementById("inputEmail");

            if (inputNama && inputEmail && inputNama.value.trim() !== "" && inputEmail.value.trim() !== "") {
                tambahPendaftaran(inputNama.value.trim(), inputEmail.value.trim());
                formPendaftaran.reset();
            } else {
                tampilkanNotifikasi("Harap isi nama dan email!", "gagal");
            }
        });
    }
});

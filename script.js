// === PRELOADER & INITIAL LOAD ===
window.addEventListener("load", () => {
    // Fungsi ini dipanggil untuk mengisi nilai progress bar dan angka saat load.
    renderInitialProgress();
    // Panggil fungsi countdown saat load
    startCountdown(); 
});

// === TYPEWRITER ===
const TxtRotate = function(el, toRotate, period) {
  this.toRotate = toRotate; this.el = el; this.loopNum = 0; this.period = parseInt(period, 10) || 2000;
  this.txt = ''; this.tick(); this.isDeleting = false;
};
TxtRotate.prototype.tick = function() {
  var i = this.loopNum % this.toRotate.length; var fullTxt = this.toRotate[i];
  if (this.isDeleting) { this.txt = fullTxt.substring(0, this.txt.length - 1); } else { this.txt = fullTxt.substring(0, this.txt.length + 1); }
  this.el.innerHTML = '<span class="wrap">'+this.txt+'</span>';
  var that = this; var delta = 300 - Math.random() * 100;
  if (this.isDeleting) { delta /= 2; }
  if (!this.isDeleting && this.txt === fullTxt) { delta = this.period; this.isDeleting = true; } 
  else if (this.isDeleting && this.txt === '') { this.isDeleting = false; this.loopNum++; delta = 500; }
  setTimeout(function() { that.tick(); }, delta);
};
window.addEventListener('load', function() {
  var elements = document.getElementsByClassName('txt-rotate');
  for (var i=0; i<elements.length; i++) {
    var toRotate = elements[i].getAttribute('data-rotate'); var period = elements[i].getAttribute('data-period');
    if (toRotate) { new TxtRotate(elements[i], JSON.parse(toRotate), period); }
  }
});

// === DATA KAMPANYE (SUDAH DITAMBAH DEADLINE) ===
// Format deadline: 'YYYY-MM-DD'
const projects = [
    { id: 1, title: "Bantu Pendidikan Anak Desa", collected: 4500000, target: 5000000, desc: "Membantu renovasi sekolah dan pembelian buku pelajaran untuk anak di desa terpencil.", img: "assets/bantupendidikananakdesa.jpg", deadline: '2025-12-25' }, 
    { id: 2, title: "Kesehatan Ibu & Anak", collected: 3200000, target: 8000000, desc: "Memberikan layanan pemeriksaan kesehatan gratis dan paket gizi bagi ibu dan anak kurang mampu.", img: "assets/kesehatanibudananak.jpg", deadline: '2026-01-01' }, 
    { id: 3, title: "Air Bersih untuk Semua", collected: 1500000, target: 7000000, desc: "Pembangunan sumur bor dan instalasi air bersih untuk daerah yang mengalami kekeringan.", img: "assets/airbersih.jpg", deadline: '2026-01-30' },
    { id: 4, title: "Bantu Korban Banjir Aceh Tamiang", collected: 6200000, target: 12000000, desc: "Penyaluran logistik darurat, makanan, dan obat-obatan untuk korban bencana banjir.", img: "assets/bencana1.jpg", deadline: '2025-12-19' }, 
    { id: 5, title: "Renovasi Panti Asuhan", collected: 8500000, target: 15000000, desc: "Membantu perbaikan fasilitas, atap bocor, dan peralatan belajar asrama panti asuhan.", img: "assets/renovasipantiasuhan.jpg", deadline: '2026-02-15' }, 
    { id: 6, title: "Sedekah Makanan Jumat", collected: 4200000, target: 5000000, desc: "Program rutin berbagi 500 nasi kotak setiap hari Jumat kepada kaum dhuafa.", img: "assets/sedekahjumat.jpg", deadline: null }, // Rutin, Tanpa Batas Waktu
    { id: 7, title: "Wujudkan Mimpi Beasiswa", collected: 500000, target: 10000000, desc: "Memberikan beasiswa penuh untuk anak-anak berprestasi dari keluarga tidak mampu.", img: "assets/beasiswa.jpg", deadline: '2026-03-01' },
    { id: 8, title: "Bantuan Busung Lapar", collected: 1000000, target: 5000000, desc: "Donasi paket gizi dan pemeriksaan rutin untuk anak penderita gizi buruk.", img: "assets/busunglapar.jpg", deadline: '2025-12-31' }, 
    { id: 9, title: "Korban Gempa Sumatera", collected: 5000000, target: 50000000, desc: "Donasi untuk pembangunan kembali rumah dan fasilitas umum pasca-gempa di Sumatera.", img: "assets/bencana2.jpg", deadline: '2026-04-01' }
];

// === INITIAL PROGRESS RENDER FUNCTION (DENGAN ANIMASI COUNTER) ===

// Fungsi untuk animasi hitung angka (Counter Up)
function animateValue(obj, start, end, duration, targetTextElement, targetTarget) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Nilai saat ini (dibulatkan)
        const currentValue = Math.floor(progress * (end - start) + start);
        
        // Format ke Rupiah
        const formattedValue = currentValue.toLocaleString("id-ID");
        
        // Update tampilan
        targetTextElement.innerHTML = `<span style="color:#2c7dfc; font-weight:bold;">Rp ${formattedValue}</span> terkumpul dari Rp ${targetTarget.toLocaleString("id-ID")}`;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}


function renderInitialProgress() {
    document.querySelectorAll(".campaign-card").forEach((card) => {
        const id = Number(card.dataset.id);
        const project = projects.find(p => p.id === id);
        
        if (project) {
            const collected = project.collected;
            const target = project.target;
            const percent = Math.min((collected / target) * 100, 100);
            
            const fill = card.querySelector(".progress-fill");
            const text = card.querySelector(".progress-text");

            // Set lebar progress fill (langsung)
            fill.style.width = percent + "%";
            
            // Panggil fungsi animasi angka
            animateValue(null, 0, collected, 1500, text, target); // Animasi dari 0 ke nilai collected dalam 1.5 detik
        }
    });
}
// === END INITIAL PROGRESS RENDER FUNCTION ===

// === COUNTDOWN TIMER ===
function updateCountdown() {
    const now = new Date().getTime();
    
    projects.forEach(project => {
        if (!project.deadline) {
            // Jika tidak ada deadline (misal, Kampanye Rutin)
            const cardElement = document.querySelector(`.campaign-card[data-id="${project.id}"]`);
            if (cardElement) {
                const timerDisplay = cardElement.querySelector('.days-left');
                timerDisplay.innerHTML = '♾️ Rutin';
                timerDisplay.style.background = 'rgba(0, 0, 0, 0.6)'; // Kembalikan ke warna default jika rutin
            }
            return;
        }

        const deadlineDate = new Date(project.deadline).getTime();
        const distance = deadlineDate - now;
        
        const cardElement = document.querySelector(`.campaign-card[data-id="${project.id}"]`);
        if (!cardElement) return;

        const timerDisplay = cardElement.querySelector('.days-left');

        if (distance < 0) {
            // Waktu Habis
            timerDisplay.innerHTML = '✅ Target Waktu Tercapai';
            timerDisplay.style.background = '#10b981'; // Hijau
            timerDisplay.style.color = 'white';
            return;
        }

        // Kalkulasi waktu
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        let timerText;
        let timerColor = 'rgba(0, 0, 0, 0.6)'; // Default

        if (days > 7) {
            // Lebih dari 7 Hari
            timerText = `⏳ Sisa ${days} Hari`;
        } else if (days > 0) {
            // 1 sampai 7 Hari (Urgent Menengah)
            timerText = `⏳ Sisa ${days} Hari`;
            timerColor = '#f97316'; // Oranye
        } else if (hours > 0) {
            // Kurang dari 1 Hari (Sangat Urgent)
            timerText = `🚨 Sisa ${hours}j ${minutes}m`;
            timerColor = '#ef4444'; // Merah Darurat
        } else {
            // Kurang dari 1 Jam
            timerText = `🚨 Sisa ${minutes}m ${seconds}s`;
            timerColor = '#ef4444'; // Merah Darurat
        }

        timerDisplay.innerHTML = timerText;
        timerDisplay.style.background = timerColor;
    });
}

function startCountdown() {
    // Jalankan update segera setelah load
    updateCountdown(); 
    // Lalu ulangi setiap 1 detik
    setInterval(updateCountdown, 1000); 
}
// === END COUNTDOWN TIMER ===


// === MENU & SCROLL ===
function toggleMenu() { document.querySelector(".nav-links").classList.toggle("active"); }

const navLinks = document.querySelectorAll(".nav-links a");
const navMenu = document.querySelector(".nav-links");

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active')) {
            if (link.hasAttribute('onclick') && link.getAttribute('onclick').includes('openDonationPopup')) {
                toggleMenu(); 
            } else {
                setTimeout(() => {
                    toggleMenu(); 
                }, 300); 
            }
        }
    });
});
// === END MENU LOGIC ===

const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => { if (window.scrollY > 300) { backToTopBtn.style.display = "block"; } else { backToTopBtn.style.display = "none"; } });
backToTopBtn.addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); });

// === FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.campaign-card');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Hapus input search saat filter kategori diklik
        const searchInput = document.getElementById('campaignSearch');
        if (searchInput) { searchInput.value = ''; } 
        
        filterBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        cards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if(filterValue === 'all' || filterValue === cardCategory) { card.style.display = 'block'; } else { card.style.display = 'none'; }
        });
    });
});
// === END FILTER ===

// === PENCARIAN REAL-TIME ===
const searchInput = document.getElementById('campaignSearch');

if (searchInput) {
    searchInput.addEventListener('keyup', function() {
        const searchTerm = this.value.toLowerCase();
        const cards = document.querySelectorAll('.campaign-card');
        
        // Nonaktifkan tombol filter kategori saat user mengetik
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));

        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            const description = card.querySelector('p').innerText.toLowerCase();
            
            // Cek apakah judul atau deskripsi mengandung kata kunci pencarian
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}
// === END PENCARIAN REAL-TIME ===

// === FAQ ===
document.querySelectorAll(".faq-item").forEach(item => { item.addEventListener("click", () => { item.classList.toggle("active"); }); });

// === DONATION METHOD LOGIC ===
const methodButtons = document.querySelectorAll(".method-btn");
const donationDetail = document.getElementById("donationDetail");

methodButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        methodButtons.forEach(b => b.classList.remove("active")); 
        btn.classList.add("active");
        
        const method = btn.dataset.method;
        
        if(method === "transfer") { 
            donationDetail.style.display = "block"; 
            donationDetail.innerHTML = `
                <h3>Transfer Bank</h3>
                <p>Bank BCA: 1234567890 a.n Yayasan Crowdfund</p>
                <button onclick="navigator.clipboard.writeText('1234567890')" class="btn" style="padding:8px 15px; font-size:12px; margin-top:10px;">Salin Rekening</button>
            `; 
        } 
        else if(method === "qris") { 
            donationDetail.style.display = "block"; 
            donationDetail.innerHTML = `
                <h3>QRIS</h3>
                <div style="background:#fff; padding:10px; border:1px dashed #ccc; margin:10px 0; text-align:center;">
                    <img src="assets/qris.jpg" alt="Scan QRIS" style="width: 100%; max-width: 250px; border-radius: 8px; display: block; margin: 0 auto;">
                </div>
                <p style="font-size:13px;">Scan pakai Gopay/OVO/BCA Mobile</p>
            `; 
        } 
        else if(method === "ewallet") { 
            donationDetail.style.display = "block"; 
            donationDetail.innerHTML = `
                <h3>E-Wallet</h3>
                <p>DANA / OVO: 0812-3456-7890</p>
                <button onclick="navigator.clipboard.writeText('081234567890')" class="btn" style="padding:8px 15px; font-size:12px; margin-top:10px;">Salin Nomor</button>
            `; 
        }
    });
});

function setAmount(val) { const input = document.getElementById("jumlah"); input.value = val; formatRupiah(input); }

// === FUNGSI SIMULASI REAL-TIME (INTI LOGIC) ===
function addFakeDonation(campaignId, amount) {
    const project = projects.find(p => p.id == campaignId);
    if (!project) return;

    // 1. Update data di array projects
    project.collected += amount;
    
    // 2. Update data di Campaign Card utama (Update angka langsung)
    const cardElement = document.querySelector(`.campaign-card[data-id="${campaignId}"]`);
    if (cardElement) { 
        // Update data-attribute collected (tidak wajib, tapi bagus untuk data)
        cardElement.dataset.collected = project.collected;
        
        const fill = cardElement.querySelector(".progress-fill");
        const text = cardElement.querySelector(".progress-text");
        const percent = Math.min((project.collected / project.target) * 100, 100);
        
        // Update Progress Bar
        fill.style.width = percent + "%";
        
        // Update Angka (langsung tanpa animasi counter up lagi)
        text.innerHTML = `<span style="color:#2c7dfc; font-weight:bold;">Rp ${project.collected.toLocaleString("id-ID")}</span> terkumpul dari Rp ${project.target.toLocaleString("id-ID")}`;
    }
    
    // 3. Update data di Modal Detail (jika sedang terbuka)
    const detailModal = document.getElementById("campaignDetailModal");
    if (detailModal.style.display === "block" && detailModal.dataset.currentId == campaignId) {
        document.getElementById("detailCollected").innerText = project.collected.toLocaleString("id-ID");
        const percentDetail = Math.min((project.collected / project.target) * 100, 100);
        document.getElementById("detailProgress").style.width = percentDetail + "%";
    }
}

// === FUNGSI SUBMIT DONASI DENGAN VALIDASI & SIMULASI ===
document.getElementById("donationForm").addEventListener("submit", function(e){
  e.preventDefault();
  
  // Ambil ID Kampanye dari field tersembunyi
  const campaignToUpdateId = document.getElementById("hiddenCampaignId").value; 
  
  const nama = document.getElementById("nama").value.trim(); 
  const jumlahInput = document.getElementById("jumlah").value;
  const nominalRaw = jumlahInput.replace(/\./g, "").replace(/[^0-9]/g, ""); 
  const nominal = parseInt(nominalRaw || 0); 
  const pesan = document.getElementById("pesan").value;
  const activeMethodBtn = document.querySelector(".method-btn.active");
  const metode = activeMethodBtn ? activeMethodBtn.innerText : "Transfer Bank";
  
  // === LOGIC VALIDASI: Nama dan Nominal (PENTING) ===
  if (nama === "") {
      alert("Nama donatur wajib diisi, bray!");
      return; 
  }
  
  if (nominal <= 0 || isNaN(nominal)) {
      alert("Nominal donasi harus lebih dari Rp 0, bray!");
      return; 
  }

  if (campaignToUpdateId === "") { // Validasi jika form dibuka dari navbar
       alert("Pilih Kampanye terlebih dahulu atau buka form donasi dari halaman detail kampanye, bray!");
       return; 
  }
  
  const campaignTitle = document.getElementById("donationTargetCampaign").innerText.replace("Untuk: ", "");
  
  // === END LOGIC VALIDASI ===
  
  // 1. Confetti
  if(typeof confetti === 'function') { confetti({ origin: { x: 0.1, y: 0.8 }, angle: 60, spread: 80, particleCount: 100, colors: ['#2c7dfc', '#06b6d4', '#10b981', '#f59e0b'] }); confetti({ origin: { x: 0.9, y: 0.8 }, angle: 120, spread: 80, particleCount: 100, colors: ['#2c7dfc', '#06b6d4', '#10b981', '#f59e0b'] }); }
  
  // 2. PANGGIL SIMULASI REAL-TIME
  addFakeDonation(parseInt(campaignToUpdateId), nominal); 
  
  // 3. Tutup modal donasi & Reset form
  document.getElementById("donationModal").style.display = "none";
  document.getElementById("donationForm").reset();
  
  // 4. Persiapan dan Notifikasi WhatsApp
  const number = "6285780096454"; 
  const text = `Halo Admin, saya ingin donasi untuk kampanye *${campaignTitle}*:\n\n👤 Nama: ${nama}\n💰 Nominal: Rp ${nominal.toLocaleString("id-ID")}\n💳 Via: ${metode}\n💬 Pesan: ${pesan || "(Tanpa pesan)"}`; 
  
  alert(`Donasi Rp ${nominal.toLocaleString("id-ID")} dari ${nama} berhasil disimulasikan! Progres Kampanye *${campaignTitle}* sudah bertambah di website. Silakan lanjut ke WhatsApp untuk konfirmasi pembayaran.`);

  // 5. Redirect ke WA
  setTimeout(() => { window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank"); }, 1500);
});
// === AKHIR FUNGSI SUBMIT DONASI ===


// === MODAL LOGIC (DIPERBAIKI UNTUK MELEWATKAN ID) ===
const campaignModal = document.getElementById("campaignDetailModal");
const donationModal = document.getElementById("donationModal"); 
const closeCampaignModal = document.getElementById("closeCampaignModal");
const closeDonationModal = document.getElementById("closeDonationModal"); 
const goDonate = document.getElementById("goDonate");

// Elemen Detail
const dImg = document.getElementById("detailImg");
const dTitle = document.getElementById("detailTitle");
const dDesc = document.getElementById("detailDesc");
const dCol = document.getElementById("detailCollected");
const dTar = document.getElementById("detailTarget");
const dProg = document.getElementById("detailProgress");
const hiddenCampaignId = document.getElementById("hiddenCampaignId"); 
const donationTargetCampaign = document.getElementById("donationTargetCampaign"); 

// Buka Modal Detail Kampanye
document.querySelectorAll(".detail-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const id = this.getAttribute("data-id"); 
        const data = projects.find(p => p.id == id);
        if(data) { 
            campaignModal.dataset.currentId = id; // Update ID Kampanye di modal detail
            dImg.src = data.img; dTitle.innerText = data.title; dDesc.innerText = data.desc; 
            dCol.innerText = data.collected.toLocaleString("id-ID"); dTar.innerText = data.target.toLocaleString("id-ID"); 
            const percent = Math.min((data.collected / data.target) * 100, 100); 
            dProg.style.width = percent + "%"; 
            campaignModal.style.display = "block"; 
        }
    });
});

// Fungsi Buka Popup Donasi (Diperbaiki untuk ID dan Judul)
function openDonationPopup(campaignId = null) {
    let currentId = campaignId;
    let campaignTitle = "Pilih Kampanye";

    if (campaignModal.style.display === "block" && campaignModal.dataset.currentId) {
        // Kasus 1: Dibuka dari tombol "Donasi Sekarang" di Modal Detail
        currentId = campaignModal.dataset.currentId;
        const project = projects.find(p => p.id == currentId);
        if (project) { campaignTitle = project.title; }
        campaignModal.style.display = "none"; // Tutup Modal Detail
    } else if (campaignId === null) {
        // Kasus 2: Dibuka dari Navbar/Tombol Donasi global (Default ke ID 1)
        currentId = projects[0].id; // Ambil ID kampanye pertama sebagai default
        campaignTitle = projects[0].title;
    }

    if (!currentId) return; // Stop kalau ID masih gak jelas

    hiddenCampaignId.value = currentId; 
    donationTargetCampaign.innerText = `Untuk: ${campaignTitle}`; 
    donationModal.style.display = "block"; 
    
    // Default Klik Transfer Bank saat membuka form Donasi
    const defaultMethodBtn = document.querySelector(".method-btn[data-method='transfer']");
    if (defaultMethodBtn) {
        defaultMethodBtn.click(); // Langsung klik untuk memunculkan detail rekening
    }
}

// Event Klik Tombol "Donasi Sekarang" di dalam Modal Kampanye
goDonate.onclick = () => {
    openDonationPopup(); 
};

// Event Klik Tombol Close (Silang)
closeCampaignModal.onclick = () => {
    campaignModal.style.display = "none";
    campaignModal.dataset.currentId = ""; 
}

closeDonationModal.onclick = () => {
    donationModal.style.display = "none"; 
    hiddenCampaignId.value = ""; 
    document.getElementById("donationForm").reset(); // Reset Form Donasi
}

// Klik di luar modal buat nutup
window.onclick = (e) => { 
    if (e.target === campaignModal) { 
        campaignModal.style.display = "none"; 
        campaignModal.dataset.currentId = "";
    }
    if (e.target === donationModal) {
        donationModal.style.display = "none";
        hiddenCampaignId.value = "";
        document.getElementById("donationForm").reset(); 
    }
};


function formatRupiah(input) { let value = input.value.replace(/\D/g, ""); input.value = new Intl.NumberFormat('id-ID').format(value); }

// === TOAST NOTIFIKASI DONASI (SUDAH DI AKTIFKAN) ===
const fakeDonors = [ { name: "Hamba Allah", amount: "20.000" }, { name: "Fajar Agua Riyanto", amount: "50.000.000" }, { name: "Dicky Rahmat Hidayat", amount: "100.000" }, { name: "Nafiz Apriadi Putra", amount: "15.000" }, { name: "Anonim", amount: "200.000" }, { name: "Anonimm", amount: "30.000" } ];
function showToast() {
    const container = document.getElementById("toast-container"); const randomDonor = fakeDonors[Math.floor(Math.random() * fakeDonors.length)]; const toast = document.createElement("div"); toast.classList.add("toast");
    toast.innerHTML = `<img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="user"><div><div style="font-weight:bold; color:#333;">${randomDonor.name}</div><div style="color:#10b981; font-size:12px;">Berdonasi Rp ${randomDonor.amount}</div></div>`;
    container.appendChild(toast); setTimeout(() => { toast.remove(); }, 4500);
}
// PANGGILAN OTOMATIS BERULANG SUDAH DIHAPUS KOMENTARNYA
setTimeout(() => { showToast(); setInterval(showToast, 8000); }, 3000); // Mulai setelah 3 detik, lalu setiap 8 detik
/* =========================================================
   RuangKarya — data karya contoh (seed)
   Semua tautan demo mengarah ke file lokal di folder /projek
   ========================================================= */

window.PAMERAN_SEED = [
  {
    id: "ecotrack",
    title: "EcoTrack — Dashboard Jejak Karbon Sekolah",
    thumbTitle: "EcoTrack",
    tagline: "Pantau jejak karbon sekolah",
    creator: "Nadia Prameswari & Bagas Putra",
    className: "XI RPL 2",
    category: "web",
    description:
      "Dashboard ramah lingkungan untuk memantau pemakaian listrik, timbunan sampah, dan jejak karbon di lingkungan sekolah. Data disajikan lewat grafik dan kartu ringkasan supaya mudah dipahami oleh warga sekolah, bukan cuma tim IT.",
    tech: ["React", "Tailwind CSS", "Chart.js", "Vite"],
    howTo: [
      "Buka demo dashboard dan tunggu angka ringkasan muncul.",
      "Pilih periode bulan di panel atas untuk membandingkan data.",
      "Arahkan kursor ke grafik batang untuk melihat rincian angkanya.",
      "Gunakan menu di samping untuk berpindah antar metrik."
    ],
    demo: "projek/ecotrack.html",
    repo: "https://github.com/nadiapram/ecotrack",
    baseLikes: 214,
    palette: { c1: "#0D2E24", c2: "#2FBF8F", c3: "#DFF7EC" },
    emoji: "🌱",
    award: "Juara 1 · Web Design",
    createdAt: "2026-01-18"
  },
  {
    id: "kopi-senja",
    title: "Kopi Senja — Landing Page Kedai Kopi",
    thumbTitle: "Kopi Senja",
    tagline: "Ngopi sore, cerita panjang",
    creator: "Raka Mahendra",
    className: "XII DKV 1",
    category: "web",
    description:
      "Landing page untuk kedai kopi fiktif dengan nuansa hangat dan tipografi editorial. Latihan membuat layout responsif, animasi scroll yang halus, serta sistem menu yang tetap nyaman dibaca di layar kecil.",
    tech: ["HTML5", "CSS3", "JavaScript", "Figma"],
    howTo: [
      "Gulir halaman untuk melihat animasi tiap bagian.",
      "Buka menu di navigasi untuk melompat ke daftar menu.",
      "Klik tombol “Pesan Sekarang” untuk mencoba interaksi pemesanan.",
      "Coba perkecil jendela browser untuk melihat versi mobile-nya."
    ],
    demo: "projek/kopi-senja.html",
    repo: "https://github.com/rakamhndra/kopi-senja",
    baseLikes: 168,
    palette: { c1: "#332016", c2: "#C98B4B", c3: "#F5E6D3" },
    emoji: "☕",
    award: null,
    createdAt: "2026-02-02"
  },
  {
    id: "batikara",
    title: "Batikara — Galeri Batik Interaktif",
    thumbTitle: "Batikara",
    tagline: "Kenali motif, cintai warisan",
    creator: "Salsabila Ayu",
    className: "XI DKV 2",
    category: "web",
    description:
      "Galeri digital yang memperkenalkan motif batik Nusantara lewat pola SVG buatan sendiri. Pengunjung bisa memfilter motif, membuka detail, dan membaca filosofi singkat di balik setiap pola.",
    tech: ["HTML5", "CSS Grid", "JavaScript", "SVG"],
    howTo: [
      "Gunakan tombol filter untuk memilih jenis motif.",
      "Klik salah satu kartu untuk membuka detail dan filosofinya.",
      "Tekan tombol panah atau tombol tutup untuk keluar dari detail.",
      "Coba mode gelap lewat tombol di kanan atas."
    ],
    demo: "projek/batikara.html",
    repo: "https://github.com/salsabilaayu/batikara",
    baseLikes: 132,
    palette: { c1: "#3C1626", c2: "#D96A55", c3: "#F8E4DA" },
    emoji: "🌺",
    award: "Apresiasi Terbaik · Kategori Web",
    createdAt: "2026-02-10"
  },
  {
    id: "studyflow",
    title: "StudyFlow — Planner Tugas Sekolah",
    thumbTitle: "StudyFlow",
    tagline: "Tugas rapi, kepala tenang",
    creator: "Tim Codefour (Alya, Dimas, Rani)",
    className: "X RPL 1",
    category: "web",
    description:
      "Aplikasi pencatat tugas dengan progres belajar, prioritas, dan penyimpanan lokal. Dibuat karena tim sering lupa tenggat tugas praktik. Fokusnya sederhana: satu layar, tiga klik, tugas tercatat.",
    tech: ["Vanilla JS", "LocalStorage", "CSS", "Aksesibilitas"],
    howTo: [
      "Ketik nama tugas, pilih mata pelajaran dan prioritas.",
      "Tekan Enter atau tombol + untuk menambahkan tugas.",
      "Centang tugas yang sudah selesai dan lihat cincin progres terisi.",
      "Muat ulang halaman — daftar tugas tetap tersimpan."
    ],
    demo: "projek/studyflow.html",
    repo: "https://github.com/timcodefour/studyflow",
    baseLikes: 97,
    palette: { c1: "#252266", c2: "#7C7CF6", c3: "#EAE8FF" },
    emoji: "📚",
    award: null,
    createdAt: "2026-03-01"
  },
  {
    id: "neon-snake",
    title: "Neon Snake — Ular Retro",
    thumbTitle: "Neon Snake",
    tagline: "Makin panjang, makin cepat",
    creator: "Arka Wibowo",
    className: "XII RPL 1",
    category: "game",
    description:
      "Remake Snake klasik dengan estetika neon dan kecepatan yang bertambah tiap kali ular memakan titik cahaya. High score disimpan di browser, dan permainan bisa dimainkan lewat keyboard maupun tombol arah di layar sentuh.",
    tech: ["HTML5 Canvas", "JavaScript", "CSS", "LocalStorage"],
    howTo: [
      "Klik area permainan supaya keyboard aktif, lalu tekan Enter atau tombol Mulai.",
      "Gunakan tombol panah atau W A S D untuk menggerakkan ular.",
      "Makan titik neon untuk menambah skor dan panjang badan.",
      "Hindari dinding dan badanmu sendiri. Kecepatan naik setiap 5 poin."
    ],
    demo: "projek/neon-snake.html",
    repo: "https://github.com/arkawbw/neon-snake",
    baseLikes: 305,
    palette: { c1: "#080B24", c2: "#2EE6B0", c3: "#FF3D7F" },
    emoji: "🐍",
    award: "Paling Banyak Dimainkan",
    createdAt: "2026-01-25"
  },
  {
    id: "kartu-nusantara",
    title: "Kartu Nusantara — Memory Budaya",
    thumbTitle: "Kartu Nusantara",
    tagline: "Cocokkan pasangan budaya",
    creator: "Kirana & Yoga",
    className: "XI RPL ",
    category: "game",
    description:
      "Permainan memory match dengan ilustrasi budaya Nusantara. Pemain mencari 8 pasangan kartu dengan jumlah langkah sesedikit mungkin. Ada timer dan rekor terbaik yang tersimpan otomatis.",
    tech: ["JavaScript", "CSS 3D Transform", "HTML", "Emoji Art"],
    howTo: [
      "Klik dua kartu untuk membuka gambarnya.",
      "Jika gambar sama, kartu akan tetap terbuka.",
      "Cocokkan seluruh 8 pasangan sebelum waktu habis.",
      "Semakin sedikit langkah, semakin tinggi skormu."
    ],
    demo: "projek/kartu-nusantara.html",
    repo: "https://github.com/kiranayoga/kartu-nusantara",
    baseLikes: 187,
    palette: { c1: "#2A1846", c2: "#B78CFF", c3: "#FFC93C" },
    emoji: "🎭",
    award: "Best Visual · Kategori Game",
    createdAt: "2026-02-14"
  },
  {
    id: "hantu-ketuk",
    title: "Hantu Ketuk — Reaksi Kilat",
    thumbTitle: "Hantu Ketuk",
    tagline: "Tangkap hantu, jaga nyawa",
    creator: "Fikri Ramadhan",
    className: "X RPL 1",
    category: "game",
    description:
      "Whack-a-mole bertema rumah tua: hantu bermunculan dari sembilan lubang selama 30 detik. Ada kombo, nyawa, dan tingkat kesulitan yang naik perlahan. Cocok untuk melatih fokus dan kecepatan tangan.",
    tech: ["Vanilla JS", "CSS Animation", "Web Animations API", "HTML"],
    howTo: [
      "Tekan tombol Mulai untuk memulai sesi 30 detik.",
      "Klik atau ketuk hantu yang muncul dari lubang.",
      "Tangkap dua hantu berturut-turut untuk membangun kombo.",
      "Hindari hantu merah — dia mengurangi satu nyawa."
    ],
    demo: "projek/hantu-ketuk.html",
    repo: "https://github.com/fikrirmdn/hantu-ketuk",
    baseLikes: 149,
    palette: { c1: "#141B33", c2: "#6C7CFF", c3: "#FF8A3D" },
    emoji: "👻",
    award: null,
    createdAt: "2026-02-21"
  },
  {
    id: "tiga-baris",
    title: "Tiga Baris — Tic Tac Toe vs AI",
    thumbTitle: "Tiga Baris",
    tagline: "Kalahkan AI yang tak terkalahkan",
    creator: "Maya Kusuma",
    className: "XII RPL 1",
    category: "game",
    description:
      "Tic Tac Toe melawan komputer dengan algoritma minimax. Tersedia mode Santai dan mode Mustahil, lengkap dengan papan skor, animasi kemenangan, dan giliran yang jelas. Tantang AI-nya kalau berani.",
    tech: ["JavaScript", "Minimax Algorithm", "CSS Grid", "Web Audio"],
    howTo: [
      "Pilih mode Santai atau Mustahil di panel atas.",
      "Kamu bermain sebagai X — klik kotak kosong untuk melangkah.",
      "AI akan membalas dengan O. Bariskan tiga tanda untuk menang.",
      "Papan skor tersimpan selama halaman belum dimuat ulang."
    ],
    demo: "projek/tiga-baris.html",
    repo: "https://github.com/mayakusuma/tiga-baris",
    baseLikes: 121,
    palette: { c1: "#0E1626", c2: "#5C9DFF", c3: "#FF7A9C" },
    emoji: "⭕",
    award: null,
    createdAt: "2026-03-04"
  },
  {
    id: "refleks-kilat",
    title: "Refleks Kilat — Tes Kecepatan Reaksi",
    thumbTitle: "Refleks Kilat",
    tagline: "Seberapa cepat tanganmu?",
    creator: "Devan Pratama",
    className: "X Animasi 2",
    category: "game",
    description:
      "Tes reaksi lima ronde: tunggu area berubah hijau, lalu ketuk secepat mungkin. Hasil dirata-rata dan dibandingkan dengan catatan terbaikmu. Tampilannya sengaja minimal supaya fokus tetap ke satu tugas.",
    tech: ["JavaScript", "Performance API", "CSS Transitions", "LocalStorage"],
    howTo: [
      "Klik area besar untuk memulai ronde pertama.",
      "Tunggu sampai warna berubah hijau — jangan menebak!",
      "Ketuk secepat mungkin begitu hijau muncul.",
      "Selesaikan 5 ronde untuk melihat rata-rata dan rekor terbaikmu."
    ],
    demo: "projek/refleks-kilat.html",
    repo: "https://github.com/devanprtm/refleks-kilat",
    baseLikes: 88,
    palette: { c1: "#2B0F1C", c2: "#FF4D6D", c3: "#FFD166" },
    emoji: "⚡",
    award: null,
    createdAt: "2026-03-08"
  }
];

/* Palet warna untuk form "Tambah Karya" */
window.PAMERAN_ACCENTS = {
  sunset: { label: "Senja", c1: "#3A1D2E", c2: "#FF6B4A", c3: "#FFD166" },
  forest: { label: "Hutan", c1: "#123B2A", c2: "#2FBF8F", c3: "#DFF7EC" },
  ocean: { label: "Samudra", c1: "#0B2A4A", c2: "#3D8BFF", c3: "#8CE0FF" },
  grape: { label: "Anggur", c1: "#2B1B4D", c2: "#8B5CF6", c3: "#F0ABFC" },
  spooky: { label: "Malam", c1: "#1B1B22", c2: "#6C7CFF", c3: "#FFC53D" }
};

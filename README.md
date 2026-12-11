# RuangKarya — Pameran Karya Siswa 2026

Pameran digital karya siswa kategori **Web** dan **Game**. Dibuat sebagai situs statis tanpa
build step: cukup HTML, CSS, dan JavaScript. Setiap karya punya halaman demo lokal yang bisa
dimainkan langsung di dalam modal (iframe).

## Menjalankan

Butuh Node.js 18+.

```bash
npm start
```

Lalu buka <http://localhost:4173> (beranda Jurusan RPL) atau
<http://localhost:4173/pameran/> (galeri pameran). Perintah `npm run dev` sama saja.

Alternatif tanpa npm:

```bash
node server.mjs
```

> **Disarankan memakai server**, bukan membuka `index.html` langsung lewat `file://`.
> Pratinjau iframe dan penyimpanan localStorage bekerja lebih konsisten pada origin HTTP.
> Port bisa diganti lewat environment variable, misalnya `PORT=5000 node server.mjs`.

## Fitur

- Hero pameran dengan tombol cepat ke kategori Web / Game.
- Filter kategori (Semua, Web, Game) + pencarian judul, nama siswa/tim, kelas, deskripsi, dan teknologi.
- Urutkan karya: terbaru, paling populer (berdasarkan apresiasi), atau A–Z.
- Kartu karya dengan poster otomatis, kreator & kelas, chip teknologi, serta tombol detail/mainkan.
- Modal detail: deskripsi, teknologi, cara memakai/memainkan, tautan demo & repo.
- **Live preview** via iframe untuk demo lokal, lengkap dengan pratinjau desktop/tablet/ponsel,
  muat ulang, dan buka di tab baru.
- Apresiasi (vote) per karya, tersimpan di localStorage; bisa dipakai untuk urutan popularitas.
- Form **Tambah Karya Siswa** dengan validasi, pratinjau kartu langsung, dan pilihan warna aksen.
- Karya tambahan dapat dihapus kembali dari modal detail.
- Desain responsif, animasi halus, dukungan `prefers-reduced-motion`, dan navigasi keyboard.

## Struktur

```
web pameran/
├─ index.html               # Beranda: landing page Jurusan RPL
├─ pameran/
│  └─ index.html            # Galeri pameran + modal detail + modal tambah karya (/pameran/)
├─ server.mjs               # Server statis lokal (port 4173)
├─ package.json
├─ assets/
│  ├─ css/
│  │  ├─ style.css          # Entry, mengimpor modul di bawah
│  │  ├─ base.css           # Token, navigasi, hero, tombol
│  │  ├─ gallery.css        # Toolbar, grid, kartu, poster, toast
│  │  ├─ modals.css         # Modal detail & form tambah
│  │  └─ responsive.css     # Media query
│  └─ js/
│     ├─ data.js            # 9 karya contoh + palet aksen
│     └─ app.js             # Seluruh logika aplikasi
├─ scripts/
│  └─ scan-projek.mjs       # Pemindai folder karya di projek/
└─ projek/
   ├─ <folder karya>/       # Tiap subfolder ber-index.html tampil otomatis
   ├─ base.css              # Gaya dasar bersama halaman demo
   ├─ ecotrack.html         # Web — dashboard jejak karbon
   ├─ kopi-senja.html       # Web — landing page kedai kopi
   ├─ batikara.html         # Web — galeri batik interaktif
   ├─ studyflow.html        # Web — planner tugas
   ├─ neon-snake.html       # Game — snake kanvas
   ├─ kartu-nusantara.html  # Game — memory match
   ├─ hantu-ketuk.html      # Game — whack-a-ghost
   ├─ tiga-baris.html       # Game — tic tac toe vs AI minimax
   └─ refleks-kilat.html    # Game — tes kecepatan reaksi
```

## Data & penyimpanan

Data contoh ada di `assets/js/data.js` (`window.PAMERAN_SEED`). Karya yang ditambahkan
pengunjung dan apresiasi disimpan di browser:

| Kunci localStorage        | Isi                                      |
| ------------------------- | ---------------------------------------- |
| `ruangkarya_custom_v1`    | Daftar karya tambahan                    |
| `ruangkarya_votes_v1`     | Selisih vote lokal per karya             |
| `ruangkarya_myvotes_v1`   | Karya yang sudah diapresiasi pengunjung  |

Tombol **Reset data demo** di footer menghapus ketiganya. Beberapa halaman demo juga menyimpan
skor/rekor sendiri (mis. `neon_snake_best_v1`, `refleks_best_v1`).

## Menambah karya contoh

Tambahkan objek baru ke array `window.PAMERAN_SEED`, lalu letakkan halaman demonya di `projek/`.
Field yang dipakai: `id`, `title`, `thumbTitle`, `tagline`, `creator`, `className`,
`category` (`web`/`game`), `description`, `tech`, `howTo`, `demo`, `repo`, `baseLikes`,
`palette` (`{ c1, c2, c3 }`), `emoji`, `award`, dan `createdAt`.

Tautan demo relatif (mis. `projek/karya-baru.html`) akan disematkan di iframe. Tautan eksternal
dibuka di tab baru karena banyak situs memblokir iframe.

## Menampilkan folder karya otomatis

Taruh folder karya di dalam `projek/`. Setiap subfolder yang punya **`index.html`** langsung
muncul di galeri (cukup muat ulang halaman, server tidak perlu di-restart):

```
projek/
├─ Web/            → index.html, style.css, script.js
└─ projek umkm/    → index.html, css/, ...
```

- Judul dan deskripsi diambil dari `<title>` dan `<meta name="description">` di `index.html`.
- Kategori otomatis `web`; folder/judul yang mengandung kata "game" dianggap `game`.
- Agar data lebih lengkap, tambahkan `karya.json` di dalam folder (semua field opsional):

```json
{
  "title": "Resep Nusantara",
  "creator": "Nama Siswa",
  "className": "XI RPL 1",
  "category": "web",
  "tagline": "Resep dari Sabang sampai Merauke",
  "description": "Penjelasan singkat karya.",
  "tech": ["HTML", "CSS", "JavaScript"],
  "howTo": ["Ketik nama makanan di kolom cari.", "Klik kartu resep untuk detail."],
  "repo": "https://github.com/...",
  "emoji": "🍜"
}
```

- Gambar sampul kartu (opsional): taruh `cover.png` / `screenshot.jpg` / `thumbnail.webp` di folder,
  atau isi `"thumbnail": "nama-file.png"` di `karya.json`. Tanpa gambar, kartu memakai poster otomatis.
- Di beranda (bagian Karya Siswa) dan di galeri `/pameran/`, setiap karya bisa langsung dibuka di tab baru.
- Path di dalam karya harus **relatif** (`style.css`, `css/style.css`), bukan diawali `/`.
- Karya yang butuh build (mis. Tailwind) harus sudah di-build; yang ditampilkan adalah file jadinya.
- Server **tidak** menyajikan file/folder berawalan titik (`.env.local`, `.git`, `.vercel`) maupun `node_modules`.
- Hosting statis tanpa Node (GitHub Pages, dsb.): jalankan `npm run scan` untuk membuat
  `projek/daftar.json`, lalu ikut unggah file itu. Ulangi setiap ada folder baru.

## Catatan

- Tidak ada dependency runtime maupun proses build.
- Font diambil dari Google Fonts; tanpa koneksi, situs tetap berjalan dengan font sistem.
- Target browser: Chrome/Edge/Firefox/Safari modern.

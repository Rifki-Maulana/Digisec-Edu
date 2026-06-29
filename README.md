# 🛡️ Media Pembelajaran Interaktif: Keamanan & Privasi Digital

Aplikasi web satu halaman (Single Page Application) berbasis **React, TypeScript, dan Tailwind CSS** yang dirancang sebagai bahan ajar interaktif mandiri untuk mata kuliah **Literasi Dasar** di tingkat universitas (untuk mahasiswa S1 non-IT).

Aplikasi ini menyajikan materi edukasi yang dikemas secara interaktif dengan fitur pengecekan kekuatan sandi, kuis evaluasi otomatis, *flashcards* terminologi siber, dan tugas drag-and-drop mandiri. Selain itu, web ini dilengkapi dengan fitur **Ekspor HTML Offline** yang mengizinkan pengunduhan materi ajar ke dalam *satu berkas HTML mandiri* yang siap pakai gratis secara offline tanpa internet.

---

## 🚀 Panduan Instalasi & Jalun Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan repositori aplikasi ini di lingkungan lokal Anda.

### Prasyarat
Pastikan Anda sudah menginstal aplikasi berikut di perangkat kerja Anda:
- [Node.js](https://nodejs.org/) (Rekomendasi versi LTS terbaru)
- Pengelola paket bawaan yakni `npm` (Sudah terinstal otomatis bersama Node.js)

### Langkah-Langkah Penyiapan
1. **Ekstrak Berkas ZIP atau Clone Repositori:**
   Buka terminal/command prompt pada direktori utama proyek di folder kodingan Anda.

2. **Instalasi Dependensi:**
   Unduh paket pustaka pendukung aplikasi dari registry npm dengan mengetikkan perintah berikut:
   ```bash
   npm install
   ```

3. **Menjalankan Dev Server:**
   Jalankan server lokal pengembangan untuk menguji atau menyaksikan pratinjau aplikasi secara real-time:
   ```bash
   npm run dev
   ```
   Setelah server aktif, Anda dapat membuka tautan lokal di browser Anda (biasanya `http://localhost:3000` atau `http://localhost:5173`).

4. **Kompilasi Produksi / Production Build:**
   Untuk mengemas kode sumber aplikasi ke dalam direktori statis siap rilis (`dist/`):
   ```bash
   npm run build
   ```

---

## ⚡ Fitur Utama Aplikasi

1. **Halaman Pembuka Edukatif:** Judul yang memikat, deskripsi urgensi kedaulatan digital di era siber modern, lengkap dengan 4 target sasaran indikator pencapaian kompetensi mahasiswa.
2. **Modul Navigasi Pembelajaran Interaktif:**
   - **Modul 1:** Ancaman Keamanan Digital (Phishing, Penyebaran berkas .APK undangan nikah palsu/kurir paket, Social Engineering).
   - **Modul 2:** Privasi Data & Jejak Digital (Aktif vs Pasif, bahaya monetisasi doxxing dan penyalahgunaan swafoto KTP untuk pinjol ilegal).
   - **Modul 3:** Sandi Kokoh & Autentikasi MFA (Panduan Password tangguh disertai simulasi widget penguji password instan).
   - **Modul 4:** Regulasi Indonesia (Kajian ringkas UU PDP No. 27 Tahun 2022 dan UU ITE disertai studi kasus ancaman denda doxxing).
3. **Papan Aktivitas Lab & Studi Kasus:**
   - **Interactive Flashcards:** Kartu interaktif 3D-Flip istilah siber (Malware, VPN, MFA, Doxxing).
   - **Tindakan Simulatif:** Skenario kasus dengan respons umpan balik seketika.
   - **Drag & Match Game:** Menghubungkan variabel ancaman riil dengan teknik mitigasi pencegahannya.
4. **Instan Evaluasi Kuis Mandiri:** Evaluasi pilihan ganda 5 soal dengan kalkulasi skor otomatis sekaligus keterangan pembahasan terperinci pada tiap jawaban.
5. **Daya Dukung Ekspor Offline:** Tombol **"Ekspor HTML Offline"** di kanan atas melahirkan satu file berkas `.html` utuh bersih, menanamkan semua gaya aset CSS/JS di dalamnya agar dapat dibagikan kepada mahasiswa secara cuma-cuma tanpa kekhawatiran broken-link atau kuota berkurang.

---

## 📁 Struktur Berkas Proyek

```text
├── .env.example       # Contoh deklarasi variabel lingkungan
├── .gitignore         # Menyembunyikan direktori rawan seperti node_modules
├── index.html         # Template dasar dokumen utama
├── metadata.json      # Metadata konfigurasi sistem AI Studio
├── package.json       # Manajemen paket pustaka dependensi & skrip eksekusi
├── README.md          # Dokumen instruksi manual instalasi (Dokumen ini)
├── tsconfig.json      # Pengaturan konfigurasi kompiler TypeScript
├── vite.config.ts     # Konfigurasi bundler build system Vite
└── src/
    ├── main.tsx       # Berkas titik masuk (Entry-point) React
    ├── index.css      # Konfigurasi Tailwind CSS kustom, import font, serta efek flip card
    └── App.tsx        # File logika inti komponen web, data sub-topik, visualisasi, dan evaluasi
```

---

## 📝 Catatan Pengembang
- Seluruh ikon grafik pada workspace diimpor secara utuh dari pustaka `@lucide-react`.
- Transisi animasi yang dinamis ditenagai oleh kerangka kerja `motion` untuk performa render siber yang optimal.
- Konten ini dirancang khusus untuk memenuhi standar mata kuliah **Literasi Dasar** di Indonesia. Silakan sesuaikan referensi dan instrumen studi kasus di dalam `src/App.tsx` jika ingin memodifikasi kerangka kompetensi silabus di kampus masing-masing!

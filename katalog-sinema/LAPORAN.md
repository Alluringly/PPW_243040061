# LAPORAN SINGKAT TUGAS TERSTRUKTUR

## FRAME. — Katalog Film & Anime

**Mata Kuliah:** Praktikum Pemrograman Web  
**Materi:** Next.js 16 dan App Router  
**Nama:** ........................................  
**NPM:** ........................................  
**Kelas:** ........................................

## 1. Tujuan

Membangun aplikasi web multi-halaman menggunakan Next.js 16 untuk menerapkan konsep App Router, Root Layout, Nested Layout, navigasi aktif, Dynamic Route, halaman 404, dan Client Component.

## 2. Deskripsi aplikasi

FRAME. merupakan website katalog film, anime, dan serial. Pengunjung dapat melihat daftar koleksi, memfilter jenis konten, membuka halaman detail untuk membaca sinopsis, serta mencoba tombol untuk menambahkan judul ke watchlist.

## 3. Implementasi

1. **Root Layout:** `app/layout.js` menjadi kerangka utama seluruh halaman yang berisi Navbar, konten, dan Footer.
2. **Active Link:** `components/Navbar.jsx` menggunakan `usePathname()` untuk mendeteksi URL aktif. Navigasi halaman menggunakan komponen `Link` dari Next.js.
3. **Halaman statis:** aplikasi memiliki halaman Beranda (`/`), Katalog (`/katalog`), Tentang (`/tentang`), dan Watchlist (`/favorit`).
4. **Nested Layout:** `app/katalog/layout.js` menampilkan banner yang digunakan bersama oleh halaman katalog dan detail.
5. **Dynamic Route:** `app/katalog/[id]/page.js` mengambil parameter melalui `await params`, mencari data berdasarkan ID, dan memanggil `notFound()` jika data tidak ditemukan.
6. **Not Found:** `app/not-found.js` menampilkan tampilan 404 khusus ketika alamat atau ID koleksi tidak tersedia.
7. **Client Component:** `components/WatchlistButton.jsx` menggunakan `'use client'`, `useState`, dan `onClick` untuk mengubah status tombol. `components/FilterKoleksi.jsx` juga menggunakan state untuk memfilter koleksi.

## 4. Hasil pengujian

| No. | Halaman / Fitur | Hasil yang diharapkan | Hasil |
|---|---|---|---|
| 1 | Beranda `/` | Hero, rekomendasi, Navbar dan Footer tampil | Isi setelah pengujian |
| 2 | Katalog `/katalog` | Daftar koleksi dan filter kategori berjalan | Isi setelah pengujian |
| 3 | Detail `/katalog/psycho-pass` | Data detail tampil berdasarkan parameter ID | Isi setelah pengujian |
| 4 | Tentang `/tentang` | Informasi aplikasi tampil | Isi setelah pengujian |
| 5 | Watchlist `/favorit` | Informasi watchlist tampil | Isi setelah pengujian |
| 6 | URL tidak valid | Halaman 404 custom tampil | Isi setelah pengujian |
| 7 | Tombol watchlist | Label tombol berubah ketika diklik | Isi setelah pengujian |

## 5. Screenshot hasil aplikasi

Masukkan screenshot aktual dari browser pada bagian berikut.

### 5.1 Halaman Beranda

[Masukkan screenshot `01-beranda.png` di sini]

### 5.2 Halaman Katalog

[Masukkan screenshot `02-katalog.png` di sini]

### 5.3 Halaman Detail

[Masukkan screenshot `03-detail.png` di sini]

### 5.4 Halaman Tentang

[Masukkan screenshot `04-tentang.png` di sini]

### 5.5 Halaman Watchlist

[Masukkan screenshot `05-watchlist.png` di sini]

### 5.6 Halaman 404

[Masukkan screenshot `06-not-found-404.png` di sini]

## 6. Kesimpulan

Melalui pembuatan FRAME., konsep dasar Next.js 16 App Router dapat diterapkan dalam aplikasi mandiri. Project ini menggunakan layout bersama, nested layout, navigasi aktif, halaman statis, dynamic route dengan `await params`, halaman 404, serta komponen interaktif berbasis Client Component.

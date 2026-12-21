# LATIHAN 1 & 2 (IN-LAB) — PRAKTIKUM WEB

## Latihan 1 — Halaman Kontak

### Penjelasan hasil antarmuka
Halaman Kontak menampilkan informasi jam layanan dan kontak pustakawan. Jam layanan ditampilkan berdasarkan hari kerja, sedangkan informasi pustakawan berisi nama, email, dan nomor telepon. Halaman ini dapat dibuka melalui menu Kontak pada Navbar.

### Kode penting
File: `app/kontak/page.js`
```jsx
export default function KontakPage() {
  return (
    <section>
      <h1>Kontak & Jam Layanan</h1>
      <h2>Jam Layanan</h2>
      <p>Senin–Jumat: 08.00–16.00 WIB</p>
      <h2>Kontak Pustakawan</h2>
      <p>Email: pustakawan@frame.local</p>
    </section>
  );
}
```

File: `components/Navbar.jsx` — tambahkan item:
```jsx
{ href: '/kontak', label: 'Kontak' },
```

### Penjelasan kode
Halaman dibuat menggunakan file `page.js` di dalam folder `app/kontak`, sehingga dapat diakses melalui URL `/kontak`. Komponen menampilkan jam layanan dan informasi kontak pustakawan. Link Kontak ditambahkan ke daftar navigasi Navbar menggunakan `Link` dari Next.js. Pengujian 404 dilakukan dengan membuka `/buku/tidak-ada`; karena ID tersebut tidak tersedia, fungsi `notFound()` menampilkan halaman 404.

## Latihan 2 — Filter Daftar Buku

### Penjelasan hasil antarmuka
Halaman Buku menampilkan daftar buku dan tombol kategori Semua, Pemrograman, Web, UI/UX, Sistem, dan Umum. Saat salah satu kategori dipilih, daftar buku berubah sesuai kategori yang dipilih dan jumlah buku ditampilkan.

### Kode penting
File: `components/FilterBuku.jsx`
```jsx
'use client';
import { useState } from 'react';

export default function FilterBuku({ buku }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const bukuTampil = kategoriAktif === 'Semua'
    ? buku
    : buku.filter((item) => item.kategori === kategoriAktif);

  return (
    <div>
      {['Semua', 'Pemrograman', 'Web', 'UI/UX', 'Sistem', 'Umum'].map((kategori) => (
        <button key={kategori} onClick={() => setKategoriAktif(kategori)}>
          {kategori}
        </button>
      ))}
      {bukuTampil.map((item) => <p key={item.id}>{item.judul}</p>)}
    </div>
  );
}
```

### Penjelasan kode
Direktif `'use client'` digunakan agar komponen dapat menjalankan interaksi di sisi klien. `useState` menyimpan kategori yang sedang dipilih. Ketika tombol kategori diklik, `setKategoriAktif` mengubah kategori aktif. Fungsi `filter()` kemudian memilih buku yang kategorinya sesuai. Jika kategori Semua dipilih, seluruh daftar buku ditampilkan.

## Pengujian
1. Buka `/kontak` untuk melihat jam layanan dan kontak pustakawan.
2. Pastikan menu Kontak tersedia pada Navbar.
3. Buka `/buku` dan klik setiap tombol kategori untuk menguji filter.
4. Buka `/buku/tidak-ada` untuk menguji halaman 404.

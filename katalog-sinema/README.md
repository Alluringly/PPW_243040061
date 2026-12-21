# FRAME. — Katalog Film & Anime

Project tugas terstruktur Praktikum Web menggunakan **Next.js 16 App Router**, JavaScript, React, dan CSS.

## Menjalankan project

Persyaratan: Node.js minimal 20.9.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Untuk build produksi:

```bash
npm run build
npm start
```

## Fitur dan pemenuhan syarat tugas

- Root Layout: `app/layout.js` berisi Navbar, area konten, dan Footer.
- Active Link: `components/Navbar.jsx` menggunakan `usePathname()` dan `<Link>`.
- Halaman statis: `/`, `/katalog`, `/tentang`, dan `/favorit`.
- Nested Layout: `app/katalog/layout.js` menampilkan banner khusus untuk katalog dan halaman detail.
- Dynamic Route: `app/katalog/[id]/page.js`, parameter dibaca dengan `const { id } = await params`.
- Halaman 404: `app/not-found.js`, dipanggil melalui `notFound()` jika ID koleksi tidak ditemukan.
- Client Component: `components/WatchlistButton.jsx` memakai `'use client'`, `useState`, dan `onClick`.
- Client Component tambahan: `components/FilterKoleksi.jsx` memakai `useState` untuk filter Anime, Film, dan Series.

## Struktur folder

```text
katalog-sinema/
├── app/
│   ├── katalog/
│   │   ├── [id]/page.js
│   │   ├── layout.js
│   │   └── page.js
│   ├── favorit/page.js
│   ├── tentang/page.js
│   ├── globals.css
│   ├── layout.js
│   ├── not-found.js
│   └── page.js
├── components/
│   ├── FilterKoleksi.jsx
│   ├── Navbar.jsx
│   └── WatchlistButton.jsx
├── data/koleksi.js
├── next.config.mjs
├── package.json
└── jsconfig.json
```

## Pengujian manual

1. Buka `/` dan periksa hero, kartu pilihan, Navbar, serta Footer.
2. Klik menu Katalog. Coba filter Semua, Anime, Film, dan Series.
3. Klik salah satu kartu, misalnya `/katalog/psycho-pass`. Pastikan halaman detail terbuka dan banner Nested Layout tetap terlihat.
4. Klik tombol Tambahkan ke watchlist untuk menguji Client Component.
5. Buka `/tentang` dan `/favorit`.
6. Buka `/katalog/id-yang-tidak-ada` untuk menguji `notFound()` dan halaman 404.
7. Periksa menu aktif pada Navbar saat berpindah halaman.

## Screenshot untuk laporan

Jalankan project, buka setiap alamat di browser, lalu simpan screenshot ke folder `screenshots/` dengan nama berikut:

- `01-beranda.png`
- `02-katalog.png`
- `03-detail.png`
- `04-tentang.png`
- `05-watchlist.png`
- `06-not-found-404.png`

Screenshot harus diambil dari hasil project yang dijalankan di browser. Folder ini disediakan sebagai tempat menyimpan bukti tampilan.

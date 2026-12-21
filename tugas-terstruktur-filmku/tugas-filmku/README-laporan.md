# Laporan Tugas Terstruktur Modul 4 — FilmKu

**Nama / NPM :** Rizki Anugerah
**Kelas :** D
**Tema :** Daftar Tonton Film (FilmKu)

## 1. Ringkasan Proyek
FilmKu adalah aplikasi Next.js 16 untuk mengelola daftar tonton film. Aplikasi memakai
API publik gratis TVMaze (halaman Inspirasi) dan API sendiri berupa Route Handlers `/api/film`.

## 2. Cara Menjalankan
```bash
npx create-next-app@latest filmku --js --tailwind --eslint --app --import-alias "@/*" --use-npm --yes
cd filmku
# salin folder lib/ dan app/ dari tugas-filmku/ (timpa file bawaan)
npm run dev
```
Buka http://localhost:3000.

## 3. Struktur Folder
```
lib/filmStore.js                 # penyimpanan data di memori server
app/layout.js, app/page.js
app/katalog/{page,loading,error}.js   # (a) Server Component + API publik TVMaze
app/api/film/route.js            # (b) GET (daftar/cari/filter), POST
app/api/film/[id]/route.js       # (b) GET detail, PATCH, DELETE
app/components/DaftarFilmClient.js    # (c) Client Component terhubung ke /api/film
```

## 4. Pemenuhan Persyaratan
| Persyaratan | Bukti / Lokasi |
|---|---|
| (a) Server Component + API publik + loading.js & error.js | `app/katalog/` (api.tvmaze.com, Promise.all) |
| (b) CRUD lengkap + validasi 400 + cek ID 404 | `app/api/film/route.js`, `app/api/film/[id]/route.js` (memakai `await params`) |
| (c) Client Component terhubung ke API sendiri | `app/components/DaftarFilmClient.js` |
| (d) Laporan + screenshot + bukti Postman | bagian 5 dan 6 di bawah |

## 5. Screenshot Aplikasi Web
> Tempel screenshot di sini:
- [ ] Halaman utama `/` (daftar tonton)
- [ ] Setelah menambah film
- [ ] Halaman `/katalog` (data TVMaze)
- [ ] Tampilan `loading.js` (bisa dengan throttling "Slow 3G" di DevTools)
- [ ] Tampilan `error.js` (ubah sementara URL fetch menjadi salah)

## 6. Bukti Uji Postman
Import file `postman/FilmKu-API.postman_collection.json`, lalu jalankan satu per satu atau lewat Runner.

| No | Skenario | Request | Status diharapkan | Screenshot |
|---|---|---|---|---|
| 1 | Ambil semua | GET /api/film | 200 | [ ] |
| 2 | Cari | GET /api/film?cari=inc | 200 | [ ] |
| 3 | Detail | GET /api/film/1 | 200 | [ ] |
| 4 | Tambah valid | POST /api/film | 201 | [ ] |
| 5 | Judul kosong | POST /api/film | 400 | [ ] |
| 6 | Tahun tidak valid | POST /api/film | 400 | [ ] |
| 7 | Ubah status | PATCH /api/film/2 | 200 | [ ] |
| 8 | Ubah rating | PATCH /api/film/2 | 200 | [ ] |
| 9 | Rating 99 | PATCH /api/film/2 | 400 | [ ] |
| 10 | ID fiktif (GET) | GET /api/film/999 | 404 | [ ] |
| 11 | ID fiktif (PATCH) | PATCH /api/film/999 | 404 | [ ] |
| 12 | Hapus | DELETE /api/film/3 | 200 | [ ] |
| 13 | Hapus ID fiktif | DELETE /api/film/999 | 404 | [ ] |

## 6b. Catatan Latihan
- **Latihan 1:** tombol "Edit Harga (PATCH)" pada KopiKampus → `PATCH /api/menu/[id]` dengan body `{"harga": 25000}`; uji di Postman: valid = 200, `{"harga": -5}` = 400, ID 999 = 404.
- **Latihan 2:** `app/inspirasi/[id]/page.js` memanggil `dummyjson.com/recipes/[id]`, menampilkan bahan (ingredients) dan memakai `notFound()` untuk ID tidak valid/tidak ada.

## 7. Penjelasan dengan Bahasa Sendiri
(Tulis 1–2 paragraf: apa beda Server Component vs Client Component pada proyek ini, mengapa
Route Handler dipanggil lewat `fetch('/api/film')`, dan arti kode status 200/201/400/404.)

## 8. Kendala & Solusi
(Tulis kendala yang Anda temui selama pengerjaan.)

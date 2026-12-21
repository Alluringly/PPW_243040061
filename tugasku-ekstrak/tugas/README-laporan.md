# Laporan Tugas Terstruktur Modul 5 - TugasKu
Nama: Rizki Anugerah | NPM: 243040061 | Kelas: D
File laporan yang dikumpulkan: Tugas5_243040061_RizkiAnugerah.pdf

## 1. Ringkasan Proyek
TugasKu adalah aplikasi To-Do List Mahasiswa berbasis Next.js, Prisma ORM, dan Supabase (PostgreSQL).

## 2. Pemenuhan Ketentuan
| Ketentuan | Implementasi |
|---|---|
| (a) Model dengan minimal 4 kolom berbeda tipe | `Task`: id (Int), judul & prioritas (String), deadline & createdAt (DateTime), selesai (Boolean) di `prisma/schema.prisma` |
| (b) CRUD lewat Server Actions | `createTask`, `getTasks`, `updateTask`, `toggleTask`, `deleteTask` di `src/app/actions.ts` |
| (c) Pencarian `contains` | `getTasks(q)` memakai `where: { judul: { contains, mode: "insensitive" } }` |
| (d) Laporan + screenshot | bagian 3 dan 4 di bawah |

## 3. Alur Kode (jelaskan dengan bahasa sendiri)
- schema.prisma: ...
- prisma.ts (Singleton): ...
- actions.ts: ...
- page.tsx: ...

## 4. Screenshot (tempel di PDF)
- [ ] Terminal `npx prisma db push` ("in sync")
- [ ] Create: form terisi + tugas baru muncul di daftar
- [ ] Table Editor Supabase setelah Create (baris baru ada)
- [ ] Read: halaman utama berisi beberapa tugas
- [ ] Search: ketik kata kunci lalu Cari (URL berisi ?q=...)
- [ ] Update: judul/deadline/prioritas diubah + toggle selesai, lalu Table Editor menampilkan nilai baru
- [ ] Delete: tugas dihapus + baris hilang di Table Editor
- [ ] (opsional) Refresh F5 membuktikan data permanen

## 5. Kendala & Solusi
(isi sendiri)

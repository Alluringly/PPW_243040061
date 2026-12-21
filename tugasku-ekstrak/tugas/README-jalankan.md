# Cara Menjalankan TugasKu (Tugas Terstruktur Modul 5)

## 1. Buat proyek baru
```powershell
cd C:\Users\fujitsu\Documents\PraktikumWeb
npx create-next-app@latest tugasku --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
cd tugasku
npm install prisma@6 --save-dev
npm install @prisma/client@6
```

## 2. Buat proyek Supabase (kalau belum)
supabase.com -> New Project (nama bebas, misal `tugasku-243040061`), catat Database Password,
region Southeast Asia (Singapore). Tunggu 1-2 menit.
Ambil connection string: Project Settings -> Database -> Connection string -> URI.

## 3. Salin file dari zip ini ke proyek (timpa jika ditanya)
- `prisma/schema.prisma`  -> `tugasku/prisma/schema.prisma` (buat folder `prisma` jika belum ada)
- `src/lib/prisma.ts`     -> `tugasku/src/lib/prisma.ts` (buat folder `lib`)
- `src/app/actions.ts`, `page.tsx`, `layout.tsx`, `globals.css` -> `tugasku/src/app/`
- `.env.example` -> salin menjadi `tugasku/.env`, lalu isi [PROJECT-REF] dan [PASSWORD]
  (password yang mengandung karakter khusus seperti @ atau # harus di-URL-encode, atau gunakan password sederhana).

## 4. Sinkronkan tabel ke Supabase lalu jalankan
```powershell
npx prisma db push
npm run dev
```
Buka http://localhost:3000. Di Supabase -> Table Editor harus ada tabel `Task`.

## 5. Pastikan .env tidak ikut ke GitHub
File `.gitignore` bawaan Next.js sudah mengabaikan `.env*`. Cek dengan `git status`: `.env` tidak boleh muncul.

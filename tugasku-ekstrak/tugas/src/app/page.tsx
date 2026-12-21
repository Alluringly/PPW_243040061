import { Suspense } from "react";
import {
  createTask,
  deleteTask,
  getTasks,
  toggleTask,
  updateTask,
} from "./actions";

const PRIORITAS = ["Rendah", "Sedang", "Tinggi"];

const WARNA: Record<string, string> = {
  Rendah: "bg-green-100 text-green-800",
  Sedang: "bg-amber-100 text-amber-800",
  Tinggi: "bg-red-100 text-red-800",
};

async function DaftarTugas({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams; // Next.js 16: searchParams berbentuk Promise
  const tasks = await getTasks(q);
  const sekarang = new Date();
  const totalSelesai = tasks.filter((t) => t.selesai).length;

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-sm">
        Daftar Tugas ({tasks.length}) - Selesai: {totalSelesai}
        {q ? ` | hasil pencarian "${q}"` : ""}
      </h2>

      {tasks.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada tugas yang cocok.</p>
      ) : (
        tasks.map((t) => {
          const terlambat = !t.selesai && t.deadline < sekarang;
          return (
            <div
              key={t.id}
              className="border border-slate-200 bg-white p-4 rounded-xl space-y-2 shadow-sm"
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className={`px-2 py-0.5 rounded-full ${WARNA[t.prioritas] ?? WARNA.Sedang}`}>
                  {t.prioritas}
                </span>
                <span className={t.selesai ? "text-green-700" : "text-slate-500"}>
                  {t.selesai ? "Selesai" : "Belum selesai"}
                </span>
                {terlambat && <span className="text-red-600">Terlambat</span>}
              </div>

              {/* UPDATE: ubah judul, deadline, prioritas */}
              <form action={updateTask} className="grid gap-2 md:grid-cols-4">
                <input type="hidden" name="id" value={t.id} />
                <input
                  name="judul"
                  defaultValue={t.judul}
                  className={`md:col-span-2 border border-slate-300 rounded p-2 text-sm ${
                    t.selesai ? "line-through text-slate-400" : ""
                  }`}
                />
                <input
                  type="date"
                  name="deadline"
                  defaultValue={t.deadline.toISOString().slice(0, 10)}
                  className="border border-slate-300 rounded p-2 text-sm"
                />
                <select
                  name="prioritas"
                  defaultValue={t.prioritas}
                  className="border border-slate-300 rounded p-2 text-sm"
                >
                  {PRIORITAS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="md:col-span-4 bg-blue-600 text-white px-3 py-1.5 rounded text-xs w-fit"
                >
                  Simpan Perubahan
                </button>
              </form>

              <div className="flex gap-4 text-xs">
                {/* UPDATE: toggle selesai */}
                <form action={toggleTask}>
                  <input type="hidden" name="id" value={t.id} />
                  <input type="hidden" name="selesai" value={String(t.selesai)} />
                  <button type="submit" className="underline text-slate-700">
                    {t.selesai ? "Tandai belum selesai" : "Tandai selesai"}
                  </button>
                </form>

                {/* DELETE */}
                <form action={deleteTask}>
                  <input type="hidden" name="id" value={t.id} />
                  <button type="submit" className="text-red-600 underline">
                    Hapus Tugas
                  </button>
                </form>
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">TugasKu - To-Do List Mahasiswa</h1>
        <p className="text-sm text-slate-600">Next.js + Prisma ORM + Supabase (PostgreSQL)</p>
      </div>

      {/* CREATE */}
      <form action={createTask} className="space-y-3 border border-slate-200 bg-white p-4 rounded-xl shadow-sm">
        <h2 className="font-semibold text-sm">Tambah Tugas Baru</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            name="judul"
            placeholder="Judul tugas..."
            required
            className="md:col-span-2 border border-slate-300 p-2 rounded text-sm"
          />
          <input
            type="date"
            name="deadline"
            required
            className="border border-slate-300 p-2 rounded text-sm"
          />
          <select
            name="prioritas"
            defaultValue="Sedang"
            className="border border-slate-300 p-2 rounded text-sm"
          >
            {PRIORITAS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded text-sm">
          + Simpan Tugas
        </button>
      </form>

      {/* SEARCH (contains) - memakai form GET sehingga kata kunci masuk ke URL ?q= */}
      <form method="get" className="flex gap-2">
        <input
          name="q"
          placeholder="Cari judul tugas..."
          className="flex-1 border border-slate-300 p-2 rounded text-sm"
        />
        <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded text-sm">
          Cari
        </button>
        <a href="/" className="px-3 py-2 text-sm underline text-slate-600">
          Reset
        </a>
      </form>

      {/* READ */}
      <Suspense fallback={<p className="text-sm text-slate-500">Memuat tugas dari Supabase...</p>}>
        <DaftarTugas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

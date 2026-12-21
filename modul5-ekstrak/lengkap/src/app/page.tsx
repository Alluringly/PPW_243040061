import { Suspense } from "react";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

const KATEGORI = ["Kuliah", "Pribadi", "Umum"];

const WARNA: Record<string, string> = {
  Kuliah: "bg-blue-100 text-blue-800",
  Pribadi: "bg-pink-100 text-pink-800",
  Umum: "bg-gray-100 text-gray-700",
};

async function DaftarCatatan() {
  const notes = await getNotes();

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-sm">Daftar Catatan Tersimpan ({notes.length})</h2>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">Belum ada catatan di database.</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="border p-4 rounded space-y-2 bg-white">
            {/* LABEL KATEGORI (Latihan 2) */}
            <span
              className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${
                WARNA[note.category] ?? WARNA.Umum
              }`}
            >
              {note.category}
            </span>

            {/* FORMULIR UPDATE */}
            <form action={updateNote} className="space-y-2">
              <input type="hidden" name="id" value={note.id} />
              <input
                name="title"
                defaultValue={note.title}
                className="w-full font-semibold border-b pb-1 text-sm"
              />
              <textarea
                name="content"
                defaultValue={note.content}
                className="w-full text-sm border p-2 rounded"
              />
              <select
                name="category"
                defaultValue={note.category}
                className="border p-1 rounded text-xs"
              >
                {KATEGORI.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>{" "}
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
              >
                Simpan Perubahan
              </button>
            </form>

            {/* FORMULIR DELETE */}
            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button type="submit" className="text-red-600 text-xs underline">
                Hapus Catatan
              </button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">Catatan Praktikum (Next.js + Prisma + Supabase)</h1>

      {/* FORMULIR CREATE (dengan pilihan kategori) */}
      <form action={createNote} className="space-y-3 border p-4 rounded bg-white">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>
        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <select name="category" defaultValue="Umum" className="w-full border p-2 rounded text-sm">
          {KATEGORI.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        <button type="submit" className="bg-black text-white px-4 py-2 rounded text-sm">
          Simpan Catatan
        </button>
      </form>

      <Suspense fallback={<p className="text-sm text-gray-500">Memuat catatan dari Supabase...</p>}>
        <DaftarCatatan />
      </Suspense>
    </main>
  );
}

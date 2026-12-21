import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResep({ params }) {
  const { id } = await params; // Wajib await params di Next.js 16

  // Validasi awal: id harus berupa angka
  if (!/^\d+$/.test(id)) notFound();

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, { cache: 'no-store' });

  // ID tidak ada di API publik -> tampilkan halaman 404
  if (res.status === 404) notFound();
  // Error lain -> dilempar ke error.js
  if (!res.ok) throw new Error(`Gagal mengambil detail resep (status ${res.status}).`);

  const resep = await res.json();

  return (
    <section className="space-y-6">
      <Link href="/inspirasi" className="text-sm font-semibold underline text-stone-800">
        &larr; Kembali ke Inspirasi Resep
      </Link>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
          <span>{resep.cuisine}</span>
          <span>Rating: {resep.rating} ({resep.reviewCount} ulasan)</span>
        </div>

        <h1 className="text-2xl font-bold text-stone-900">{resep.name}</h1>

        <p className="text-sm text-stone-600">
          Persiapan: {resep.prepTimeMinutes} menit | Memasak: {resep.cookTimeMinutes} menit |
          Porsi: {resep.servings} | Level: {resep.difficulty} | {resep.caloriesPerServing} kkal/porsi
        </p>

        <div>
          <h2 className="text-base font-bold text-stone-900">Daftar Bahan (Ingredients)</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
            {resep.ingredients.map((bahan, i) => (
              <li key={i}>{bahan}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-bold text-stone-900">Langkah Pembuatan</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
            {resep.instructions.map((langkah, i) => (
              <li key={i}>{langkah}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

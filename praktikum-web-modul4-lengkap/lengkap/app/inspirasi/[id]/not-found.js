import Link from 'next/link';

export default function ResepTidakDitemukan() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center">
      <h2 className="text-lg font-bold text-amber-800">Resep Tidak Ditemukan</h2>
      <p className="mt-1 text-sm text-amber-700">ID resep yang Anda buka tidak ada di API publik.</p>
      <Link href="/inspirasi" className="mt-4 inline-block text-sm font-semibold underline text-amber-900">
        Kembali ke daftar resep
      </Link>
    </div>
  );
}

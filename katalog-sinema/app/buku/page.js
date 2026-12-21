import FilterBuku from '@/components/FilterBuku';
import { daftarBuku } from '@/data/buku';

export const metadata = { title: 'Daftar Buku — FRAME.' };

export default function BukuPage() {
  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">Koleksi bacaan</span>
        <h1 className="page-title">Daftar Buku.</h1>
        <p>Pilih kategori untuk memfilter daftar buku yang tersedia.</p>
      </div>
      <FilterBuku buku={daftarBuku} />
    </>
  );
}

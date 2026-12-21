import { notFound } from 'next/navigation';
import { daftarBuku } from '@/data/buku';

export default async function DetailBukuPage({ params }) {
  const { id } = await params;
  const buku = daftarBuku.find((item) => item.id === id);

  if (!buku) notFound();

  return (
    <div className="about-card">
      <span className="eyebrow">{buku.kategori}</span>
      <h1 className="page-title">{buku.judul}</h1>
      <p>Penulis: {buku.penulis}</p>
      <p>Tahun: {buku.tahun}</p>
    </div>
  );
}

import { koleksi } from '@/data/koleksi';
import FilterKoleksi from '@/components/FilterKoleksi';

export const metadata = { title: 'Katalog — FRAME.' };
export default function KatalogPage() {
  return <><div className="page-intro"><span className="eyebrow">The collection</span><h1 className="page-title">Jelajahi katalog.</h1><p>Kumpulan cerita pilihan dari dunia film, anime, dan serial. Gunakan filter untuk menemukan jenis tontonan yang kamu cari.</p></div><FilterKoleksi items={koleksi} /></>;
}

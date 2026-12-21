import Link from 'next/link';
import { notFound } from 'next/navigation';
import { koleksi } from '@/data/koleksi';
import WatchlistButton from '@/components/WatchlistButton';

export function generateStaticParams() { return koleksi.map((item) => ({ id: item.id })); }

export default async function DetailPage({ params }) {
  const { id } = await params;
  const item = koleksi.find((entry) => entry.id === id);
  if (!item) notFound();
  return <><Link href="/katalog" className="back-link">← Kembali ke katalog</Link><div className="detail-layout"><div className={`detail-poster poster-${item.accent}`}>{item.emoji}</div><article className="detail-copy"><span className="eyebrow">{item.type} · {item.year}</span><h1>{item.title}</h1><p className="detail-meta">Disutradarai / dibuat oleh {item.creator} · ★ {item.rating} / 10</p><div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><h3>Sinopsis</h3><p className="detail-synopsis">{item.synopsis}</p><p className="detail-meta">Status: {item.status}</p><WatchlistButton title={item.title} /></article></div></>;
}

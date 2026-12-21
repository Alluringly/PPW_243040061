import Link from 'next/link';
import { koleksi } from '@/data/koleksi';

export default function HomePage() {
  const pilihan = koleksi.slice(0, 4);
  return (
    <>
      <section className="hero">
        <span className="eyebrow">A curated screen library</span>
        <h1>Stories worth<br />your <em>screen time.</em></h1>
        <p className="hero-copy">Temukan film, anime, dan serial dengan cerita yang membekas. Dari misteri penuh teka-teki sampai thriller psikologis yang bikin berpikir.</p>
        <div className="hero-actions"><Link href="/katalog" className="button button-primary">Jelajahi katalog ↗</Link><Link href="/tentang" className="button button-secondary">Tentang FRAME.</Link></div>
        <span className="hero-note">FILM · ANIME · SERIES</span>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Editor's selection</span><h2>Pilihan minggu ini</h2></div><Link href="/katalog" className="text-link">Lihat semua ↗</Link></div>
        <div className="catalog-grid">{pilihan.map((item) => <Link href={`/katalog/${item.id}`} className="title-card" key={item.id}><div className={`poster poster-${item.accent}`}><span className="poster-emoji">{item.emoji}</span><span className="poster-type">{item.type}</span><span className="poster-year">{item.year}</span></div><div className="card-info"><div className="card-top"><h3>{item.title}</h3><span className="rating">★ {item.rating}</span></div><p>{item.genre} · {item.status}</p><span className="text-link">Lihat detail ↗</span></div></Link>)}</div>
      </section>
      <section className="info-grid"><div className="info-card"><span>⌕</span><h3>Temukan cerita</h3><p>Jelajahi koleksi berdasarkan jenis tontonan dan genre.</p></div><div className="info-card"><span>✦</span><h3>Pilihan terkurasi</h3><p>Daftar pilihan berisi judul film, anime, dan serial dari berbagai genre.</p></div><div className="info-card"><span>＋</span><h3>Buat watchlist</h3><p>Simpan judul favorit sementara melalui tombol interaktif di halaman detail.</p></div></section>
    </>
  );
}

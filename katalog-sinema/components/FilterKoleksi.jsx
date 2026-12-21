'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const filters = ['Semua', 'Anime', 'Film', 'Series'];
export default function FilterKoleksi({ items }) {
  const [active, setActive] = useState('Semua');
  const filtered = useMemo(() => active === 'Semua' ? items : items.filter((item) => item.type === active), [active, items]);
  return (
    <>
      <div className="filter-row" aria-label="Filter kategori">
        {filters.map((filter) => <button type="button" key={filter} onClick={() => setActive(filter)} className={`filter-chip ${active === filter ? 'selected' : ''}`}>{filter}</button>)}
        <span className="muted small result-count">{filtered.length} judul</span>
      </div>
      <div className="catalog-grid">
        {filtered.map((item) => <Link href={`/katalog/${item.id}`} className="title-card" key={item.id}>
          <div className={`poster poster-${item.accent}`}><span className="poster-emoji">{item.emoji}</span><span className="poster-type">{item.type}</span><span className="poster-year">{item.year}</span></div>
          <div className="card-info"><div className="card-top"><h3>{item.title}</h3><span className="rating">★ {item.rating}</span></div><p>{item.genre} · {item.status}</p><span className="text-link">Lihat detail ↗</span></div>
        </Link>)}
      </div>
      {filtered.length === 0 && <p className="empty-state">Belum ada judul dalam kategori ini.</p>}
    </>
  );
}

'use client';

import { useState } from 'react';

export default function WatchlistButton({ title }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="watch-action">
      <button className={`button ${saved ? 'button-saved' : 'button-primary'}`} onClick={() => setSaved((value) => !value)} type="button">
        {saved ? '✓ Ditambahkan ke watchlist' : '+ Tambahkan ke watchlist'}
      </button>
      <span className="muted small">{saved ? `${title} tersimpan di daftar pilihanmu.` : 'Simpan judul ini untuk ditonton nanti.'}</span>
    </div>
  );
}

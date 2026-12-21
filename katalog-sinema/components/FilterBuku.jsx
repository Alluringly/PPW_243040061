'use client';

import { useState } from 'react';

const kategoriBuku = ['Semua', 'Pemrograman', 'Web', 'UI/UX', 'Sistem', 'Umum'];

export default function FilterBuku({ buku }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const bukuTampil = kategoriAktif === 'Semua'
    ? buku
    : buku.filter((item) => item.kategori === kategoriAktif);

  return (
    <>
      <div className="filter-row">
        {kategoriBuku.map((kategori) => (
          <button
            key={kategori}
            type="button"
            onClick={() => setKategoriAktif(kategori)}
            className={`filter-chip ${kategoriAktif === kategori ? 'selected' : ''}`}
          >
            {kategori}
          </button>
        ))}
        <span className="muted small result-count">{bukuTampil.length} buku</span>
      </div>

      <div className="catalog-grid">
        {bukuTampil.map((item) => (
          <article className="about-card" key={item.id}>
            <span className="eyebrow">{item.kategori}</span>
            <h2 style={{marginTop: 12}}>{item.judul}</h2>
            <p>Penulis: {item.penulis}</p>
            <p style={{marginTop: 6}}>Tahun: {item.tahun}</p>
          </article>
        ))}
      </div>

      {bukuTampil.length === 0 && (
        <p className="empty-state">Belum ada buku pada kategori ini.</p>
      )}
    </>
  );
}

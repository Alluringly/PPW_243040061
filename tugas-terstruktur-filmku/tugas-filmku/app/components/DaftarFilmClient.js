'use client';

import { useEffect, useState } from 'react';

const STATUS_LIST = ['Ingin Ditonton', 'Sedang Ditonton', 'Selesai'];
const FILTER_LIST = ['Semua', ...STATUS_LIST];

export default function DaftarFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [judul, setJudul] = useState('');
  const [genre, setGenre] = useState('');
  const [tahun, setTahun] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatFilm(kata = cari, st = filterStatus) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (st !== 'Semua') params.set('status', st);
      const res = await fetch(`/api/film?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar film.');
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/film');
        if (!res.ok) throw new Error('Gagal memuat daftar film.');
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/film', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, genre, tahun: Number(tahun) }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan film.');
      return;
    }
    setJudul('');
    setGenre('');
    setTahun('');
    muatFilm();
  }

  async function ubahFilm(id, perubahan) {
    setPesanError('');
    const res = await fetch(`/api/film/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(perubahan),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal memperbarui film.');
      return;
    }
    muatFilm();
  }

  async function handleHapus(id) {
    setPesanError('');
    const res = await fetch(`/api/film/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus film.');
      return;
    }
    muatFilm();
  }

  const totalSelesai = daftarFilm.filter((f) => f.status === 'Selesai').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Daftar Tonton FilmKu</h1>
          <p className="text-sm text-slate-600">Kelola daftar film melalui Route Handler /api/film.</p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{daftarFilm.length}</div>
            <div className="text-[11px] font-semibold text-slate-500">TOTAL</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{totalSelesai}</div>
            <div className="text-[11px] font-semibold text-slate-500">SELESAI</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Tambah Film (POST /api/film)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input type="text" placeholder="Judul film" value={judul} onChange={(e) => setJudul(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm" />
          <input type="text" placeholder="Genre (mis. Drama)" value={genre} onChange={(e) => setGenre(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm" />
          <input type="number" placeholder="Tahun rilis" value={tahun} onChange={(e) => setTahun(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm" />
          <button type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            + Simpan Film
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input type="text" placeholder="Cari judul film..." value={cari} onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" />
          <button onClick={() => muatFilm(cari, filterStatus)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Cari
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTER_LIST.map((st) => (
            <button key={st} onClick={() => { setFilterStatus(st); muatFilm(cari, st); }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterStatus === st
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}>
              {st}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/film...</p>
      ) : daftarFilm.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada film yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => (
            <div key={film.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="uppercase">{film.genre} | {film.tahun}</span>
                  <span>{film.rating ? `Rating: ${film.rating}/10` : 'Belum dinilai'}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-900">{film.judul}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                <select value={film.status} onChange={(e) => ubahFilm(film.id, { status: e.target.value })}
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-800">
                  {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select value={film.rating ?? ''}
                  onChange={(e) => ubahFilm(film.id, { rating: e.target.value ? Number(e.target.value) : null })}
                  className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-800">
                  <option value="">Rating...</option>
                  {[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <button onClick={() => handleHapus(film.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100">
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

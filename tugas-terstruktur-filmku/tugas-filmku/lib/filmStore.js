// Penyimpanan sementara di memori server (globalThis agar tidak reset saat Hot Reload)
export const STATUS_VALID = ['Ingin Ditonton', 'Sedang Ditonton', 'Selesai'];

const dataAwal = [
  { id: 1, judul: 'Inception', genre: 'Sci-Fi', tahun: 2010, status: 'Selesai', rating: 9 },
  { id: 2, judul: 'Laskar Pelangi', genre: 'Drama', tahun: 2008, status: 'Ingin Ditonton', rating: null },
  { id: 3, judul: 'Parasite', genre: 'Thriller', tahun: 2019, status: 'Sedang Ditonton', rating: null },
];

if (!globalThis.daftarFilmStore) {
  globalThis.daftarFilmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmStore = daftarBaru;
}

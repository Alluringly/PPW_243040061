import Link from 'next/link';
export const metadata = { title: 'Watchlist — FRAME.' };
export default function FavoritPage() {
  return <><div className="page-intro"><span className="eyebrow">Your personal list</span><h1 className="page-title">Watchlist.</h1><p>Tempat untuk mengingat judul yang ingin kamu tonton berikutnya.</p></div><div className="about-card"><h2>Mulai susun daftar tontonanmu</h2><p>Tombol watchlist pada halaman detail saat ini menggunakan state lokal React. Coba buka salah satu judul, lalu tekan tombol “Tambahkan ke watchlist” untuk melihat interaksinya.</p><Link href="/katalog" className="button button-primary" style={{marginTop:22}}>Pilih judul ↗</Link></div><div className="watchlist-note">Catatan: status simpan pada versi praktikum ini hanya berlaku selama halaman detail masih aktif dan belum disimpan ke database atau localStorage.</div></>;
}

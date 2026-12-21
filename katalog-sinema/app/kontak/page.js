import Link from 'next/link';

export const metadata = { title: 'Kontak — FRAME.' };

export default function KontakPage() {
  return (
    <>
      <div className="page-intro">
        <span className="eyebrow">Hubungi kami</span>
        <h1 className="page-title">Kontak & Jam Layanan.</h1>
        <p>Informasi layanan dan kontak pustakawan untuk membantu kebutuhan pengunjung.</p>
      </div>

      <div className="about-grid">
        <section className="about-card">
          <h2>Jam Layanan</h2>
          <p>Senin–Jumat: 08.00–16.00 WIB</p>
          <p style={{marginTop: 10}}>Sabtu: 08.00–12.00 WIB</p>
          <p style={{marginTop: 10}}>Minggu dan hari libur: Tutup</p>
        </section>

        <section className="about-card">
          <h2>Kontak Pustakawan</h2>
          <p><b>Nama:</b> Pustakawan FRAME.</p>
          <p style={{marginTop: 10}}><b>Email:</b> pustakawan@frame.local</p>
          <p style={{marginTop: 10}}><b>Telepon:</b> (022) 1234-5678</p>
          <Link href="/buku" className="button button-primary" style={{marginTop: 22}}>
            Lihat koleksi buku ↗
          </Link>
        </section>
      </div>
    </>
  );
}

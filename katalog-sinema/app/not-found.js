import Link from 'next/link';
export default function NotFound() {
  return <div className="about-card" style={{textAlign:'center',padding:'65px 25px'}}><span className="eyebrow">Page not found</span><h1 style={{font:'700 76px Space Grotesk',margin:'18px 0 5px',color:'var(--accent)'}}>404</h1><h2>Frame ini tidak ditemukan.</h2><p>Alamat yang kamu buka tidak tersedia atau judul yang dicari belum ada di katalog.</p><Link href="/katalog" className="button button-primary" style={{marginTop:18}}>Kembali ke katalog ↗</Link></div>;
}

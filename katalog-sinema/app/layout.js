import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'FRAME. — Katalog Film & Anime',
  description: 'Katalog pilihan film, anime, dan serial untuk para penikmat cerita.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="main-wrap">{children}</main>
        <footer className="site-footer"><div className="footer-inner"><span className="footer-brand">FRAME.</span><span>Curated stories for curious minds · 2026</span><span>Project Next.js 16 — Praktikum Web</span></div></footer>
      </body>
    </html>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Beranda' },
  { href: '/katalog', label: 'Katalog' },
  { href: '/favorit', label: 'Watchlist' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/buku', label: 'Buku' },
  { href: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Navigasi utama">
        <Link href="/" className="brand"><span className="brand-mark">▶</span><span>FRAME<span className="brand-dot">.</span></span></Link>
        <div className="nav-links">
          {links.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return <Link key={item.href} href={item.href} className={`nav-link ${active ? 'active' : ''}`}>{item.label}</Link>;
          })}
        </div>
      </nav>
    </header>
  );
}

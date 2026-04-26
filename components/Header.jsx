'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const isActive = (h) => pathname === h;
  const role = user?.role;

  return (
    <header className="site-header" role="banner">
      <div className="desktop-pill">
        <nav className="nav-left" aria-label="Navigation principale">
          <Link className={`nav-link${isActive('/') ? ' active' : ''}`} href="/">Accueil</Link>
          <Link className={`nav-link${isActive('/a-propos') ? ' active' : ''}`} href="/a-propos">À propos</Link>
          {isAuthenticated && (role === 'owner' || role === 'admin') && (
            <Link className={`nav-link${isActive('/mes-annonces') ? ' active' : ''}`} href="/mes-annonces">Mes annonces</Link>
          )}
          {isAuthenticated && role === 'admin' && (
            <Link className={`nav-link${isActive('/admin') ? ' active' : ''}`} href="/admin">Admin</Link>
          )}
        </nav>
        <Link className="logo-center" href="/" aria-label="Kasa – accueil">
          <Image src="/logo.svg" alt="Kasa" width={110} height={52} priority />
        </Link>
        <nav className="nav-right" aria-label="Actions utilisateur">
          {isAuthenticated && (
            <>
              <Link className={`icon-link${isActive('/favoris') ? ' active' : ''}`} href="/favoris" aria-label="Favoris">♥</Link>
              <span className="separator" aria-hidden="true" />
              <Link className={`icon-link${isActive('/messagerie') ? ' active' : ''}`} href="/messagerie" aria-label="Messages">💬</Link>
              <span className="separator" aria-hidden="true" />
              <Link className={`nav-link${isActive('/profil') ? ' active' : ''}`} href="/profil">{user?.name || 'Profil'}</Link>
              <span className="separator" aria-hidden="true" />
              <button className="nav-cta" onClick={logout} style={{background:'none',border:'none',cursor:'pointer'}}>Déconnexion</button>
            </>
          )}
          {!isAuthenticated && (
            <Link className={`nav-cta${isActive('/connexion') ? ' active' : ''}`} href="/connexion">Connexion</Link>
          )}
        </nav>
      </div>
      <div className="mobile-bar">
        <Link href="/"><Image src="/logo-footer.svg" alt="Kasa" width={42} height={42} /></Link>
        <button className="burger" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>☰</button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import MobileMenu from './MobileMenu';
import s from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const isActive = (h) => pathname === h;
  const role = user?.role;

  return (
    <header className={s.header} role="banner">
      <div className={s.pill}>
        <nav className={s.navLeft} aria-label="Navigation principale">
          <Link className={`${s.navLink}${isActive('') ? ` ${s.active}` : ''}`} href="/">Accueil</Link>
          <Link className={`${s.navLink}${isActive('/a-propos') ? ` ${s.active}` : ''}`} href="/a-propos">À propos</Link>
          {isAuthenticated && (role === 'owner' || role === 'admin') && (
            <Link className={`${s.navLink}${isActive('/mes-annonces') ? ` ${s.active}` : ''}`} href="/mes-annonces">Mes annonces</Link>
          )}
          {isAuthenticated && role === 'admin' && (
            <Link className={`${s.navLink}${isActive('/admin') ? ` ${s.active}` : ''}`} href="/admin">Admin</Link>
          )}
        </nav>
        <Link className={s.logoCenter} href="/" aria-label="Kasa – accueil">
          <Image src="/logo.svg" alt="Kasa" width={110} height={52} priority />
        </Link>
        <nav className={s.navRight} aria-label="Actions utilisateur">
          {isAuthenticated && (
            <>
              <Link className={s.iconLink} href="/favoris" aria-label="Favoris">♥</Link>
              <span className={s.separator} aria-hidden="true" />
              <Link className={s.iconLink} href="/messagerie" aria-label="Messages">💬</Link>
              <span className={s.separator} aria-hidden="true" />
              <Link className={s.navLink} href="/profil">{user?.name || 'Profil'}</Link>
              <span className={s.separator} aria-hidden="true" />
              <button className={s.navCta} onClick={logout}>Déconnexion</button>
            </>
          )}
          {!isAuthenticated && <Link className={s.navCta} href="/connexion">Connexion</Link>}
        </nav>
      </div>
      <div className={s.mobileBar}>
        <Link href="/"><Image src="/logo-footer.svg" alt="Kasa" width={42} height={42} /></Link>
        <button className={s.burger} type="button" aria-label="Menu" onClick={() => setMenuOpen(true)}>☰</button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

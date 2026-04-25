/**
 * @module components/Header
 * @description Composant Header réutilisable – barre de navigation principale.
 * Affiche un "pill" desktop centré (nav gauche · logo · nav droite) et
 * une barre mobile avec menu burger. Affiche l'état de connexion de
 * l'utilisateur et adapte les liens en conséquence.
 *
 * Client Component : gère l'état du menu mobile, le pathname actif et
 * l'état d'authentification via useAuth().
 */
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';
import MobileMenu from './MobileMenu';

/**
 * Header du site Kasa.
 * @returns {JSX.Element}
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();

  const isActive = (href) => pathname === href;

  return (
    <header className="site-header" role="banner">
      {/* ── Desktop pill navigation ── */}
      <div className="desktop-pill">
        <nav className="nav-left" aria-label="Navigation principale">
          <Link className={`nav-link${isActive('/') ? ' active' : ''}`} href="/">
            Accueil
          </Link>
          <Link className={`nav-link${isActive('/a-propos') ? ' active' : ''}`} href="/a-propos">
            À propos
          </Link>
        </nav>

        <Link className="logo-center" href="/" aria-label="Kasa - retour à l'accueil">
          <Image src="/logo.svg" alt="Kasa" width={110} height={52} priority />
        </Link>

        <nav className="nav-right" aria-label="Actions utilisateur">
          <Link className={`icon-link${isActive('/favoris') ? ' active' : ''}`} href="/favoris" aria-label="Voir mes favoris">
            ♥
          </Link>
          <span className="separator" aria-hidden="true" />
          <Link className={`icon-link${isActive('/messagerie') ? ' active' : ''}`} href="/messagerie" aria-label="Accéder à la messagerie">
            💬
          </Link>
          <span className="separator" aria-hidden="true" />
          {isAuthenticated ? (
            <button
              className="nav-cta"
              onClick={logout}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Se déconnecter"
            >
              {user?.name || 'Déconnexion'} ✕
            </button>
          ) : (
            <Link className={`nav-cta${isActive('/connexion') ? ' active' : ''}`} href="/connexion">
              Connexion
            </Link>
          )}
        </nav>
      </div>

      {/* ── Mobile bar ── */}
      <div className="mobile-bar">
        <Link href="/" aria-label="Kasa - retour à l'accueil">
          <Image src="/logo-footer.svg" alt="Kasa" width={42} height={42} />
        </Link>
        <button
          className="burger"
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

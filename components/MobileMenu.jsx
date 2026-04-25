/**
 * @module components/MobileMenu
 * @description Menu mobile en overlay plein écran.
 * Affiche les liens de navigation et l'état de connexion.
 * Client Component : gère les interactions et l'état d'auth.
 */
'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

/**
 * @param {{ open: boolean, onClose: () => void }} props
 * @returns {JSX.Element}
 */
export default function MobileMenu({ open, onClose }) {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
  };

  return (
    <div id="mobile-menu" className="mobile-menu" hidden={!open}>
      <button
        className="mobile-close"
        type="button"
        aria-label="Fermer le menu"
        onClick={onClose}
      >
        ×
      </button>
      <nav aria-label="Navigation mobile" onClick={onClose}>
        <Link href="/">Accueil</Link>
        <Link href="/a-propos">À propos</Link>
        <Link href="/favoris">Favoris</Link>
        <Link href="/messagerie">Messagerie</Link>
        {isAuthenticated ? (
          <button
            onClick={(e) => { e.stopPropagation(); handleLogout(); }}
            style={{
              display: 'block', width: '100%', textAlign: 'left',
              padding: '14px 0', fontSize: '18px',
              borderBottom: '1px solid var(--line)',
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--primary)', fontWeight: 600,
            }}
          >
            Déconnexion ({user?.name})
          </button>
        ) : (
          <>
            <Link href="/connexion">Connexion</Link>
            <Link href="/inscription">Inscription</Link>
          </>
        )}
      </nav>
    </div>
  );
}

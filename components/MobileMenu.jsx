/**
 * @module components/MobileMenu
 * @description Menu mobile en overlay plein écran.
 * S'affiche / se masque via l'attribut HTML hidden, piloté par la prop `open`.
 * Client Component : gère les interactions utilisateur (fermeture).
 */
'use client';

import Link from 'next/link';

/**
 * @param {{ open: boolean, onClose: () => void }} props
 * @returns {JSX.Element}
 */
export default function MobileMenu({ open, onClose }) {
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
        <Link href="/connexion">Connexion</Link>
        <Link href="/inscription">Inscription</Link>
      </nav>
    </div>
  );
}

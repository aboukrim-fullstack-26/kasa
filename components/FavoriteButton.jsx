/**
 * @module components/FavoriteButton
 * @description Bouton "favori" réutilisable (cœur).
 * Persiste les favoris dans le localStorage du navigateur sous la clé
 * `kasa:favorites`. Le composant expose deux variantes visuelles :
 * - `variant="small"` : icône compacte sur les cartes (heart-btn)
 * - `variant="large"` : bouton étendu sur la page détail (favorite-large)
 *
 * Client Component car il accède au localStorage et gère un état local.
 */
'use client';

import { useState, useEffect, useCallback } from 'react';

/** @constant {string} Clé localStorage pour stocker les IDs favoris */
const FAVORITES_KEY = 'kasa:favorites';

/**
 * Lit la liste des IDs favoris depuis le localStorage.
 * @returns {string[]} Tableau d'identifiants de propriétés
 */
export function readFavorites() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Écrit la liste des IDs favoris dans le localStorage.
 * @param {string[]} ids - Tableau d'identifiants à persister
 */
export function writeFavorites(ids) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

/**
 * Bouton favori avec persistance localStorage.
 * @param {{ id: string, variant?: 'small' | 'large' }} props
 * @returns {JSX.Element}
 */
export default function FavoriteButton({ id, variant = 'small' }) {
  const [active, setActive] = useState(false);

  /* Synchronise l'état avec le localStorage au montage */
  useEffect(() => {
    setActive(readFavorites().includes(id));
  }, [id]);

  /** Bascule l'état favori pour cette propriété */
  const toggle = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      const favs = readFavorites();
      const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
      writeFavorites(next);
      setActive(next.includes(id));
      // Notifie les autres onglets / composants via l'event storage
      window.dispatchEvent(new Event('favorites-changed'));
    },
    [id],
  );

  if (variant === 'large') {
    return (
      <button
        type="button"
        className={`favorite-large${active ? ' active' : ''}`}
        onClick={toggle}
        aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        aria-pressed={active}
        data-testid="favorite-button"
      >
        {active ? '♥' : '♡'} Favori
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`heart-btn${active ? ' active' : ''}`}
      onClick={toggle}
      aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={active}
      data-testid="favorite-button"
    >
      {active ? '♥' : '♡'}
    </button>
  );
}

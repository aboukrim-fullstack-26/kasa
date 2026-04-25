/**
 * @module components/FavoriteButton
 * @description Bouton "favori" réutilisable (cœur) avec double stratégie :
 *
 * - **Utilisateur non connecté** : persiste dans le localStorage (mode offline/mock).
 * - **Utilisateur connecté** : appelle l'API Express.js pour persister en BDD
 *   (POST/DELETE /api/properties/:id/favorite) ET synchronise le localStorage.
 *
 * Expose deux variantes visuelles : `small` (carte) et `large` (page détail).
 * Client Component (accès au localStorage, useAuth, état local).
 */
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { addFavoriteApi, removeFavoriteApi } from '@/lib/api';

/** @constant {string} Clé localStorage pour les IDs favoris */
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
 * Bouton favori avec persistance localStorage + API.
 * @param {{ id: string, variant?: 'small' | 'large' }} props
 * @returns {JSX.Element}
 */
export default function FavoriteButton({ id, variant = 'small' }) {
  const [active, setActive] = useState(false);
  const { isAuthenticated, token } = useAuth();

  useEffect(() => {
    setActive(readFavorites().includes(id));
  }, [id]);

  /** Bascule l'état favori (localStorage + API si connecté) */
  const toggle = useCallback(
    async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const favs = readFavorites();
      const willAdd = !favs.includes(id);
      const next = willAdd ? [...favs, id] : favs.filter((x) => x !== id);
      writeFavorites(next);
      setActive(willAdd);
      window.dispatchEvent(new Event('favorites-changed'));

      // Synchronise avec l'API si l'utilisateur est connecté
      if (isAuthenticated && token) {
        try {
          if (willAdd) {
            await addFavoriteApi(id, token);
          } else {
            await removeFavoriteApi(id, token);
          }
        } catch {
          // Silencieux : le localStorage reste la source de vérité locale
        }
      }
    },
    [id, isAuthenticated, token],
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

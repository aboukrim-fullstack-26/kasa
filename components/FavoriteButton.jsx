/**
 * @module components/FavoriteButton
 * @description Bouton "favori" réutilisable (cœur) utilisant le FavoritesContext.
 *
 * L'état favori est géré par le Context React (FavoritesProvider) qui
 * synchronise automatiquement avec le localStorage. Quand l'utilisateur
 * est connecté, un appel API est aussi effectué en arrière-plan.
 *
 * Deux variantes visuelles : `small` (carte) et `large` (page détail).
 * Client Component (accès au Context, useAuth, interactions).
 *
 * Répond à l'exigence du backlog : "Stockage local avec Context ET localStorage".
 */
'use client';

import { useCallback } from 'react';
import { useFavorites } from '@/lib/FavoritesContext';
import { useAuth } from '@/lib/AuthContext';
import { addFavoriteApi, removeFavoriteApi } from '@/lib/api';

/**
 * Lecture des favoris depuis le localStorage (pour les tests uniquement).
 * En production, utiliser le hook useFavorites().
 * @returns {string[]}
 */
export function readFavorites() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('kasa:favorites');
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : [];
  } catch { return []; }
}

/**
 * Écriture des favoris dans le localStorage (pour les tests uniquement).
 * @param {string[]} ids
 */
export function writeFavorites(ids) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('kasa:favorites', JSON.stringify(ids));
}

/**
 * Bouton favori avec Context + localStorage + API.
 * @param {{ id: string, variant?: 'small' | 'large' }} props
 * @returns {JSX.Element}
 */
export default function FavoriteButton({ id, variant = 'small' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated, token } = useAuth();
  const active = isFavorite(id);

  /** Bascule l'état favori (Context + localStorage + API si connecté) */
  const toggle = useCallback(
    async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willAdd = !active;
      toggleFavorite(id);

      // Synchronise avec l'API si l'utilisateur est connecté
      if (isAuthenticated && token) {
        try {
          if (willAdd) await addFavoriteApi(id, token);
          else await removeFavoriteApi(id, token);
        } catch {
          // Silencieux : le Context/localStorage reste la source de vérité locale
        }
      }
    },
    [id, active, isAuthenticated, token, toggleFavorite],
  );

  if (variant === 'large') {
    return (
      <button type="button" className={`favorite-large${active ? ' active' : ''}`}
        onClick={toggle} aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        aria-pressed={active} data-testid="favorite-button">
        {active ? '♥' : '♡'} Favori
      </button>
    );
  }

  return (
    <button type="button" className={`heart-btn${active ? ' active' : ''}`}
      onClick={toggle} aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={active} data-testid="favorite-button">
      {active ? '♥' : '♡'}
    </button>
  );
}

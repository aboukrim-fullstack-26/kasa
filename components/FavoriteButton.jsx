'use client';
import { useCallback } from 'react';
import { useFavorites } from '@/lib/FavoritesContext';
import { useAuth } from '@/lib/AuthContext';
import { addFavoriteApi, removeFavoriteApi } from '@/lib/api';
import s from './FavoriteButton.module.css';

export function readFavorites() {
  if (typeof window === 'undefined') return [];
  try { const raw = localStorage.getItem('kasa:favorites'); const arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr.filter(x => typeof x === 'string') : []; } catch { return []; }
}
export function writeFavorites(ids) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('kasa:favorites', JSON.stringify(ids));
}

export default function FavoriteButton({ id, variant = 'small' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated, token } = useAuth();
  const active = isFavorite(id);

  const toggle = useCallback(async (e) => {
    e.preventDefault(); e.stopPropagation();
    const willAdd = !active;
    toggleFavorite(id);
    if (isAuthenticated && token) {
      try { if (willAdd) await addFavoriteApi(id, token); else await removeFavoriteApi(id, token); } catch {}
    }
  }, [id, active, isAuthenticated, token, toggleFavorite]);

  if (variant === 'large') {
    return (
      <button type="button" className={`${s.favLarge}${active ? ` ${s.active}` : ''}`}
        onClick={toggle} aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        aria-pressed={active} data-testid="favorite-button">
        {active ? '♥' : '♡'} Favori
      </button>
    );
  }

  return (
    <button type="button" className={`${s.heartBtn}${active ? ` ${s.active}` : ''}`}
      onClick={toggle} aria-label={active ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      aria-pressed={active} data-testid="favorite-button">
      {active ? '♥' : '♡'}
    </button>
  );
}

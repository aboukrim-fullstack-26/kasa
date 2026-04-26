/**
 * @module lib/FavoritesContext
 * @description Contexte React pour la gestion centralisée des favoris.
 *
 * Stocke les IDs des propriétés favorites dans un état React (Context)
 * synchronisé avec le localStorage sous la clé `kasa:favorites`.
 * Écoute l'événement `storage` pour la synchronisation multi-onglets.
 *
 * Ce pattern répond à l'exigence du Product Backlog :
 * "Stockage local avec Context ET LocalStorage".
 *
 * Client Component obligatoire (accès au localStorage + état React).
 */
'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

/** @type {React.Context} */
const FavoritesContext = createContext(null);

/** @constant {string} Clé localStorage pour les IDs favoris */
const FAVORITES_KEY = 'kasa:favorites';

/**
 * Lit les favoris depuis le localStorage.
 * @returns {string[]}
 */
function readFromStorage() {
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
 * Écrit les favoris dans le localStorage.
 * @param {string[]} ids
 */
function writeToStorage(ids) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

/**
 * Provider du contexte favoris.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);

  /* Charge les favoris depuis le localStorage au montage */
  useEffect(() => {
    setFavoriteIds(readFromStorage());

    /** Synchronise avec les autres onglets via l'événement storage */
    const handleStorage = () => setFavoriteIds(readFromStorage());
    window.addEventListener('storage', handleStorage);
    window.addEventListener('favorites-changed', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('favorites-changed', handleStorage);
    };
  }, []);

  /**
   * Vérifie si une propriété est dans les favoris.
   * @param {string} id
   * @returns {boolean}
   */
  const isFavorite = useCallback((id) => favoriteIds.includes(id), [favoriteIds]);

  /**
   * Ajoute une propriété aux favoris.
   * @param {string} id
   */
  const addFavorite = useCallback((id) => {
    setFavoriteIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeToStorage(next);
      window.dispatchEvent(new Event('favorites-changed'));
      return next;
    });
  }, []);

  /**
   * Retire une propriété des favoris.
   * @param {string} id
   */
  const removeFavorite = useCallback((id) => {
    setFavoriteIds((prev) => {
      const next = prev.filter((x) => x !== id);
      writeToStorage(next);
      window.dispatchEvent(new Event('favorites-changed'));
      return next;
    });
  }, []);

  /**
   * Bascule l'état favori d'une propriété.
   * @param {string} id
   */
  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      writeToStorage(next);
      window.dispatchEvent(new Event('favorites-changed'));
      return next;
    });
  }, []);

  const value = {
    favoriteIds,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

/**
 * Hook pour accéder au contexte favoris.
 * @returns {{ favoriteIds: string[], isFavorite: (id:string)=>boolean, addFavorite: (id:string)=>void, removeFavorite: (id:string)=>void, toggleFavorite: (id:string)=>void }}
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites doit être utilisé dans un FavoritesProvider');
  }
  return context;
}

/**
 * @module app/favoris/FavoritesGrid
 * @description Grille de favoris filtrée côté client.
 * Lit les IDs favoris du localStorage, puis filtre la liste des propriétés
 * reçue en prop pour n'afficher que celles marquées comme favorites.
 *
 * Écoute l'événement custom "favorites-changed" pour se mettre à jour
 * en temps réel lorsqu'un favori est ajouté/retiré depuis un autre composant.
 */
'use client';

import { useState, useEffect, useCallback } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { readFavorites } from '@/components/FavoriteButton';

/**
 * Grille affichant uniquement les propriétés favorites.
 * @param {{ properties: Array }} props
 * @returns {JSX.Element}
 */
export default function FavoritesGrid({ properties }) {
  const [favoriteIds, setFavoriteIds] = useState([]);

  /** Recharge les favoris depuis le localStorage */
  const refresh = useCallback(() => {
    setFavoriteIds(readFavorites());
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener('favorites-changed', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('favorites-changed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  const filtered = properties.filter((p) => favoriteIds.includes(p.id));

  if (filtered.length === 0) {
    return (
      <p className="empty-state">
        Vous n&apos;avez pas encore ajouté de favoris. Parcourez l&apos;accueil et
        cliquez sur le cœur d&apos;un logement pour l&apos;enregistrer ici.
      </p>
    );
  }

  return (
    <section className="property-grid" aria-label="Logements favoris">
      {filtered.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </section>
  );
}

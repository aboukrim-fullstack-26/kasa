/**
 * @module components/SearchFilter
 * @description Barre de recherche et filtres pour les propriétés.
 * Permet la recherche par texte, le tri (prix, nom, rating) et le filtrage par tag.
 * Client Component (état contrôlé).
 */
'use client';

import { useState, useMemo } from 'react';

const SORT_OPTIONS = [
  { value: 'default', label: 'Tri par défaut' },
  { value: 'price-asc', label: 'Prix ↑ croissant' },
  { value: 'price-desc', label: 'Prix ↓ décroissant' },
  { value: 'name-asc', label: 'Nom A → Z' },
  { value: 'name-desc', label: 'Nom Z → A' },
  { value: 'rating-desc', label: 'Meilleures notes' },
];

/**
 * @param {{ properties: Array, onFilter: (filtered: Array) => void, getPrice: (p) => number }} props
 */
export default function SearchFilter({ properties, onFilter, getPrice }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [tagFilter, setTagFilter] = useState('');

  const allTags = useMemo(() => {
    const set = new Set();
    properties.forEach(p => (p.tags || []).forEach(t => set.add(typeof t === 'string' ? t : t.name)));
    return Array.from(set).sort();
  }, [properties]);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }
    if (tagFilter) {
      result = result.filter(p =>
        (p.tags || []).some(t => (typeof t === 'string' ? t : t.name) === tagFilter)
      );
    }
    if (sort !== 'default') {
      result.sort((a, b) => {
        switch (sort) {
          case 'price-asc': return (getPrice(a)) - (getPrice(b));
          case 'price-desc': return (getPrice(b)) - (getPrice(a));
          case 'name-asc': return a.title.localeCompare(b.title);
          case 'name-desc': return b.title.localeCompare(a.title);
          case 'rating-desc': return (Number(b.rating || b.rating_avg || 0)) - (Number(a.rating || a.rating_avg || 0));
          default: return 0;
        }
      });
    }
    onFilter(result);
    return result;
  }, [query, sort, tagFilter, properties]);

  return (
    <div className="search-bar" role="search" aria-label="Rechercher un logement">
      <input
        type="search"
        placeholder="Rechercher un logement, une ville..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        aria-label="Recherche"
      />
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Trier par">
        {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {allTags.length > 0 && (
        <select value={tagFilter} onChange={e => setTagFilter(e.target.value)} aria-label="Filtrer par catégorie">
          <option value="">Toutes catégories</option>
          {allTags.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      )}
      <span className="filter-count">{filtered.length} logement{filtered.length > 1 ? 's' : ''}</span>
    </div>
  );
}

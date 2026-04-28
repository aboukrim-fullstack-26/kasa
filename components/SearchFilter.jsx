/**
 * @module components/SearchFilter
 * @description Barre de recherche et filtres pour les propriétés.
 * Recherche texte, tri, filtre par tags cliquables (chips).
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
  const [activeTags, setActiveTags] = useState([]);

  /** Collecte tous les tags uniques depuis les propriétés */
  const allTags = useMemo(() => {
    const set = new Set();
    properties.forEach(p =>
      (p.tags || []).forEach(t => set.add(typeof t === 'string' ? t : t.name))
    );
    return Array.from(set).sort();
  }, [properties]);

  /** Toggle un tag dans le filtre actif */
  const toggleTag = (tag) => {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  /** Réinitialise tous les filtres */
  const resetAll = () => {
    setQuery('');
    setSort('default');
    setActiveTags([]);
  };

  const hasFilters = query || sort !== 'default' || activeTags.length > 0;

  /** Filtrage + tri combinés */
  const filtered = useMemo(() => {
    let result = [...properties];

    // Filtre texte
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }

    // Filtre par tags (intersection : la propriété doit avoir TOUS les tags sélectionnés)
    if (activeTags.length > 0) {
      result = result.filter(p => {
        const propTags = (p.tags || []).map(t => typeof t === 'string' ? t : t.name);
        return activeTags.every(tag => propTags.includes(tag));
      });
    }

    // Tri
    if (sort !== 'default') {
      result.sort((a, b) => {
        switch (sort) {
          case 'price-asc': return getPrice(a) - getPrice(b);
          case 'price-desc': return getPrice(b) - getPrice(a);
          case 'name-asc': return a.title.localeCompare(b.title);
          case 'name-desc': return b.title.localeCompare(a.title);
          case 'rating-desc': return (Number(b.rating || b.rating_avg || 0)) - (Number(a.rating || a.rating_avg || 0));
          default: return 0;
        }
      });
    }

    onFilter(result);
    return result;
  }, [query, sort, activeTags, properties]);

  return (
    <div className="search-filter-wrapper" role="search" aria-label="Rechercher et filtrer les logements">
      {/* ── Barre recherche + tri ── */}
      <div className="search-bar">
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
        <span className="filter-count">
          {filtered.length} logement{filtered.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Tags cliquables ── */}
      {allTags.length > 0 && (
        <div className="search-tags" aria-label="Filtrer par catégorie">
          {allTags.map(tag => (
            <button
              key={tag}
              type="button"
              className={`search-tag${activeTags.includes(tag) ? ' active' : ''}`}
              onClick={() => toggleTag(tag)}
              aria-pressed={activeTags.includes(tag)}
            >
              {tag}
            </button>
          ))}
          {hasFilters && (
            <button type="button" className="search-tag reset" onClick={resetAll} aria-label="Réinitialiser les filtres">
              ✕ Réinitialiser
            </button>
          )}
        </div>
      )}
    </div>
  );
}

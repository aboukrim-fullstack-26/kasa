/**
 * @module components/SearchFilter
 * @description Barre de recherche avancée avec filtres par catégories et équipements.
 * Recherche texte, tri, filtres par tags (catégories) et équipements cliquables.
 * Panneau de filtres dépliable pour garder l'interface épurée.
 * Client Component (état contrôlé).
 */
'use client';

import { useState, useMemo, useCallback } from 'react';

const SORT_OPTIONS = [
  { value: 'default', label: 'Tri par défaut' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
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
  const [activeEquipments, setActiveEquipments] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  /** Collecte toutes les catégories uniques */
  const allTags = useMemo(() => {
    const set = new Set();
    properties.forEach(p =>
      (p.tags || []).forEach(t => set.add(typeof t === 'string' ? t : t.name))
    );
    return Array.from(set).sort();
  }, [properties]);

  /** Collecte tous les équipements uniques */
  const allEquipments = useMemo(() => {
    const set = new Set();
    properties.forEach(p =>
      (p.equipments || []).forEach(e => set.add(typeof e === 'string' ? e : e.name))
    );
    return Array.from(set).sort();
  }, [properties]);

  const toggleTag = (tag) => setActiveTags(p => p.includes(tag) ? p.filter(t => t !== tag) : [...p, tag]);
  const toggleEquipment = (eq) => setActiveEquipments(p => p.includes(eq) ? p.filter(e => e !== eq) : [...p, eq]);

  const activeFiltersCount = activeTags.length + activeEquipments.length;
  const hasFilters = query || sort !== 'default' || activeFiltersCount > 0;

  const resetAll = useCallback(() => {
    setQuery(''); setSort('default'); setActiveTags([]); setActiveEquipments([]);
  }, []);

  /** Filtrage + tri combinés */
  const filtered = useMemo(() => {
    let result = [...properties];

    // Texte
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.location?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
      );
    }

    // Tags (catégories) : la propriété doit avoir TOUS les tags sélectionnés
    if (activeTags.length > 0) {
      result = result.filter(p => {
        const propTags = (p.tags || []).map(t => typeof t === 'string' ? t : t.name);
        return activeTags.every(tag => propTags.includes(tag));
      });
    }

    // Équipements : la propriété doit avoir TOUS les équipements sélectionnés
    if (activeEquipments.length > 0) {
      result = result.filter(p => {
        const propEqs = (p.equipments || []).map(e => typeof e === 'string' ? e : e.name);
        return activeEquipments.every(eq => propEqs.includes(eq));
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
  }, [query, sort, activeTags, activeEquipments, properties]);

  return (
    <div className="sf-wrapper" role="search" aria-label="Rechercher et filtrer les logements">
      {/* ── Barre principale ── */}
      <div className="sf-bar">
        <div className="sf-search-wrap">
          <span className="sf-search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            className="sf-search"
            placeholder="Rechercher un logement, une ville..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Recherche"
          />
        </div>

        <select className="sf-select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Trier par">
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>

        <button
          type="button"
          className={`sf-filter-btn${filtersOpen ? ' active' : ''}${activeFiltersCount > 0 ? ' has-filters' : ''}`}
          onClick={() => setFiltersOpen(p => !p)}
          aria-expanded={filtersOpen}
          aria-controls="sf-panel"
        >
          <span className="sf-filter-icon" aria-hidden="true">☰</span>
          Filtres
          {activeFiltersCount > 0 && <span className="sf-badge">{activeFiltersCount}</span>}
        </button>

        <span className="sf-count">{filtered.length} résultat{filtered.length > 1 ? 's' : ''}</span>
      </div>

      {/* ── Panneau de filtres ── */}
      <div className={`sf-panel${filtersOpen ? ' open' : ''}`} id="sf-panel">
        {/* Catégories */}
        {allTags.length > 0 && (
          <div className="sf-section">
            <h3 className="sf-section-title">Catégories</h3>
            <div className="sf-chips">
              {allTags.map(tag => (
                <button key={tag} type="button"
                  className={`sf-chip${activeTags.includes(tag) ? ' active' : ''}`}
                  onClick={() => toggleTag(tag)}
                  aria-pressed={activeTags.includes(tag)}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Équipements */}
        {allEquipments.length > 0 && (
          <div className="sf-section">
            <h3 className="sf-section-title">Équipements</h3>
            <div className="sf-chips">
              {allEquipments.map(eq => (
                <button key={eq} type="button"
                  className={`sf-chip eq${activeEquipments.includes(eq) ? ' active' : ''}`}
                  onClick={() => toggleEquipment(eq)}
                  aria-pressed={activeEquipments.includes(eq)}>
                  {eq}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        {hasFilters && (
          <div className="sf-actions">
            <button type="button" className="sf-reset" onClick={resetAll}>
              Réinitialiser tous les filtres
            </button>
          </div>
        )}
      </div>

      {/* ── Résumé des filtres actifs (visible quand panneau fermé) ── */}
      {!filtersOpen && activeFiltersCount > 0 && (
        <div className="sf-active-summary">
          {activeTags.map(t => (
            <button key={t} type="button" className="sf-active-chip cat" onClick={() => toggleTag(t)}>
              {t} <span>×</span>
            </button>
          ))}
          {activeEquipments.map(eq => (
            <button key={eq} type="button" className="sf-active-chip eq" onClick={() => toggleEquipment(eq)}>
              {eq} <span>×</span>
            </button>
          ))}
          <button type="button" className="sf-clear-all" onClick={resetAll}>Tout effacer</button>
        </div>
      )}
    </div>
  );
}

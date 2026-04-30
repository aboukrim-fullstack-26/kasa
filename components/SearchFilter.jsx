'use client';
import { useState, useMemo, useCallback } from 'react';
import s from './SearchFilter.module.css';

const SORT_OPTIONS = [
  { value: 'default', label: 'Tri par défaut' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'name-asc', label: 'Nom A → Z' },
  { value: 'name-desc', label: 'Nom Z → A' },
  { value: 'rating-desc', label: 'Meilleures notes' },
];

export default function SearchFilter({ properties, onFilter, getPrice }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const [activeTags, setActiveTags] = useState([]);
  const [activeEquipments, setActiveEquipments] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allTags = useMemo(() => {
    const set = new Set();
    properties.forEach(p => (p.tags||[]).forEach(t => set.add(typeof t === 'string' ? t : t.name)));
    return Array.from(set).sort();
  }, [properties]);

  const allEquipments = useMemo(() => {
    const set = new Set();
    properties.forEach(p => (p.equipments||[]).forEach(e => set.add(typeof e === 'string' ? e : e.name)));
    return Array.from(set).sort();
  }, [properties]);

  const toggleTag = (tag) => setActiveTags(p => p.includes(tag) ? p.filter(t => t !== tag) : [...p, tag]);
  const toggleEquipment = (eq) => setActiveEquipments(p => p.includes(eq) ? p.filter(e => e !== eq) : [...p, eq]);
  const activeFiltersCount = activeTags.length + activeEquipments.length;
  const hasFilters = query || sort !== 'default' || activeFiltersCount > 0;
  const resetAll = useCallback(() => { setQuery(''); setSort('default'); setActiveTags([]); setActiveEquipments([]); }, []);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (query.trim()) { const q = query.toLowerCase(); result = result.filter(p => p.title.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)); }
    if (activeTags.length > 0) { result = result.filter(p => { const pt = (p.tags||[]).map(t => typeof t === 'string' ? t : t.name); return activeTags.every(tag => pt.includes(tag)); }); }
    if (activeEquipments.length > 0) { result = result.filter(p => { const pe = (p.equipments||[]).map(e => typeof e === 'string' ? e : e.name); return activeEquipments.every(eq => pe.includes(eq)); }); }
    if (sort !== 'default') { result.sort((a, b) => { switch(sort) { case 'price-asc': return getPrice(a)-getPrice(b); case 'price-desc': return getPrice(b)-getPrice(a); case 'name-asc': return a.title.localeCompare(b.title); case 'name-desc': return b.title.localeCompare(a.title); case 'rating-desc': return (Number(b.rating||b.rating_avg||0))-(Number(a.rating||a.rating_avg||0)); default: return 0; } }); }
    onFilter(result);
    return result;
  }, [query, sort, activeTags, activeEquipments, properties]);

  return (
    <div className={s.wrapper} role="search" aria-label="Rechercher et filtrer les logements">
      <div className={s.bar}>
        <div className={s.searchWrap}>
          <span className={s.searchIcon} aria-hidden="true">⌕</span>
          <input type="search" className={s.searchInput} placeholder="Rechercher un logement, une ville..." value={query} onChange={e => setQuery(e.target.value)} aria-label="Recherche" />
        </div>
        <select className={s.select} value={sort} onChange={e => setSort(e.target.value)} aria-label="Trier par">
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <button type="button" className={`${s.filterBtn}${filtersOpen ? ` ${s.active}` : ''}${activeFiltersCount > 0 ? ` ${s.hasFilters}` : ''}`}
          onClick={() => setFiltersOpen(p => !p)} aria-expanded={filtersOpen} aria-controls="sf-panel">
          <span className={s.filterIcon} aria-hidden="true">☰</span> Filtres
          {activeFiltersCount > 0 && <span className={s.badge}>{activeFiltersCount}</span>}
        </button>
        <span className={s.count}>{filtered.length} résultat{filtered.length > 1 ? 's' : ''}</span>
      </div>
      <div className={`${s.panel}${filtersOpen ? ` ${s.open}` : ''}`} id="sf-panel">
        {allTags.length > 0 && (
          <div className={s.section}>
            <h3 className={s.sectionTitle}>Catégories</h3>
            <div className={s.chips}>
              {allTags.map(tag => <button key={tag} type="button" className={`${s.chip}${activeTags.includes(tag) ? ` ${s.active}` : ''}`} onClick={() => toggleTag(tag)} aria-pressed={activeTags.includes(tag)}>{tag}</button>)}
            </div>
          </div>
        )}
        {allEquipments.length > 0 && (
          <div className={s.section}>
            <h3 className={s.sectionTitle}>Équipements</h3>
            <div className={s.chips}>
              {allEquipments.map(eq => <button key={eq} type="button" className={`${s.chip} ${s.chipEq}${activeEquipments.includes(eq) ? ` ${s.active}` : ''}`} onClick={() => toggleEquipment(eq)} aria-pressed={activeEquipments.includes(eq)}>{eq}</button>)}
            </div>
          </div>
        )}
        {hasFilters && <div className={s.actions}><button type="button" className={s.reset} onClick={resetAll}>Réinitialiser tous les filtres</button></div>}
      </div>
      {!filtersOpen && activeFiltersCount > 0 && (
        <div className={s.activeSummary}>
          {activeTags.map(t => <button key={t} type="button" className={`${s.activeChip} ${s.activeChipCat}`} onClick={() => toggleTag(t)}>{t} <span>×</span></button>)}
          {activeEquipments.map(eq => <button key={eq} type="button" className={`${s.activeChip} ${s.activeChipEq}`} onClick={() => toggleEquipment(eq)}>{eq} <span>×</span></button>)}
          <button type="button" className={s.clearAll} onClick={resetAll}>Tout effacer</button>
        </div>
      )}
    </div>
  );
}

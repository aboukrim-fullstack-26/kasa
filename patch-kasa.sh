#!/bin/bash
# ══════════════════════════════════════════════════════════════
# KASA PATCH SCRIPT — Exécuter depuis la racine du projet kasa-app
# ══════════════════════════════════════════════════════════════
set -e
echo "🔧 Début du patch Kasa..."

# ──────────────────────────────────────────────────────────────
# 1. CSS — Ajouter styles manquants (search bar, pagination, admin, add form)
# ──────────────────────────────────────────────────────────────
cat >> app/globals.css << 'CSSEOF'

/* ── Search & Filter Bar ── */
.search-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 28px;
  padding: 16px 20px;
  background: white;
  border-radius: var(--card-radius);
  box-shadow: var(--shadow);
}
.search-bar input[type="text"],
.search-bar input[type="search"] {
  flex: 1;
  min-width: 200px;
  padding: 11px 16px;
  border: 1px solid var(--line);
  border-radius: var(--pill);
  font-size: 14px;
  background: var(--soft);
}
.search-bar input:focus {
  outline: 0;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(148,57,34,.12);
  background: white;
}
.search-bar select {
  padding: 11px 14px;
  border: 1px solid var(--line);
  border-radius: var(--pill);
  font-size: 13px;
  font-family: inherit;
  background: var(--soft);
  cursor: pointer;
  min-width: 160px;
}
.search-bar select:focus {
  outline: 0;
  border-color: var(--primary);
}
.search-bar .filter-count {
  font-size: 13px;
  color: var(--muted);
  margin-left: auto;
}

/* ── Pagination ── */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 32px 0;
}
.pagination button {
  min-width: 38px;
  height: 38px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: white;
  color: var(--black);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: all .2s ease;
}
.pagination button:hover { background: var(--soft); }
.pagination button.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}
.pagination button:disabled {
  opacity: .4;
  cursor: default;
}

/* ── Add property form (conforme maquette) ── */
.add-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}
.add-header h1 { font-size: 28px; font-weight: 600; margin: 0; }
.add-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.form-card {
  background: white;
  border: 1px solid var(--line);
  border-radius: var(--card-radius);
  padding: 30px;
}
.inline-row { display: flex; gap: 8px; }
.inline-row input { flex: 1; }
.inline-row button {
  width: 44px;
  border: 0;
  border-radius: 8px;
  background: var(--primary);
  color: white;
  font-size: 20px;
  cursor: pointer;
}
.inline-row button:hover { background: var(--primary-dark); }
.equipments-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;
}
.check-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  cursor: pointer;
}
.check-row input { accent-color: var(--primary); }
.tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}
.tag-chip {
  background: var(--soft);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 6px 16px;
  font-size: 13px;
  cursor: pointer;
  font-family: inherit;
  transition: all .2s;
}
.tag-chip.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}
.mini-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mini-list li {
  font-size: 12px;
  background: var(--soft);
  padding: 6px 10px;
  border-radius: 6px;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.mini-list li button {
  background: none;
  border: 0;
  color: var(--primary);
  cursor: pointer;
  font-size: 16px;
  padding: 0 4px;
}

/* ── Admin enhanced ── */
.admin-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
  align-items: center;
}
.admin-toolbar input, .admin-toolbar select {
  padding: 9px 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-size: 13px;
  font-family: inherit;
}
.admin-toolbar input { flex: 1; min-width: 180px; }
.action-btn {
  background: none;
  border: 0;
  color: var(--primary);
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
  padding: 4px 8px;
}
.action-btn:hover { text-decoration: underline; }
.action-btn.danger { color: #C62828; }

/* ── Profile tabs ── */
.profile-tabs {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 28px;
}
.profile-tab {
  border: none;
  border-radius: var(--pill);
  padding: 10px 24px;
  cursor: pointer;
  font-weight: 600;
  font-family: inherit;
  font-size: 14px;
  transition: all .2s;
}
.profile-tab.active {
  background: var(--primary);
  color: white;
}
.profile-tab:not(.active) {
  background: var(--soft);
  color: var(--black);
}

@media(max-width:768px) {
  .search-bar { flex-direction: column; }
  .search-bar input, .search-bar select { min-width: 100%; }
  .add-grid { grid-template-columns: 1fr; }
  .add-header { flex-direction: column; align-items: stretch; }
  .equipments-grid { grid-template-columns: 1fr; }
  .admin-toolbar { flex-direction: column; }
}
CSSEOF
echo "  ✓ CSS mis à jour"

# ──────────────────────────────────────────────────────────────
# 2. SearchFilter component
# ──────────────────────────────────────────────────────────────
cat > components/SearchFilter.jsx << 'EOF'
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
EOF
echo "  ✓ SearchFilter créé"

# ──────────────────────────────────────────────────────────────
# 3. Pagination component
# ──────────────────────────────────────────────────────────────
cat > components/Pagination.jsx << 'EOF'
/**
 * @module components/Pagination
 * @description Composant de pagination réutilisable.
 * @param {{ total: number, page: number, perPage: number, onChange: (p:number)=>void }} props
 */
'use client';

export default function Pagination({ total, page, perPage, onChange }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Page précédente">‹</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
        <button key={p} className={p === page ? 'active' : ''} onClick={() => onChange(p)} aria-label={`Page ${p}`}
          aria-current={p === page ? 'page' : undefined}>{p}</button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page >= pages} aria-label="Page suivante">›</button>
    </nav>
  );
}
EOF
echo "  ✓ Pagination créée"

# ──────────────────────────────────────────────────────────────
# 4. Home page — avec SearchFilter + Pagination
# ──────────────────────────────────────────────────────────────
cat > app/page.js << 'EOF'
/**
 * @module app/page
 * @description Page d'accueil avec recherche, filtres, tri et pagination.
 * Server Component pour le chargement initial des données,
 * puis HomeClient gère les interactions (filtre, tri, pagination).
 */
import Image from 'next/image';
import { getProperties } from '@/lib/api';
import HomeClient from './HomeClient';

export default async function HomePage() {
  const properties = await getProperties();
  return (
    <>
      <header className="hero">
        <h1>Chez vous, partout et ailleurs</h1>
        <p>Avec Kasa, vivez des séjours uniques dans des hébergements chaleureux, sélectionnés avec soin par nos hôtes.</p>
      </header>
      <section className="wide-banner" aria-label="Photo d'ambiance">
        <Image src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1600&q=70"
          alt="" fill sizes="100vw" style={{ objectFit: 'cover' }} priority />
      </section>
      <HomeClient properties={properties} />
      <section className="how" aria-labelledby="how-title">
        <h2 id="how-title">Comment ça marche ?</h2>
        <p>Que vous partiez pour un week-end improvisé, des vacances en famille ou un voyage professionnel, Kasa vous aide à trouver un lieu qui vous ressemble.</p>
        <div className="how-cards">
          <article><h3>Recherchez</h3><p>Entrez votre destination, vos dates et laissez Kasa faire le reste.</p></article>
          <article><h3>Réservez</h3><p>Profitez d&apos;une plateforme sécurisée et de profils d&apos;hôtes vérifiés.</p></article>
          <article><h3>Vivez l&apos;expérience</h3><p>Installez-vous et sentez-vous chez vous, partout.</p></article>
        </div>
      </section>
    </>
  );
}
EOF

cat > app/HomeClient.jsx << 'EOF'
'use client';
import { useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import { getPropertyPrice } from '@/lib/api';

const PER_PAGE = 9;

export default function HomeClient({ properties }) {
  const [filtered, setFiltered] = useState(properties);
  const [page, setPage] = useState(1);

  const getPrice = (p) => p.price_per_night || getPropertyPrice(p.id);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <>
      <SearchFilter properties={properties} onFilter={(f) => { setFiltered(f); setPage(1); }} getPrice={getPrice} />
      <section className="property-grid" aria-label="Logements disponibles">
        {paginated.map(p => <PropertyCard key={p.id} property={p} />)}
      </section>
      {filtered.length === 0 && <p className="empty-state">Aucun logement ne correspond à votre recherche.</p>}
      <Pagination total={filtered.length} page={page} perPage={PER_PAGE} onChange={setPage} />
    </>
  );
}
EOF
echo "  ✓ Page accueil avec SearchFilter + Pagination"

# ──────────────────────────────────────────────────────────────
# 5. Profil page — fix email + password change
# ──────────────────────────────────────────────────────────────
cat > app/profil/ProfileClient.jsx << 'PROFEOF'
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getUser, updateUser, getUserFavorites } from '@/lib/api';
import { useFavorites } from '@/lib/FavoritesContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import PropertyCard from '@/components/PropertyCard';
import Pagination from '@/components/Pagination';

export default function ProfileClient() {
  return <ProtectedRoute><ProfileContent /></ProtectedRoute>;
}

function ProfileContent() {
  const { user, token } = useAuth();
  const { favoriteIds } = useFavorites();
  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [tab, setTab] = useState('info');
  const [editing, setEditing] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!user || !token) return;
    getUser(user.id, token).then(p => {
      if (p) {
        setProfile(p);
        setName(p.name || '');
        setEmail(p.email || user.email || '');
      }
    });
    getUserFavorites(user.id, token).then(f => setFavorites(f || []));
  }, [user, token]);

  const handleSave = async () => {
    try {
      const updated = await updateUser(user.id, { name, email }, token);
      setProfile(updated);
      setEditing(false);
      setFeedback({ type: 'success', message: 'Profil mis à jour !' });
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  const handlePwdChange = async () => {
    if (newPwd !== confirmPwd) { setFeedback({ type: 'error', message: 'Les mots de passe ne correspondent pas.' }); return; }
    if (newPwd.length < 6) { setFeedback({ type: 'error', message: 'Minimum 6 caractères.' }); return; }
    try {
      await updateUser(user.id, { password: newPwd, current_password: oldPwd }, token);
      setChangingPwd(false);
      setOldPwd(''); setNewPwd(''); setConfirmPwd('');
      setFeedback({ type: 'success', message: 'Mot de passe modifié !' });
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  const displayEmail = profile?.email || user?.email || 'Non renseigné';
  const perPage = 6;
  const paginatedFavs = favorites.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <header className="intro centered">
        <h1>Mon profil</h1>
        <p>Rôle : <strong>{user?.role}</strong></p>
      </header>

      <div className="profile-tabs">
        <button className={`profile-tab${tab === 'info' ? ' active' : ''}`} onClick={() => setTab('info')}>Informations</button>
        <button className={`profile-tab${tab === 'security' ? ' active' : ''}`} onClick={() => setTab('security')}>Sécurité</button>
        <button className={`profile-tab${tab === 'favs' ? ' active' : ''}`} onClick={() => setTab('favs')}>Favoris ({favorites.length})</button>
      </div>

      {feedback && <p className={`form-feedback${feedback.type === 'error' ? ' error' : ''}`} style={{ maxWidth: 700, margin: '0 auto 20px' }}>{feedback.message}</p>}

      {tab === 'info' && (
        <section className="auth-card">
          {!editing ? (
            <>
              <h2>Informations personnelles</h2>
              <div className="form-stack">
                <div className="field"><label>Nom</label><p style={{padding:'12px 14px',background:'var(--soft)',borderRadius:8}}>{profile?.name}</p></div>
                <div className="field"><label>Email</label><p style={{padding:'12px 14px',background:'var(--soft)',borderRadius:8}}>{displayEmail}</p></div>
                <div className="field"><label>Rôle</label><p style={{padding:'12px 14px',background:'var(--soft)',borderRadius:8}}>{profile?.role}</p></div>
                <button className="submit-btn" onClick={() => setEditing(true)}>Modifier</button>
              </div>
            </>
          ) : (
            <>
              <h2>Modifier le profil</h2>
              <div className="form-stack">
                <div className="field"><label htmlFor="edit-name">Nom</label><input id="edit-name" value={name} onChange={e => setName(e.target.value)} /></div>
                <div className="field"><label htmlFor="edit-email">Email</label><input id="edit-email" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                  <button className="submit-btn" onClick={handleSave}>Enregistrer</button>
                  <button className="submit-btn" onClick={() => setEditing(false)} style={{ background: 'var(--muted)' }}>Annuler</button>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      {tab === 'security' && (
        <section className="auth-card">
          <h2>Changer le mot de passe</h2>
          <div className="form-stack">
            <div className="field"><label htmlFor="old-pwd">Mot de passe actuel</label><input id="old-pwd" type="password" value={oldPwd} onChange={e => setOldPwd(e.target.value)} /></div>
            <div className="field"><label htmlFor="new-pwd">Nouveau mot de passe</label><input id="new-pwd" type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} minLength={6} /></div>
            <div className="field"><label htmlFor="confirm-pwd">Confirmer le nouveau mot de passe</label><input id="confirm-pwd" type="password" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} /></div>
            <button className="submit-btn" onClick={handlePwdChange}>Mettre à jour le mot de passe</button>
          </div>
        </section>
      )}

      {tab === 'favs' && (
        <>
          {paginatedFavs.length > 0 ? (
            <section className="property-grid">{paginatedFavs.map(p => <PropertyCard key={p.id} property={p} />)}</section>
          ) : (
            <p className="empty-state">Aucun favori pour le moment.</p>
          )}
          <Pagination total={favorites.length} page={page} perPage={perPage} onChange={setPage} />
        </>
      )}
    </>
  );
}
PROFEOF
echo "  ✓ Profil corrigé (email, password, tabs)"

# ──────────────────────────────────────────────────────────────
# 6. Mes annonces — formulaire fidèle à la maquette
# ──────────────────────────────────────────────────────────────
cat > app/mes-annonces/AnnoncesClient.jsx << 'ANNEOF'
'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getProperties, createProperty, updateProperty, deleteProperty, generateSlug } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import Pagination from '@/components/Pagination';
import Link from 'next/link';
import Image from 'next/image';

const EQUIPMENTS_LIST = [
  'Micro-Ondes','Clic-clac','Douche italienne','Four','Frigo','Rangements','WIFI','Lit','Parking',
  'Bouilloire','Sèche Cheveux','SDB','Machine à laver','Toilettes sèches','Cuisine équipée',
  'Cintres','Télévision','Baie vitrée','Chambre Séparée','Hotte','Climatisation','Baignoire',
  'Frigo Américain','Vue Parc'
];
const TAGS_LIST = ['Parc','Night Life','Culture','Nature','Touristique','Vue sur mer','Pour les couples','Famille','Forêt'];

export default function AnnoncesClient() {
  return <ProtectedRoute roles={['owner','admin']}><AnnoncesContent /></ProtectedRoute>;
}

function AnnoncesContent() {
  const { user, token } = useAuth();
  const [properties, setProperties] = useState([]);
  const [editing, setEditing] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = 6;

  const load = async () => {
    const all = await getProperties();
    const mine = user.role === 'admin' ? all : all.filter(p => {
      const hid = p.host?.id || p.host_id;
      return hid === user.id;
    });
    setProperties(mine);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette annonce ?')) return;
    try { await deleteProperty(id, token); setFeedback({ type: 'success', message: 'Annonce supprimée.' }); load(); }
    catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  if (loading) return <div className="empty-state">Chargement...</div>;
  const paginated = properties.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="add-page">
      <Link href="/" className="back-link">← Retour</Link>

      {editing ? (
        <PropertyFormFull
          initial={editing === 'new' ? null : editing}
          token={token} userId={user.id}
          onDone={() => { setEditing(null); load(); }}
          onCancel={() => setEditing(null)}
          setFeedback={setFeedback}
        />
      ) : (
        <>
          <div className="add-header">
            <h1>Mes annonces</h1>
            <button className="submit-top" onClick={() => setEditing('new')}>+ Ajouter un logement</button>
          </div>
          {feedback && <p className={`form-feedback${feedback.type === 'error' ? ' error' : ''}`}>{feedback.message}</p>}
          {properties.length === 0 && <p className="empty-state">Vous n'avez pas encore d'annonces.</p>}
          <div className="property-grid">
            {paginated.map(p => (
              <article key={p.id} className="property-card">
                <Link className="card-media" href={`/propriete/${p.slug ? p.slug + '-' + p.id : generateSlug(p.title, p.id)}`}>
                  {p.cover && <Image src={p.cover} alt={p.title} fill style={{ objectFit: 'cover' }} />}
                </Link>
                <div className="card-info">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.location}</p>
                  <p className="price"><strong>{p.price_per_night || 0}€</strong><span> / nuit</span></p>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <button className="primary-btn" onClick={() => setEditing(p)} style={{ fontSize: 12, padding: '8px 14px' }}>Modifier</button>
                    <button className="primary-btn" onClick={() => handleDelete(p.id)} style={{ fontSize: 12, padding: '8px 14px', background: 'var(--muted)' }}>Supprimer</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Pagination total={properties.length} page={page} perPage={perPage} onChange={setPage} />
        </>
      )}
    </div>
  );
}

function PropertyFormFull({ initial, token, userId, onDone, onCancel, setFeedback }) {
  const isEdit = !!initial;
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [location, setLocation] = useState(initial?.location || '');
  const [price, setPrice] = useState(initial?.price_per_night || 80);
  const [cover, setCover] = useState(initial?.cover || '');
  const [hostName, setHostName] = useState(initial?.host?.name || '');
  const [hostPicture, setHostPicture] = useState(initial?.host?.picture || '');
  const [images, setImages] = useState([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [equipments, setEquipments] = useState(() => {
    const initial_eq = (initial?.equipments || []).map(e => typeof e === 'string' ? e : e.name);
    return initial_eq;
  });
  const [tags, setTags] = useState(() => {
    const initial_tags = (initial?.tags || []).map(t => typeof t === 'string' ? t : t.name);
    return initial_tags;
  });
  const [customTag, setCustomTag] = useState('');
  const [saving, setSaving] = useState(false);

  const toggleEquipment = (eq) => setEquipments(prev => prev.includes(eq) ? prev.filter(e => e !== eq) : [...prev, eq]);
  const toggleTag = (tag) => setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  const addImage = () => { if (newImageUrl.trim()) { setImages(prev => [...prev, newImageUrl.trim()]); setNewImageUrl(''); } };
  const removeImage = (idx) => setImages(prev => prev.filter((_, i) => i !== idx));
  const addCustomTag = () => { if (customTag.trim() && !tags.includes(customTag.trim())) { setTags(prev => [...prev, customTag.trim()]); setCustomTag(''); } };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = { title, description, location, price_per_night: Number(price), cover, host_id: userId,
        host_name: hostName, host_picture: hostPicture, equipments, tags, pictures: [cover, ...images].filter(Boolean) };
      if (isEdit) {
        await updateProperty(initial.id, data, token);
        setFeedback({ type: 'success', message: 'Annonce mise à jour !' });
      } else {
        await createProperty(data, token);
        setFeedback({ type: 'success', message: 'Annonce créée !' });
      }
      onDone();
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
    setSaving(false);
  };

  return (
    <>
      <div className="add-header">
        <h1>{isEdit ? "Modifier l'annonce" : 'Ajouter une propriété'}</h1>
        <button className="submit-top" type="submit" form="add-property-form" disabled={saving}>
          {saving ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Ajouter'}
        </button>
      </div>
      <form id="add-property-form" className="add-grid" onSubmit={handleSubmit}>
        <section className="form-card">
          <h2>Informations principales</h2>
          <div className="field"><label htmlFor="p-title">Titre de la propriété</label>
            <input id="p-title" required placeholder="Ex : Appartement cosy au coeur de Paris" value={title} onChange={e => setTitle(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-desc">Description</label>
            <textarea id="p-desc" required placeholder="Décrivez votre propriété en détail..." value={description} onChange={e => setDescription(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-loc">Localisation</label>
            <input id="p-loc" required value={location} onChange={e => setLocation(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-price">Prix par nuit (€)</label>
            <input id="p-price" type="number" min="1" value={price} onChange={e => setPrice(e.target.value)} /></div>
        </section>

        <section className="form-card">
          <h2>Images et hôte</h2>
          <div className="field"><label htmlFor="p-cover">Image de couverture URL</label>
            <input id="p-cover" type="url" placeholder="https://..." value={cover} onChange={e => setCover(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-newimg">Images supplémentaires</label>
            <div className="inline-row">
              <input id="p-newimg" type="url" placeholder="https://..." value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)} />
              <button type="button" onClick={addImage}>+</button>
            </div>
            {images.length > 0 && <ul className="mini-list">{images.map((img, i) => (
              <li key={i}><span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{img}</span><button type="button" onClick={() => removeImage(i)}>×</button></li>
            ))}</ul>}
          </div>
          <div className="field"><label htmlFor="p-hostname">Nom de l'hôte</label>
            <input id="p-hostname" value={hostName} onChange={e => setHostName(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-hostpic">Photo de l'hôte URL</label>
            <input id="p-hostpic" type="url" placeholder="https://..." value={hostPicture} onChange={e => setHostPicture(e.target.value)} /></div>
        </section>

        <section className="form-card">
          <h2>Équipements</h2>
          <div className="equipments-grid">
            {EQUIPMENTS_LIST.map(eq => (
              <label key={eq} className="check-row">
                <input type="checkbox" checked={equipments.includes(eq)} onChange={() => toggleEquipment(eq)} /> {eq}
              </label>
            ))}
          </div>
        </section>

        <section className="form-card">
          <h2>Catégories</h2>
          <div className="tags-wrap">
            {TAGS_LIST.map(tag => (
              <button key={tag} type="button" className={`tag-chip${tags.includes(tag) ? ' active' : ''}`} onClick={() => toggleTag(tag)}>{tag}</button>
            ))}
            {tags.filter(t => !TAGS_LIST.includes(t)).map(t => (
              <button key={t} type="button" className="tag-chip active" onClick={() => toggleTag(t)}>{t}</button>
            ))}
          </div>
          <div className="field"><label htmlFor="p-customtag">Catégorie personnalisée</label>
            <div className="inline-row">
              <input id="p-customtag" value={customTag} onChange={e => setCustomTag(e.target.value)} />
              <button type="button" onClick={addCustomTag}>+</button>
            </div>
          </div>
        </section>

        <div style={{ gridColumn: '1/-1', textAlign: 'center' }}>
          <button type="button" className="submit-btn" onClick={onCancel} style={{ background: 'var(--muted)', marginRight: 12 }}>Annuler</button>
        </div>
      </form>
    </>
  );
}
ANNEOF
echo "  ✓ Formulaire annonces fidèle à la maquette"

# ──────────────────────────────────────────────────────────────
# 7. Admin panel — enrichi avec filter/tri/pagination/actions
# ──────────────────────────────────────────────────────────────
cat > app/admin/AdminClient.jsx << 'ADMEOF'
'use client';
import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { listUsers, updateUser, createUser, getProperties, deleteProperty } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import Pagination from '@/components/Pagination';

export default function AdminClient() {
  return <ProtectedRoute roles={['admin']}><AdminContent /></ProtectedRoute>;
}

function AdminContent() {
  const { token, user: currentUser } = useAuth();
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [newUser, setNewUser] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingProp, setEditingProp] = useState(null);
  // Filters
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('');
  const [propSearch, setPropSearch] = useState('');
  const [propSort, setPropSort] = useState('default');
  const [userPage, setUserPage] = useState(1);
  const [propPage, setPropPage] = useState(1);
  const perPage = 10;

  const loadAll = async () => {
    const [u, p] = await Promise.all([listUsers(token).catch(() => []), getProperties().catch(() => [])]);
    setUsers(u); setProperties(p);
  };
  useEffect(() => { loadAll(); }, []);

  // Filtered users
  const filteredUsers = useMemo(() => {
    let r = [...users];
    if (userSearch) { const q = userSearch.toLowerCase(); r = r.filter(u => u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)); }
    if (userRoleFilter) r = r.filter(u => u.role === userRoleFilter);
    return r;
  }, [users, userSearch, userRoleFilter]);

  // Filtered properties
  const filteredProps = useMemo(() => {
    let r = [...properties];
    if (propSearch) { const q = propSearch.toLowerCase(); r = r.filter(p => p.title?.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q)); }
    if (propSort === 'price-asc') r.sort((a, b) => (a.price_per_night || 0) - (b.price_per_night || 0));
    if (propSort === 'price-desc') r.sort((a, b) => (b.price_per_night || 0) - (a.price_per_night || 0));
    if (propSort === 'name') r.sort((a, b) => a.title.localeCompare(b.title));
    return r;
  }, [properties, propSearch, propSort]);

  const handleRoleChange = async (userId, role) => {
    try { await updateUser(userId, { role }, token); setFeedback({ type: 'success', message: 'Rôle mis à jour' }); loadAll(); }
    catch (e) { setFeedback({ type: 'error', message: e.message }); }
  };
  const handleDeleteUser = async (userId) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    try {
      const r = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/users/${userId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!r.ok) throw new Error('Erreur suppression');
      setFeedback({ type: 'success', message: 'Utilisateur supprimé' }); loadAll();
    } catch (e) { setFeedback({ type: 'error', message: e.message }); }
  };
  const handleDeleteProp = async (id) => {
    if (!confirm('Supprimer cette propriété ?')) return;
    try { await deleteProperty(id, token); setFeedback({ type: 'success', message: 'Propriété supprimée' }); loadAll(); }
    catch (e) { setFeedback({ type: 'error', message: e.message }); }
  };
  const handleSaveUser = async (userId, data) => {
    try { await updateUser(userId, data, token); setFeedback({ type: 'success', message: 'Utilisateur mis à jour' }); setEditingUser(null); loadAll(); }
    catch (e) { setFeedback({ type: 'error', message: e.message }); }
  };

  const tabBtn = (key, label) => (
    <button key={key} onClick={() => setTab(key)}
      style={{ background: tab === key ? 'var(--primary)' : 'var(--soft)', color: tab === key ? 'white' : 'var(--black)',
        border: 'none', borderRadius: 'var(--pill)', padding: '10px 24px', cursor: 'pointer', fontWeight: 600 }}>
      {label}
    </button>
  );

  const paginatedUsers = filteredUsers.slice((userPage - 1) * perPage, userPage * perPage);
  const paginatedProps = filteredProps.slice((propPage - 1) * perPage, propPage * perPage);

  return (
    <>
      <header className="intro centered">
        <h1>Administration</h1>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 12 }}>
          {tabBtn('users', `Utilisateurs (${filteredUsers.length})`)}
          {tabBtn('properties', `Propriétés (${filteredProps.length})`)}
        </div>
      </header>

      {feedback && <p className={`form-feedback${feedback.type === 'error' ? ' error' : ''}`} style={{ maxWidth: 900, margin: '0 auto 20px' }}>{feedback.message}</p>}

      {tab === 'users' && (
        <section className="auth-card" style={{ maxWidth: 960 }}>
          <div className="admin-toolbar">
            <input placeholder="Rechercher un utilisateur..." value={userSearch} onChange={e => { setUserSearch(e.target.value); setUserPage(1); }} />
            <select value={userRoleFilter} onChange={e => { setUserRoleFilter(e.target.value); setUserPage(1); }}>
              <option value="">Tous les rôles</option>
              <option value="client">Client</option>
              <option value="owner">Owner</option>
              <option value="admin">Admin</option>
            </select>
            <button className="primary-btn" onClick={() => setNewUser(true)} style={{ fontSize: 13, padding: '8px 16px' }}>+ Ajouter</button>
          </div>
          {newUser && <NewUserForm token={token} onDone={() => { setNewUser(false); loadAll(); }} onCancel={() => setNewUser(false)} setFeedback={setFeedback} />}
          <table>
            <thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr></thead>
            <tbody>
              {paginatedUsers.map(u => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{editingUser?.id === u.id ? <input value={editingUser.name} onChange={e => setEditingUser({ ...editingUser, name: e.target.value })} style={{ padding: '4px 8px', border: '1px solid var(--line)', borderRadius: 6, width: '100%' }} /> : u.name}</td>
                  <td>{editingUser?.id === u.id ? <input value={editingUser.email || ''} onChange={e => setEditingUser({ ...editingUser, email: e.target.value })} style={{ padding: '4px 8px', border: '1px solid var(--line)', borderRadius: 6, width: '100%' }} /> : (u.email || '—')}</td>
                  <td>
                    <select value={u.role} onChange={e => handleRoleChange(u.id, e.target.value)}
                      style={{ padding: '4px 8px', border: '1px solid var(--line)', borderRadius: 6, fontSize: 13 }}>
                      <option value="client">client</option>
                      <option value="owner">owner</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    {editingUser?.id === u.id ? (
                      <>
                        <button className="action-btn" onClick={() => handleSaveUser(u.id, { name: editingUser.name, email: editingUser.email })}>Sauver</button>
                        <button className="action-btn" onClick={() => setEditingUser(null)}>Annuler</button>
                      </>
                    ) : (
                      <>
                        <button className="action-btn" onClick={() => setEditingUser({ ...u })}>Modifier</button>
                        {u.id !== currentUser.id && <button className="action-btn danger" onClick={() => handleDeleteUser(u.id)}>Supprimer</button>}
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination total={filteredUsers.length} page={userPage} perPage={perPage} onChange={setUserPage} />
        </section>
      )}

      {tab === 'properties' && (
        <section className="auth-card" style={{ maxWidth: 960 }}>
          <div className="admin-toolbar">
            <input placeholder="Rechercher une propriété..." value={propSearch} onChange={e => { setPropSearch(e.target.value); setPropPage(1); }} />
            <select value={propSort} onChange={e => setPropSort(e.target.value)}>
              <option value="default">Tri par défaut</option>
              <option value="price-asc">Prix ↑</option>
              <option value="price-desc">Prix ↓</option>
              <option value="name">Nom A→Z</option>
            </select>
          </div>
          <table>
            <thead><tr><th>ID</th><th>Titre</th><th>Localisation</th><th>Hôte</th><th>Prix</th><th>Actions</th></tr></thead>
            <tbody>
              {paginatedProps.map(p => (
                <tr key={p.id}>
                  <td style={{ fontSize: 11, fontFamily: 'monospace' }}>{p.id}</td>
                  <td>{p.title}</td>
                  <td>{p.location}</td>
                  <td>{p.host?.name || '—'}</td>
                  <td>{p.price_per_night}€</td>
                  <td>
                    <button className="action-btn" onClick={() => window.open(`/mes-annonces`, '_self')}>Modifier</button>
                    <button className="action-btn danger" onClick={() => handleDeleteProp(p.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination total={filteredProps.length} page={propPage} perPage={perPage} onChange={setPropPage} />
        </section>
      )}
    </>
  );
}

function NewUserForm({ token, onDone, onCancel, setFeedback }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('client');
  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await createUser({ name, email, role }, token); setFeedback({ type: 'success', message: 'Utilisateur créé' }); onDone(); }
    catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };
  return (
    <form className="form-stack" onSubmit={handleSubmit} style={{ background: 'var(--soft)', padding: 20, borderRadius: 12, marginBottom: 20 }}>
      <div className="two-cols">
        <div className="field"><label>Nom</label><input required value={name} onChange={e => setName(e.target.value)} /></div>
        <div className="field"><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      </div>
      <div className="field"><label>Rôle</label>
        <select value={role} onChange={e => setRole(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--line)', borderRadius: 8 }}>
          <option value="client">client</option><option value="owner">owner</option><option value="admin">admin</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="submit-btn" type="submit">Créer</button>
        <button className="submit-btn" type="button" onClick={onCancel} style={{ background: 'var(--muted)' }}>Annuler</button>
      </div>
    </form>
  );
}
ADMEOF
echo "  ✓ Admin enrichi (filter, tri, pagination, modifier/supprimer)"

# ──────────────────────────────────────────────────────────────
# 8. Commit
# ──────────────────────────────────────────────────────────────
git add -A && git commit -m "feat: search/filter/pagination, formulaire maquette, profil, admin enrichi

- SearchFilter : recherche texte, tri (prix/nom/rating), filtre par tag
- Pagination : composant réutilisable avec navigation par pages
- Accueil : intègre SearchFilter + Pagination (9 par page)
- Formulaire annonces : fidèle à la maquette HTML (add-grid 2 colonnes,
  form-card, equipments-grid checkboxes, tag-chip toggle, images supplémentaires)
- Profil : 3 onglets (Infos, Sécurité, Favoris), email correctement affiché,
  changement de mot de passe
- Admin : toolbar recherche + filtre rôle + tri, actions modifier/supprimer
  inline sur utilisateurs et propriétés, pagination
- CSS : search-bar, pagination, add-grid, equipments-grid, tags-wrap,
  tag-chip, inline-row, mini-list, admin-toolbar, action-btn, profile-tabs"

echo ""
echo "✅ Patch terminé ! $(git log --oneline | wc -l) commits"
echo "   Lancez: npm run dev"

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
                    <button className="action-btn" onClick={() => window.location.href = `/mes-annonces?edit=${p.id}`}>Modifier</button>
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

'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getUser, updateUser, getProperties } from '@/lib/api';
import { useFavorites } from '@/lib/FavoritesContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import PropertyCard from '@/components/PropertyCard';
import Pagination from '@/components/Pagination';
import ImageUpload from '@/components/ImageUpload';

export default function ProfileClient() {
  return <ProtectedRoute><ProfileContent /></ProtectedRoute>;
}

function ProfileContent() {
  const { user, token } = useAuth();
  const { favoriteIds } = useFavorites();
  const [profile, setProfile] = useState(null);
  const [allProperties, setAllProperties] = useState([]);
  const [tab, setTab] = useState('info');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [picture, setPicture] = useState('');
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!user) return;
    if (token) {
      getUser(user.id, token).then(p => {
        if (p) { setProfile(p); setName(p.name || ''); setEmail(p.email || user.email || ''); setPicture(p.picture || ''); }
      });
    } else {
      setProfile({ name: user.name, email: user.email, role: user.role });
      setName(user.name || ''); setEmail(user.email || ''); setPicture(user.picture || '');
    }
    getProperties().then(p => setAllProperties(p || []));
  }, [user, token]);

  // Filtrer les propriétés favorites (cohérent avec FavoritesGrid)
  const favorites = allProperties.filter(p => favoriteIds.includes(p.id));

  const handleSave = async () => {
    try {
      const updated = await updateUser(user.id, { name, email, picture }, token);
      setProfile(updated); setEditing(false);
      setFeedback({ type: 'success', message: 'Profil mis à jour !' });
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  const handlePwdChange = async () => {
    if (newPwd !== confirmPwd) { setFeedback({ type: 'error', message: 'Les mots de passe ne correspondent pas.' }); return; }
    if (newPwd.length < 6) { setFeedback({ type: 'error', message: 'Minimum 6 caractères.' }); return; }
    try {
      await updateUser(user.id, { password: newPwd, current_password: oldPwd }, token);
      setOldPwd(''); setNewPwd(''); setConfirmPwd('');
      setFeedback({ type: 'success', message: 'Mot de passe modifié !' });
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  const handlePhotoUpload = async (url) => {
    setPicture(url);
    try {
      const updated = await updateUser(user.id, { picture: url }, token);
      setProfile(updated);
      setFeedback({ type: 'success', message: 'Photo mise à jour !' });
    } catch (err) { setFeedback({ type: 'error', message: err.message }); }
  };

  const displayEmail = profile?.email || user?.email || 'Non renseigné';
  const perPage = 6;
  const paginatedFavs = favorites.slice((page - 1) * perPage, page * perPage);

  return (
    <>
      <header className="intro centered">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <ImageUpload onUpload={handlePhotoUpload} purpose="user-picture"
            label="Photo de profil" currentImage={picture} compact />
        </div>
        <h1>{profile?.name || 'Mon profil'}</h1>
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
                <div className="field"><label>Nom</label><p style={{ padding: '12px 14px', background: 'var(--soft)', borderRadius: 8 }}>{profile?.name}</p></div>
                <div className="field"><label>Email</label><p style={{ padding: '12px 14px', background: 'var(--soft)', borderRadius: 8 }}>{displayEmail}</p></div>
                <div className="field"><label>Rôle</label><p style={{ padding: '12px 14px', background: 'var(--soft)', borderRadius: 8 }}>{profile?.role}</p></div>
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
            <div className="field"><label htmlFor="confirm-pwd">Confirmer</label><input id="confirm-pwd" type="password" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} /></div>
            <button className="submit-btn" onClick={handlePwdChange}>Mettre à jour le mot de passe</button>
          </div>
        </section>
      )}

      {tab === 'favs' && (
        <>
          {paginatedFavs.length > 0
            ? <section className="property-grid">{paginatedFavs.map(p => <PropertyCard key={p.id} property={p} />)}</section>
            : <p className="empty-state">Aucun favori pour le moment.<br/><br/>Ajoutez des propriétés à vos favoris en cliquant sur le ❤️ depuis l'accueil.</p>}
          <Pagination total={favorites.length} page={page} perPage={perPage} onChange={setPage} />
        </>
      )}
    </>
  );
}

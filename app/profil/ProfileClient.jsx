'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getUser, updateUser, getUserFavorites } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import PropertyCard from '@/components/PropertyCard';

export default function ProfileClient() {
  return <ProtectedRoute><ProfileContent /></ProtectedRoute>;
}

function ProfileContent() {
  const { user, token, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [tab, setTab] = useState('info');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!user || !token) return;
    getUser(user.id, token).then(p => { if(p){setProfile(p);setName(p.name||'');setEmail(p.email||'');} });
    getUserFavorites(user.id, token).then(f => setFavorites(f || []));
  }, [user, token]);

  const handleSave = async () => {
    try {
      const updated = await updateUser(user.id, { name, email }, token);
      setProfile(updated); setEditing(false);
      setFeedback({ type:'success', message:'Profil mis à jour !' });
    } catch (err) { setFeedback({ type:'error', message:err.message }); }
  };

  return (
    <>
      <header className="intro centered">
        <h1>Mon profil</h1>
        <p>Rôle : <strong>{user?.role}</strong></p>
      </header>

      <div style={{display:'flex',gap:12,justifyContent:'center',marginBottom:28}}>
        <button className={`primary-btn${tab==='info'?' active':''}`} onClick={()=>setTab('info')}
          style={{background:tab==='info'?'var(--primary)':'var(--soft)',color:tab==='info'?'white':'var(--black)',border:'none',borderRadius:'var(--pill)',padding:'10px 24px',cursor:'pointer',fontWeight:600}}>
          Informations
        </button>
        <button className={`primary-btn${tab==='favs'?' active':''}`} onClick={()=>setTab('favs')}
          style={{background:tab==='favs'?'var(--primary)':'var(--soft)',color:tab==='favs'?'white':'var(--black)',border:'none',borderRadius:'var(--pill)',padding:'10px 24px',cursor:'pointer',fontWeight:600}}>
          Favoris ({favorites.length})
        </button>
      </div>

      {tab === 'info' && (
        <section className="auth-card">
          {!editing ? (
            <>
              <h2>Informations personnelles</h2>
              <div className="form-stack">
                <p><strong>Nom :</strong> {profile?.name}</p>
                <p><strong>Email :</strong> {profile?.email || 'Non renseigné'}</p>
                <p><strong>Rôle :</strong> {profile?.role}</p>
                <button className="submit-btn" onClick={()=>setEditing(true)}>Modifier</button>
              </div>
            </>
          ) : (
            <>
              <h2>Modifier le profil</h2>
              <div className="form-stack">
                <div className="field">
                  <label htmlFor="edit-name">Nom</label>
                  <input id="edit-name" value={name} onChange={e=>setName(e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="edit-email">Email</label>
                  <input id="edit-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
                </div>
                <div style={{display:'flex',gap:12,justifyContent:'center'}}>
                  <button className="submit-btn" onClick={handleSave}>Enregistrer</button>
                  <button className="submit-btn" onClick={()=>setEditing(false)} style={{background:'var(--muted)'}}>Annuler</button>
                </div>
              </div>
            </>
          )}
          {feedback && <p className={`form-feedback${feedback.type==='error'?' error':''}`}>{feedback.message}</p>}
        </section>
      )}

      {tab === 'favs' && (
        favorites.length > 0 ? (
          <section className="property-grid">{favorites.map(p => <PropertyCard key={p.id} property={p} />)}</section>
        ) : (
          <p className="empty-state">Aucun favori pour le moment.</p>
        )
      )}
    </>
  );
}

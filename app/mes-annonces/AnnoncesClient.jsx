'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getProperties, createProperty, updateProperty, deleteProperty, generateSlug } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import Link from 'next/link';
import Image from 'next/image';

export default function AnnoncesClient() {
  return <ProtectedRoute roles={['owner','admin']}><AnnoncesContent /></ProtectedRoute>;
}

function AnnoncesContent() {
  const { user, token } = useAuth();
  const [properties, setProperties] = useState([]);
  const [editing, setEditing] = useState(null); // null | 'new' | property object
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const all = await getProperties();
    // Owner voit ses propres annonces, admin voit tout
    const mine = user.role === 'admin' ? all : all.filter(p => p.host?.id === user.id);
    setProperties(mine);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette annonce ?')) return;
    try {
      await deleteProperty(id, token);
      setFeedback({ type:'success', message:'Annonce supprimée.' });
      load();
    } catch (err) { setFeedback({ type:'error', message:err.message }); }
  };

  if (loading) return <div className="empty-state">Chargement...</div>;

  return (
    <>
      <header className="intro centered">
        <h1>Mes annonces</h1>
        <button className="submit-btn" onClick={() => setEditing('new')} style={{marginTop:12}}>+ Nouvelle annonce</button>
      </header>

      {feedback && <p className={`form-feedback${feedback.type==='error'?' error':''}`} style={{maxWidth:700,margin:'0 auto 20px'}}>{feedback.message}</p>}

      {editing && (
        <PropertyForm
          initial={editing === 'new' ? null : editing}
          token={token}
          userId={user.id}
          onDone={() => { setEditing(null); load(); }}
          onCancel={() => setEditing(null)}
          setFeedback={setFeedback}
        />
      )}

      {!editing && properties.length === 0 && (
        <p className="empty-state">Vous n'avez pas encore d'annonces.</p>
      )}

      {!editing && properties.length > 0 && (
        <div className="property-grid">
          {properties.map(p => (
            <article key={p.id} className="property-card">
              <Link className="card-media" href={`/propriete/${p.slug ? p.slug+'-'+p.id : generateSlug(p.title,p.id)}`}>
                {p.cover && <Image src={p.cover} alt={p.title} fill style={{objectFit:'cover'}} />}
              </Link>
              <div className="card-info">
                <h3>{p.title}</h3>
                <p className="muted">{p.location}</p>
                <p className="price"><strong>{p.price_per_night || 0}€</strong><span> / nuit</span></p>
                <div style={{display:'flex',gap:8,marginTop:8}}>
                  <button className="primary-btn" onClick={() => setEditing(p)} style={{fontSize:12,padding:'8px 14px'}}>Modifier</button>
                  <button className="primary-btn" onClick={() => handleDelete(p.id)} style={{fontSize:12,padding:'8px 14px',background:'var(--muted)'}}>Supprimer</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

function PropertyForm({ initial, token, userId, onDone, onCancel, setFeedback }) {
  const isEdit = !!initial;
  const [title, setTitle] = useState(initial?.title || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [location, setLocation] = useState(initial?.location || '');
  const [price, setPrice] = useState(initial?.price_per_night || 80);
  const [cover, setCover] = useState(initial?.cover || '');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = { title, description, location, price_per_night: Number(price), cover, host_id: userId };
      if (isEdit) {
        await updateProperty(initial.id, data, token);
        setFeedback({ type:'success', message:'Annonce mise à jour !' });
      } else {
        await createProperty(data, token);
        setFeedback({ type:'success', message:'Annonce créée !' });
      }
      onDone();
    } catch (err) { setFeedback({ type:'error', message:err.message }); }
    setSaving(false);
  };

  return (
    <section className="auth-card" style={{marginBottom:32}}>
      <h2>{isEdit ? 'Modifier l\'annonce' : 'Nouvelle annonce'}</h2>
      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="field"><label htmlFor="p-title">Titre</label><input id="p-title" required value={title} onChange={e=>setTitle(e.target.value)} /></div>
        <div className="field"><label htmlFor="p-desc">Description</label><textarea id="p-desc" value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <div className="two-cols">
          <div className="field"><label htmlFor="p-loc">Localisation</label><input id="p-loc" value={location} onChange={e=>setLocation(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-price">Prix / nuit (€)</label><input id="p-price" type="number" min="1" value={price} onChange={e=>setPrice(e.target.value)} /></div>
        </div>
        <div className="field"><label htmlFor="p-cover">URL image couverture</label><input id="p-cover" type="url" value={cover} onChange={e=>setCover(e.target.value)} /></div>
        <div style={{display:'flex',gap:12,justifyContent:'center'}}>
          <button className="submit-btn" type="submit" disabled={saving}>{saving ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer'}</button>
          <button className="submit-btn" type="button" onClick={onCancel} style={{background:'var(--muted)'}}>Annuler</button>
        </div>
      </form>
    </section>
  );
}

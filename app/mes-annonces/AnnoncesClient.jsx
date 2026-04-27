'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { getProperties, createProperty, updateProperty, deleteProperty, generateSlug } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import Pagination from '@/components/Pagination';
import ImageUpload from '@/components/ImageUpload';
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
    try { await deleteProperty(id, token); setFeedback({ type:'success', message:'Annonce supprimée.' }); load(); }
    catch (err) { setFeedback({ type:'error', message:err.message }); }
  };

  if (loading) return <div className="empty-state">Chargement...</div>;
  const paginated = properties.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="add-page">
      <Link href="/" className="back-link">← Retour</Link>
      {editing ? (
        <PropertyFormFull initial={editing === 'new' ? null : editing} token={token} userId={user.id}
          onDone={() => { setEditing(null); load(); }} onCancel={() => setEditing(null)} setFeedback={setFeedback} />
      ) : (
        <>
          <div className="add-header">
            <h1>Mes annonces</h1>
            <button className="submit-top" onClick={() => setEditing('new')}>+ Ajouter un logement</button>
          </div>
          {feedback && <p className={`form-feedback${feedback.type==='error'?' error':''}`}>{feedback.message}</p>}
          {properties.length === 0 && <p className="empty-state">Vous n'avez pas encore d'annonces.</p>}
          <div className="property-grid">
            {paginated.map(p => (
              <article key={p.id} className="property-card">
                <Link className="card-media" href={`/propriete/${p.slug ? p.slug+'-'+p.id : generateSlug(p.title,p.id)}`}>
                  {p.cover && <Image src={p.cover} alt={p.title} fill style={{objectFit:'cover'}} />}
                </Link>
                <div className="card-info">
                  <h3>{p.title}</h3>
                  <p className="muted">{p.location}</p>
                  <p className="price"><strong>{p.price_per_night||0}€</strong><span> / nuit</span></p>
                  <div style={{display:'flex',gap:8,marginTop:8}}>
                    <button className="primary-btn" onClick={()=>setEditing(p)} style={{fontSize:12,padding:'8px 14px'}}>Modifier</button>
                    <button className="primary-btn" onClick={()=>handleDelete(p.id)} style={{fontSize:12,padding:'8px 14px',background:'var(--muted)'}}>Supprimer</button>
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
  const [images, setImages] = useState(() => {
    if (!initial?.pictures) return [];
    const pics = Array.isArray(initial.pictures) ? initial.pictures : [];
    return pics.map(p => typeof p === 'string' ? p : p.url).filter(u => u !== initial?.cover);
  });
  const [newImageUrl, setNewImageUrl] = useState('');
  const [equipments, setEquipments] = useState(() =>
    (initial?.equipments || []).map(e => typeof e === 'string' ? e : e.name)
  );
  const [tags, setTags] = useState(() =>
    (initial?.tags || []).map(t => typeof t === 'string' ? t : t.name)
  );
  const [customTag, setCustomTag] = useState('');
  const [saving, setSaving] = useState(false);

  const toggleEquipment = (eq) => setEquipments(p => p.includes(eq) ? p.filter(e=>e!==eq) : [...p, eq]);
  const toggleTag = (tag) => setTags(p => p.includes(tag) ? p.filter(t=>t!==tag) : [...p, tag]);
  const addImageUrl = () => { if(newImageUrl.trim()){setImages(p=>[...p,newImageUrl.trim()]);setNewImageUrl('');} };
  const removeImage = (url) => setImages(p => p.filter(u => u !== url));
  const addCustomTag = () => { if(customTag.trim()&&!tags.includes(customTag.trim())){setTags(p=>[...p,customTag.trim()]);setCustomTag('');} };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const data = { title, description, location, price_per_night:Number(price), cover,
        host_id:userId, host_name:hostName, host_picture:hostPicture,
        equipments, tags, pictures:[cover,...images].filter(Boolean) };
      if (isEdit) { await updateProperty(initial.id, data, token); setFeedback({type:'success',message:'Annonce mise à jour !'}); }
      else { await createProperty(data, token); setFeedback({type:'success',message:'Annonce créée !'}); }
      onDone();
    } catch (err) { setFeedback({type:'error',message:err.message}); }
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
        {/* ── Informations principales ── */}
        <section className="form-card">
          <h2>Informations principales</h2>
          <div className="field"><label htmlFor="p-title">Titre de la propriété</label>
            <input id="p-title" required placeholder="Ex : Appartement cosy au coeur de Paris" value={title} onChange={e=>setTitle(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-desc">Description</label>
            <textarea id="p-desc" required placeholder="Décrivez votre propriété en détail..." value={description} onChange={e=>setDescription(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-loc">Localisation</label>
            <input id="p-loc" required value={location} onChange={e=>setLocation(e.target.value)} /></div>
          <div className="field"><label htmlFor="p-price">Prix par nuit (€)</label>
            <input id="p-price" type="number" min="1" value={price} onChange={e=>setPrice(e.target.value)} /></div>
        </section>

        {/* ── Images et hôte ── */}
        <section className="form-card">
          <h2>Images et hôte</h2>

          {/* Image de couverture : upload OU URL */}
          <div className="field">
            <label>Image de couverture</label>
            <ImageUpload
              onUpload={(url) => setCover(url)}
              purpose="property-cover"
              label="Uploader la couverture"
              currentImage={cover}
              compact
            />
            <div style={{marginTop:8,fontSize:12,color:'var(--muted)'}}>ou coller une URL :</div>
            <input type="url" placeholder="https://..." value={cover} onChange={e=>setCover(e.target.value)} style={{marginTop:4}} />
          </div>

          {/* Images supplémentaires : upload + URL */}
          <div className="field">
            <label>Images supplémentaires</label>
            <ImageUpload
              onUpload={(url) => setImages(prev => [...prev, url])}
              onRemove={removeImage}
              purpose="property-picture"
              label="Uploader des photos"
              multiple
              currentImages={images}
            />
            <div style={{marginTop:10,fontSize:12,color:'var(--muted)'}}>ou ajouter par URL :</div>
            <div className="inline-row" style={{marginTop:4}}>
              <input type="url" placeholder="https://..." value={newImageUrl} onChange={e=>setNewImageUrl(e.target.value)} />
              <button type="button" onClick={addImageUrl}>+</button>
            </div>
          </div>

          {/* Hôte */}
          <div className="field"><label htmlFor="p-hostname">Nom de l'hôte</label>
            <input id="p-hostname" value={hostName} onChange={e=>setHostName(e.target.value)} /></div>
          <div className="field">
            <label>Photo de l'hôte</label>
            <ImageUpload onUpload={(url)=>setHostPicture(url)} purpose="user-picture"
              label="Photo de l'hôte" currentImage={hostPicture} compact />
          </div>
        </section>

        {/* ── Équipements ── */}
        <section className="form-card">
          <h2>Équipements</h2>
          <div className="equipments-grid">
            {EQUIPMENTS_LIST.map(eq => (
              <label key={eq} className="check-row">
                <input type="checkbox" checked={equipments.includes(eq)} onChange={()=>toggleEquipment(eq)} /> {eq}
              </label>
            ))}
          </div>
        </section>

        {/* ── Catégories ── */}
        <section className="form-card">
          <h2>Catégories</h2>
          <div className="tags-wrap">
            {TAGS_LIST.map(tag => (
              <button key={tag} type="button" className={`tag-chip${tags.includes(tag)?' active':''}`} onClick={()=>toggleTag(tag)}>{tag}</button>
            ))}
            {tags.filter(t=>!TAGS_LIST.includes(t)).map(t => (
              <button key={t} type="button" className="tag-chip active" onClick={()=>toggleTag(t)}>{t}</button>
            ))}
          </div>
          <div className="field"><label htmlFor="p-customtag">Catégorie personnalisée</label>
            <div className="inline-row">
              <input id="p-customtag" value={customTag} onChange={e=>setCustomTag(e.target.value)} />
              <button type="button" onClick={addCustomTag}>+</button>
            </div>
          </div>
        </section>

        <div style={{gridColumn:'1/-1',textAlign:'center'}}>
          <button type="button" className="submit-btn" onClick={onCancel} style={{background:'var(--muted)',marginRight:12}}>Annuler</button>
        </div>
      </form>
    </>
  );
}

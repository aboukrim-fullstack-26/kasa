'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { listUsers, updateUser, createUser, getProperties, deleteProperty } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function AdminClient() {
  return <ProtectedRoute roles={['admin']}><AdminContent /></ProtectedRoute>;
}

function AdminContent() {
  const { token } = useAuth();
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState(false);

  const loadAll = async () => {
    const [u, p] = await Promise.all([listUsers(token), getProperties()]);
    setUsers(u); setProperties(p);
  };
  useEffect(() => { loadAll(); }, []);

  const tabBtn = (key, label) => (
    <button key={key} onClick={()=>setTab(key)}
      style={{background:tab===key?'var(--primary)':'var(--soft)',color:tab===key?'white':'var(--black)',
        border:'none',borderRadius:'var(--pill)',padding:'10px 24px',cursor:'pointer',fontWeight:600}}>
      {label}
    </button>
  );

  const handleDeleteProp = async (id) => {
    if (!confirm('Supprimer cette propriété ?')) return;
    try { await deleteProperty(id, token); setFeedback({type:'success',message:'Propriété supprimée'}); loadAll(); }
    catch(e) { setFeedback({type:'error',message:e.message}); }
  };

  const handleRoleChange = async (userId, newRole) => {
    try { await updateUser(userId, { role: newRole }, token); setFeedback({type:'success',message:'Rôle mis à jour'}); loadAll(); }
    catch(e) { setFeedback({type:'error',message:e.message}); }
  };

  return (
    <>
      <header className="intro centered">
        <h1>Administration</h1>
        <div style={{display:'flex',gap:12,justifyContent:'center',marginTop:12}}>
          {tabBtn('users', `Utilisateurs (${users.length})`)}
          {tabBtn('properties', `Propriétés (${properties.length})`)}
        </div>
      </header>

      {feedback && <p className={`form-feedback${feedback.type==='error'?' error':''}`} style={{maxWidth:800,margin:'0 auto 20px'}}>{feedback.message}</p>}

      {tab === 'users' && (
        <section className="auth-card" style={{maxWidth:900}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
            <h2 style={{margin:0}}>Utilisateurs</h2>
            <button className="primary-btn" onClick={()=>setNewUser(true)} style={{fontSize:13,padding:'8px 16px'}}>+ Ajouter</button>
          </div>
          {newUser && <NewUserForm token={token} onDone={()=>{setNewUser(false);loadAll();}} onCancel={()=>setNewUser(false)} setFeedback={setFeedback} />}
          <table><thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr></thead><tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email || '—'}</td>
                <td>
                  <select value={u.role} onChange={e => handleRoleChange(u.id, e.target.value)}
                    style={{padding:'4px 8px',border:'1px solid var(--line)',borderRadius:6,fontSize:13}}>
                    <option value="client">client</option>
                    <option value="owner">owner</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td>{u.email && <span style={{color:'var(--muted)',fontSize:12}}>✓ compte</span>}</td>
              </tr>
            ))}
          </tbody></table>
        </section>
      )}

      {tab === 'properties' && (
        <section className="auth-card" style={{maxWidth:900}}>
          <h2>Toutes les propriétés</h2>
          <table><thead><tr><th>ID</th><th>Titre</th><th>Hôte</th><th>Prix</th><th>Actions</th></tr></thead><tbody>
            {properties.map(p => (
              <tr key={p.id}>
                <td style={{fontSize:11,fontFamily:'monospace'}}>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.host?.name || '—'}</td>
                <td>{p.price_per_night}€</td>
                <td><button onClick={()=>handleDeleteProp(p.id)} style={{background:'none',border:'none',color:'var(--primary)',cursor:'pointer',fontWeight:600,fontSize:13}}>Supprimer</button></td>
              </tr>
            ))}
          </tbody></table>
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
    try { await createUser({ name, email, role }, token); setFeedback({type:'success',message:'Utilisateur créé'}); onDone(); }
    catch(err) { setFeedback({type:'error',message:err.message}); }
  };
  return (
    <form className="form-stack" onSubmit={handleSubmit} style={{background:'var(--soft)',padding:20,borderRadius:12,marginBottom:20}}>
      <div className="two-cols">
        <div className="field"><label>Nom</label><input required value={name} onChange={e=>setName(e.target.value)} /></div>
        <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
      </div>
      <div className="field"><label>Rôle</label>
        <select value={role} onChange={e=>setRole(e.target.value)} style={{padding:'10px 14px',border:'1px solid var(--line)',borderRadius:8}}>
          <option value="client">client</option><option value="owner">owner</option><option value="admin">admin</option>
        </select>
      </div>
      <div style={{display:'flex',gap:12}}>
        <button className="submit-btn" type="submit">Créer</button>
        <button className="submit-btn" type="button" onClick={onCancel} style={{background:'var(--muted)'}}>Annuler</button>
      </div>
    </form>
  );
}

import propertiesData from './properties.json';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

async function apiFetch(url, opts = {}) {
  try { return await fetch(url, opts); }
  catch (err) {
    if (err.message === 'Failed to fetch' || err.name === 'TypeError')
      throw new Error(`Impossible de contacter le serveur (${API_BASE}). Vérifiez que le backend est lancé.`);
    throw err;
  }
}
function authHeader(token) { return { Authorization: `Bearer ${token}` }; }

/* ═══ PROPERTIES ═══ */
export async function getProperties() {
  if (USE_MOCK) return propertiesData;
  const r = await apiFetch(`${API_BASE}/api/properties`, { next: { revalidate: 60 } });
  if (!r.ok) throw new Error('Erreur récupération propriétés');
  return r.json();
}
export async function getPropertyById(id) {
  if (USE_MOCK) return propertiesData.find(p => p.id === id) || null;
  const r = await apiFetch(`${API_BASE}/api/properties/${id}`, { next: { revalidate: 60 } });
  if (!r.ok) return null;
  return r.json();
}
export async function createProperty(data, token) {
  const r = await apiFetch(`${API_BASE}/api/properties`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify(data),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur création'); return d;
}
export async function updateProperty(id, data, token) {
  const r = await apiFetch(`${API_BASE}/api/properties/${id}`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify(data),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur mise à jour'); return d;
}
export async function deleteProperty(id, token) {
  const r = await apiFetch(`${API_BASE}/api/properties/${id}`, {
    method: 'DELETE', headers: authHeader(token),
  });
  if (!r.ok && r.status !== 204) { const d = await r.json(); throw new Error(d.error || 'Erreur suppression'); }
}

/* ═══ SLUGS ═══ */
export function generateSlug(t, id) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + id;
}
export function extractIdFromSlug(s) { return s.split('-').pop(); }

/* ═══ PRIX ═══ */
const MP = { c67ab8a7:150,b9123946:240,'46d188c5':100,'7af00cd6':120,'0979876d':170,f72a452f:140,b4c67936:80,bc6f7112:280,cb2f9222:160,d60ca600:130,'2cf259e1':110,'5323c29b':200,af6d2d48:180,'7cbb378e':150,ba55a0cc:110,'1e181317':100,'1e180563':100,'2139a317':220,'6ff132c6':170,cb02d69b:200 };
export function getPropertyPrice(id) { return MP[id] || 120; }

/* ═══ AUTH ═══ */
export async function loginUser(email, password) {
  const r = await apiFetch(`${API_BASE}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Identifiants incorrects'); return d;
}
export async function registerUser(data) {
  const r = await apiFetch(`${API_BASE}/auth/register`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || "Erreur inscription"); return d;
}

/* ═══ USERS ═══ */
export async function getUser(id, token) {
  const r = await apiFetch(`${API_BASE}/api/users/${id}`, { headers: authHeader(token) });
  if (!r.ok) return null; return r.json();
}
export async function updateUser(id, data, token) {
  const r = await apiFetch(`${API_BASE}/api/users/${id}`, {
    method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify(data),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur mise à jour profil'); return d;
}
export async function listUsers(token) {
  const r = await apiFetch(`${API_BASE}/api/users`, { headers: authHeader(token) });
  if (!r.ok) throw new Error('Accès refusé'); return r.json();
}
export async function createUser(data, token) {
  const r = await apiFetch(`${API_BASE}/api/users`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify(data),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur création'); return d;
}

/* ═══ FAVORITES ═══ */
export async function addFavoriteApi(pid, token) {
  const r = await apiFetch(`${API_BASE}/api/properties/${pid}/favorite`, { method: 'POST', headers: authHeader(token) });
  const d = await r.json(); if (!r.ok) throw new Error(d.error); return d;
}
export async function removeFavoriteApi(pid, token) {
  const r = await apiFetch(`${API_BASE}/api/properties/${pid}/favorite`, { method: 'DELETE', headers: authHeader(token) });
  const d = await r.json(); if (!r.ok) throw new Error(d.error); return d;
}
export async function getUserFavorites(uid, token) {
  const r = await apiFetch(`${API_BASE}/api/users/${uid}/favorites`, { headers: authHeader(token) });
  if (!r.ok) return []; return r.json();
}

/* ═══ MESSAGES ═══ */
export async function getConversations(token) {
  const r = await apiFetch(`${API_BASE}/api/messages/conversations`, { headers: authHeader(token) });
  if (!r.ok) return []; return r.json();
}
export async function getMessagesWith(userId, token) {
  const r = await apiFetch(`${API_BASE}/api/messages/${userId}`, { headers: authHeader(token) });
  if (!r.ok) return []; return r.json();
}
export async function sendMessage(receiverId, content, propertyId, token) {
  const r = await apiFetch(`${API_BASE}/api/messages`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify({ receiver_id: receiverId, content, property_id: propertyId }),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur envoi'); return d;
}

/* ═══ RATINGS ═══ */
export async function addRating(pid, score, token, comment = null) {
  const r = await apiFetch(`${API_BASE}/api/properties/${pid}/ratings`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify({ score: Number(score), comment }),
  });
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur notation'); return d;
}

/* ═══ UPLOAD D'IMAGES ═══ */

/**
 * Upload une image vers le serveur via POST /api/uploads/image (multipart/form-data).
 * @param {File} file - Objet File du navigateur
 * @param {string} token - JWT Bearer token
 * @param {{ purpose?: string, property_id?: string }} [meta] - Métadonnées optionnelles
 * @returns {Promise<{ url: string, filename: string, size: number, mimetype: string }>}
 */
export async function uploadImage(file, token, meta = {}) {
  const formData = new FormData();
  formData.append('file', file);
  if (meta.purpose) formData.append('purpose', meta.purpose);
  if (meta.property_id) formData.append('property_id', meta.property_id);

  const r = await apiFetch(`${API_BASE}/api/uploads/image`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error || "Erreur lors de l'upload");
  // Retourner l'URL complète (avec le domaine du backend)
  return { ...d, url: `${API_BASE}${d.url}` };
}

/**
 * Supprime une ou plusieurs images du serveur.
 * @param {string[]} urls - URLs ou noms de fichiers à supprimer
 * @param {string} token - JWT Bearer token
 * @returns {Promise<object>}
 */
export async function deleteImages(urls, token) {
  const r = await apiFetch(`${API_BASE}/api/uploads/images`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...authHeader(token) },
    body: JSON.stringify({ urls }),
  });
  return r.json();
}

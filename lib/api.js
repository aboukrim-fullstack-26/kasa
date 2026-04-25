/**
 * @module lib/api
 * @description Service de communication avec l'API Express.js Kasa.
 *
 * Architecture double-mode :
 * - **Mode mock** (défaut) : lit properties.json pour un rendu SSR/SSG autonome.
 * - **Mode API** : appelle l'API REST Express.js (JWT, SQLite, CRUD complet).
 */

import propertiesData from './properties.json';

/** URL de base de l'API Express.js (port 3001 pour éviter le conflit avec Next.js) */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

/** Indique si l'on utilise les données locales au lieu de l'API */
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

/**
 * Wrapper fetch avec gestion d'erreur réseau propre.
 * Transforme les "Failed to fetch" en messages compréhensibles.
 * @param {string} url
 * @param {RequestInit} [options]
 * @returns {Promise<Response>}
 */
async function apiFetch(url, options = {}) {
  try {
    const res = await fetch(url, options);
    return res;
  } catch (err) {
    if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
      throw new Error(
        `Impossible de contacter le serveur (${API_BASE}). ` +
        `Vérifiez que le backend est lancé : cd dev-react-P12-main && npm start`
      );
    }
    throw err;
  }
}

/* ═══════ PROPRIÉTÉS ═══════ */

/**
 * Récupère la liste complète des propriétés.
 * @returns {Promise<Array<object>>}
 */
export async function getProperties() {
  if (USE_MOCK) return propertiesData;
  const res = await apiFetch(`${API_BASE}/api/properties`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Erreur lors de la récupération des propriétés');
  return res.json();
}

/**
 * Récupère une propriété par son identifiant ou slug.
 * @param {string} idOrSlug
 * @returns {Promise<object|null>}
 */
export async function getPropertyById(idOrSlug) {
  if (USE_MOCK) {
    return propertiesData.find((p) => p.id === idOrSlug) || null;
  }
  const res = await apiFetch(`${API_BASE}/api/properties/${idOrSlug}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

/* ═══════ SLUGS ═══════ */

/**
 * Génère un slug URL-friendly à partir du titre et de l'id.
 * @param {string} title
 * @param {string} id
 * @returns {string}
 */
export function generateSlug(title, id) {
  const base = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${base}-${id}`;
}

/**
 * Extrait l'identifiant de propriété à partir d'un slug.
 * @param {string} slug
 * @returns {string}
 */
export function extractIdFromSlug(slug) {
  const parts = slug.split('-');
  return parts[parts.length - 1];
}

/* ═══════ PRIX (mock uniquement) ═══════ */

const MOCK_PRICES = {
  c67ab8a7: 150, b9123946: 240, '46d188c5': 100, '7af00cd6': 120,
  '0979876d': 170, f72a452f: 140, b4c67936: 80, bc6f7112: 280,
  cb2f9222: 160, d60ca600: 130, '2cf259e1': 110, '5323c29b': 200,
  af6d2d48: 180, '7cbb378e': 150, ba55a0cc: 110, '1e181317': 100,
  '1e180563': 100, '2139a317': 220, '6ff132c6': 170, cb02d69b: 200,
};

/**
 * Retourne le prix par nuit d'une propriété.
 * @param {string} id
 * @returns {number}
 */
export function getPropertyPrice(id) {
  return MOCK_PRICES[id] || 120;
}

/* ═══════ AUTHENTIFICATION ═══════ */

/**
 * Connecte un utilisateur via l'API Express.js.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ token: string, user: object }>}
 */
export async function loginUser(email, password) {
  const res = await apiFetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Identifiants incorrects');
  return data;
}

/**
 * Inscrit un nouvel utilisateur via l'API Express.js.
 * @param {{ name: string, email: string, password: string, role?: string }} userData
 * @returns {Promise<{ token: string, user: object }>}
 */
export async function registerUser(userData) {
  const res = await apiFetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erreur lors de l'inscription");
  return data;
}

/* ═══════ FAVORIS (API) ═══════ */

/**
 * Ajoute une propriété aux favoris (API).
 * @param {string} propertyId
 * @param {string} token
 * @returns {Promise<object>}
 */
export async function addFavoriteApi(propertyId, token) {
  const res = await apiFetch(`${API_BASE}/api/properties/${propertyId}/favorite`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur ajout favori');
  return data;
}

/**
 * Retire une propriété des favoris (API).
 * @param {string} propertyId
 * @param {string} token
 * @returns {Promise<object>}
 */
export async function removeFavoriteApi(propertyId, token) {
  const res = await apiFetch(`${API_BASE}/api/properties/${propertyId}/favorite`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur retrait favori');
  return data;
}

/**
 * Récupère la liste des favoris d'un utilisateur (API).
 * @param {number} userId
 * @param {string} token
 * @returns {Promise<Array>}
 */
export async function getUserFavorites(userId, token) {
  const res = await apiFetch(`${API_BASE}/api/users/${userId}/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return [];
  return res.json();
}

/**
 * Ajoute une note à une propriété.
 * @param {string} propertyId
 * @param {number} value
 * @param {string} token
 * @returns {Promise<object>}
 */
export async function addRating(propertyId, value, token) {
  const res = await apiFetch(`${API_BASE}/api/properties/${propertyId}/ratings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ value }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur notation');
  return data;
}

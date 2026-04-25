/**
 * @module lib/api
 * @description Service de communication avec l'API Express.js Kasa.
 *
 * Architecture double-mode :
 * - **Mode mock** (défaut) : lit properties.json pour un rendu SSR/SSG autonome.
 *   Permet le déploiement sans backend (Vercel, pages statiques).
 * - **Mode API** : appelle l'API REST Express.js (JWT, SQLite, CRUD complet).
 *
 * Toutes les fonctions conservent la même signature quel que soit le mode,
 * ce qui rend le basculement transparent pour les composants consommateurs.
 */

import propertiesData from './properties.json';

/** URL de base de l'API Express.js */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

/** Indique si l'on utilise les données locales au lieu de l'API */
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

/* ═══════════════════════════════════════════════════════════
   PROPRIÉTÉS
   ═══════════════════════════════════════════════════════════ */

/**
 * Récupère la liste complète des propriétés.
 * @returns {Promise<Array<object>>} Tableau d'objets propriété
 */
export async function getProperties() {
  if (USE_MOCK) return propertiesData;
  const res = await fetch(`${API_BASE}/api/properties`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Erreur lors de la récupération des propriétés');
  return res.json();
}

/**
 * Récupère une propriété par son identifiant ou slug.
 * L'API Express accepte l'id OU le slug dans GET /api/properties/:id.
 * @param {string} idOrSlug - Identifiant ou slug de la propriété
 * @returns {Promise<object|null>} La propriété ou null
 */
export async function getPropertyById(idOrSlug) {
  if (USE_MOCK) {
    return propertiesData.find((p) => p.id === idOrSlug) || null;
  }
  const res = await fetch(`${API_BASE}/api/properties/${idOrSlug}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

/* ═══════════════════════════════════════════════════════════
   SLUGS
   ═══════════════════════════════════════════════════════════ */

/**
 * Génère un slug URL-friendly à partir du titre et de l'id.
 * En mode API, le slug est fourni par le backend ; cette fonction
 * est utilisée uniquement en mode mock pour les liens internes.
 * @param {string} title - Titre de la propriété
 * @param {string} id - Identifiant court
 * @returns {string} Slug (ex: "appartement-cosy-c67ab8a7")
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
 * Le slug se termine toujours par "-{id}" (8 caractères hexadécimaux).
 * @param {string} slug - Le slug complet
 * @returns {string} L'identifiant extrait
 */
export function extractIdFromSlug(slug) {
  const parts = slug.split('-');
  return parts[parts.length - 1];
}

/* ═══════════════════════════════════════════════════════════
   PRIX (mock uniquement, l'API fournit price_per_night)
   ═══════════════════════════════════════════════════════════ */

/** Prix mock déterministes, cohérents avec la maquette HTML */
const MOCK_PRICES = {
  c67ab8a7: 150, b9123946: 240, '46d188c5': 100, '7af00cd6': 120,
  '0979876d': 170, f72a452f: 140, b4c67936: 80, bc6f7112: 280,
  cb2f9222: 160, d60ca600: 130, '2cf259e1': 110, '5323c29b': 200,
  af6d2d48: 180, '7cbb378e': 150, ba55a0cc: 110, '1e181317': 100,
  '1e180563': 100, '2139a317': 220, '6ff132c6': 170, cb02d69b: 200,
};

/**
 * Retourne le prix par nuit d'une propriété.
 * En mode API, le prix est inclus dans l'objet propriété (price_per_night).
 * En mode mock, utilise la table de prix statique.
 * @param {string} id - Identifiant de la propriété
 * @returns {number} Prix en euros par nuit
 */
export function getPropertyPrice(id) {
  return MOCK_PRICES[id] || 120;
}

/* ═══════════════════════════════════════════════════════════
   AUTHENTIFICATION (appels API réels)
   ═══════════════════════════════════════════════════════════ */

/**
 * Connecte un utilisateur via l'API Express.js.
 * @param {string} email - Email de l'utilisateur
 * @param {string} password - Mot de passe
 * @returns {Promise<{ token: string, user: object }>} Token JWT et données utilisateur
 * @throws {Error} Si les identifiants sont invalides
 */
export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur de connexion');
  return data;
}

/**
 * Inscrit un nouvel utilisateur via l'API Express.js.
 * @param {{ name: string, email: string, password: string, role?: string }} userData
 * @returns {Promise<{ token: string, user: object }>}
 * @throws {Error} Si l'inscription échoue
 */
export async function registerUser(userData) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Erreur lors de l'inscription");
  return data;
}

/* ═══════════════════════════════════════════════════════════
   FAVORIS (API)
   ═══════════════════════════════════════════════════════════ */

/**
 * Ajoute une propriété aux favoris de l'utilisateur connecté (API).
 * @param {string} propertyId - ID de la propriété
 * @param {string} token - JWT Bearer token
 * @returns {Promise<object>} Réponse de l'API
 */
export async function addFavoriteApi(propertyId, token) {
  const res = await fetch(`${API_BASE}/api/properties/${propertyId}/favorite`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur ajout favori');
  return data;
}

/**
 * Retire une propriété des favoris de l'utilisateur connecté (API).
 * @param {string} propertyId - ID de la propriété
 * @param {string} token - JWT Bearer token
 * @returns {Promise<object>}
 */
export async function removeFavoriteApi(propertyId, token) {
  const res = await fetch(`${API_BASE}/api/properties/${propertyId}/favorite`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur retrait favori');
  return data;
}

/**
 * Récupère la liste des favoris d'un utilisateur (API).
 * @param {number} userId - ID de l'utilisateur
 * @param {string} token - JWT Bearer token
 * @returns {Promise<Array>} Liste des propriétés favorites
 */
export async function getUserFavorites(userId, token) {
  const res = await fetch(`${API_BASE}/api/users/${userId}/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return [];
  return res.json();
}

/* ═══════════════════════════════════════════════════════════
   RATINGS (API)
   ═══════════════════════════════════════════════════════════ */

/**
 * Ajoute une note à une propriété.
 * @param {string} propertyId - ID de la propriété
 * @param {number} value - Note (1-5)
 * @param {string} token - JWT Bearer token
 * @returns {Promise<object>}
 */
export async function addRating(propertyId, value, token) {
  const res = await fetch(`${API_BASE}/api/properties/${propertyId}/ratings`, {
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

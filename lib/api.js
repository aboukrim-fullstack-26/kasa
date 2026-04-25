/**
 * @module lib/api
 * @description Service de communication avec l'API Kasa.
 * En production, ces fonctions appellent l'API Express.js.
 * En mode statique (déploiement sans backend), elles lisent le fichier
 * properties.json embarqué pour permettre un rendu SSR/SSG autonome.
 *
 * Chaque fonction est asynchrone afin de conserver la même signature
 * qu'un véritable appel réseau et de faciliter la migration vers l'API.
 */

import propertiesData from './properties.json';

/** URL de base de l'API Express.js (utilisée uniquement si le backend est actif) */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/** @type {boolean} Indique si l'on utilise les données locales au lieu de l'API */
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

/**
 * Récupère la liste complète des propriétés.
 * @returns {Promise<Array<import('./types').Property>>} Tableau d'objets propriété
 */
export async function getProperties() {
  if (USE_MOCK) {
    return propertiesData;
  }
  const res = await fetch(`${API_BASE}/properties`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Erreur lors de la récupération des propriétés');
  return res.json();
}

/**
 * Récupère une propriété par son identifiant unique.
 * @param {string} id - Identifiant de la propriété (ex: "c67ab8a7")
 * @returns {Promise<import('./types').Property|null>} La propriété ou null si introuvable
 */
export async function getPropertyById(id) {
  if (USE_MOCK) {
    return propertiesData.find((p) => p.id === id) || null;
  }
  const res = await fetch(`${API_BASE}/properties/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

/**
 * Génère un slug URL-friendly à partir du titre et de l'id d'une propriété.
 * Le slug est composé du titre slugifié suivi de l'identifiant court,
 * ce qui garantit l'unicité tout en restant lisible pour le SEO.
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

/**
 * Récupère les prix simulés pour les propriétés.
 * Dans la version mock, les prix sont calculés à partir de l'id
 * pour être déterministes et cohérents avec la maquette HTML statique.
 * @type {Record<string, number>}
 */
const MOCK_PRICES = {
  c67ab8a7: 150, b9123946: 240, '46d188c5': 100, '7af00cd6': 120,
  '0979876d': 170, f72a452f: 140, b4c67936: 80, bc6f7112: 280,
  cb2f9222: 160, d60ca600: 130, '2cf259e1': 110, '5323c29b': 200,
  af6d2d48: 180, '7cbb378e': 150, ba55a0cc: 110, '1e181317': 100,
  '1e180563': 100, '2139a317': 220, '6ff132c6': 170, cb02d69b: 200,
};

/**
 * Retourne le prix par nuit d'une propriété.
 * @param {string} id - Identifiant de la propriété
 * @returns {number} Prix en euros par nuit
 */
export function getPropertyPrice(id) {
  return MOCK_PRICES[id] || 120;
}

/**
 * @module app/sitemap
 * @description Génère le sitemap XML du site pour le SEO.
 * Next.js transforme automatiquement cette fonction en fichier /sitemap.xml.
 * Inclut toutes les routes statiques et dynamiques (propriétés).
 */
import { getProperties, generateSlug } from '@/lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://kasa.vercel.app';

/**
 * Génère le sitemap du site.
 * @returns {Promise<import('next').MetadataRoute.Sitemap>}
 */
export default async function sitemap() {
  const properties = await getProperties();

  const propertyUrls = properties.map((p) => ({
    url: `${BASE_URL}/propriete/${generateSlug(p.title, p.id)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE_URL}/a-propos`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/favoris`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE_URL}/messagerie`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.4 },
    { url: `${BASE_URL}/connexion`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/inscription`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    ...propertyUrls,
  ];
}

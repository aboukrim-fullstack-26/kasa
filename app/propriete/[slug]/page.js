/**
 * @module app/propriete/[slug]/page
 * @description Page de détail d'une propriété Kasa.
 * Server Component avec route dynamique – le slug contient le titre slugifié
 * et l'identifiant de la propriété (ex: "appartement-cosy-c67ab8a7").
 * L'identifiant est extrait du slug pour récupérer les données.
 *
 * Inclut : carousel d'images, informations, équipements, tags, carte hôte,
 * bouton favori et microdonnées schema.org (LodgingBusiness).
 */
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProperties, getPropertyById, extractIdFromSlug, getPropertyPrice } from '@/lib/api';
import Carousel from '@/components/Carousel';
import FavoriteButton from '@/components/FavoriteButton';
import Rating from '@/components/Rating';
import Button from '@/components/Button';

/**
 * Génère les métadonnées dynamiques pour le SEO.
 * @param {{ params: { slug: string } }} context
 * @returns {Promise<import('next').Metadata>}
 */
export async function generateMetadata({ params }) {
  const id = extractIdFromSlug(params.slug);
  const property = await getPropertyById(id);
  if (!property) return { title: 'Propriété introuvable' };
  return {
    title: property.title,
    description: property.description,
  };
}

/**
 * Pré-génère les routes statiques pour toutes les propriétés (SSG).
 * @returns {Promise<Array<{ slug: string }>>}
 */
export async function generateStaticParams() {
  const { generateSlug } = await import('@/lib/api');
  const properties = await getProperties();
  return properties.map((p) => ({
    slug: generateSlug(p.title, p.id),
  }));
}

/**
 * Page détail propriété.
 * @param {{ params: { slug: string } }} props
 * @returns {Promise<JSX.Element>}
 */
export default async function PropertyPage({ params }) {
  const id = extractIdFromSlug(params.slug);
  const property = await getPropertyById(id);

  if (!property) notFound();

  const price = getPropertyPrice(property.id);

  /* Microdonnées schema.org pour résultats enrichis Google */
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: property.title,
    description: property.description,
    address: { '@type': 'PostalAddress', addressRegion: property.location },
    image: property.pictures,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: property.rating,
      bestRating: '5',
      ratingCount: '1',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Retour aux annonces
      </Link>

      <article className="property-detail">
        {/* ── Carousel ── */}
        <Carousel images={property.pictures} alt={property.title} />

        {/* ── Titre + prix + favori ── */}
        <header className="detail-title-block">
          <div>
            <h1>{property.title}</h1>
            <p className="detail-location">📍 {property.location}</p>
          </div>
          <div className="detail-actions">
            <p className="detail-price">
              <strong>{price}€</strong>
              <span> par nuit</span>
            </p>
            <FavoriteButton id={property.id} variant="large" />
          </div>
        </header>

        {/* ── Description ── */}
        <section className="detail-section">
          <h2>Description</h2>
          <p>{property.description}</p>
        </section>

        {/* ── Équipements ── */}
        <section className="detail-section">
          <h2>Équipements</h2>
          <ul className="pill-list">
            {property.equipments.map((eq) => (
              <li key={eq}>{eq}</li>
            ))}
          </ul>
        </section>

        {/* ── Tags / Catégories ── */}
        {property.tags && property.tags.length > 0 && (
          <section className="detail-section">
            <h2>Catégorie</h2>
            <ul className="pill-list">
              {property.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Carte hôte ── */}
        <section className="host-card">
          <h2>Votre hôte</h2>
          <div className="host-row">
            <div className="host-mini">
              <span>{property.host.name}</span>
              <Image
                src={property.host.picture}
                alt={property.host.name}
                width={64}
                height={64}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
            <Rating value={property.rating} />
          </div>
          <div className="host-actions">
            <Link className="primary-btn" href="/messagerie">
              Envoyer un message
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}

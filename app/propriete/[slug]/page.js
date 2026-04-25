/**
 * @module app/propriete/[slug]/page
 * @description Page de détail d'une propriété Kasa.
 * Server Component avec route dynamique – le slug contient le titre slugifié
 * et l'identifiant de la propriété (ex: "appartement-cosy-c67ab8a7").
 *
 * Supporte deux formats de données :
 * - **Mode mock** : données issues de properties.json
 * - **Mode API** : données issues de GET /api/properties/:id avec
 *   price_per_night, slug, host_id, pictures[], equipments[], tags[]
 *
 * Inclut : carousel, informations, équipements, tags, carte hôte,
 * bouton favori et microdonnées schema.org (LodgingBusiness).
 */
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProperties, getPropertyById, extractIdFromSlug, getPropertyPrice, generateSlug } from '@/lib/api';
import Carousel from '@/components/Carousel';
import FavoriteButton from '@/components/FavoriteButton';
import Rating from '@/components/Rating';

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
  const properties = await getProperties();
  return properties.map((p) => ({
    slug: p.slug
      ? `${p.slug}-${p.id}`
      : generateSlug(p.title, p.id),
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

  // Gère les deux formats : API (price_per_night) et mock (table MOCK_PRICES)
  const price = property.price_per_night || getPropertyPrice(property.id);

  // Gère les deux formats pour pictures : API retourne un tableau ou un objet
  const pictures = Array.isArray(property.pictures)
    ? property.pictures.map((p) => (typeof p === 'string' ? p : p.url))
    : [property.cover];

  // Gère les deux formats pour host : API peut retourner { host_name, host_picture } ou { host: { name, picture } }
  const hostName = property.host?.name || property.host_name || 'Hôte';
  const hostPicture = property.host?.picture || property.host_picture || '';

  // Rating : API retourne rating_avg, mock retourne rating
  const ratingValue = property.rating_avg || property.rating || 0;

  // Équipements et tags : API retourne des objets { name }, mock retourne des strings
  const equipments = (property.equipments || []).map((eq) =>
    typeof eq === 'string' ? eq : eq.name
  );
  const tags = (property.tags || []).map((t) =>
    typeof t === 'string' ? t : t.name
  );

  /* Microdonnées schema.org pour résultats enrichis Google */
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: property.title,
    description: property.description,
    address: { '@type': 'PostalAddress', addressRegion: property.location },
    image: pictures,
    priceRange: `${price}€ par nuit`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: ratingValue,
      bestRating: '5',
      ratingCount: property.ratings_count || '1',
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
        <Carousel images={pictures} alt={property.title} />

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
        {equipments.length > 0 && (
          <section className="detail-section">
            <h2>Équipements</h2>
            <ul className="pill-list">
              {equipments.map((eq) => (
                <li key={eq}>{eq}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Tags / Catégories ── */}
        {tags.length > 0 && (
          <section className="detail-section">
            <h2>Catégorie</h2>
            <ul className="pill-list">
              {tags.map((tag) => (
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
              <span>{hostName}</span>
              {hostPicture && (
                <Image
                  src={hostPicture}
                  alt={hostName}
                  width={64}
                  height={64}
                  style={{ borderRadius: '50%', objectFit: 'cover' }}
                  loading="lazy"
                />
              )}
            </div>
            <Rating value={ratingValue} />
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

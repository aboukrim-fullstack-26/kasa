/**
 * @module app/propriete/[slug]/page
 * @description Page de détail d'une propriété Kasa.
 * Utilise des éléments Collapse (accordéon) interactifs pour la description
 * et les équipements, conformément au Product Backlog Sprint 1.
 */
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProperties, getPropertyById, extractIdFromSlug, getPropertyPrice, generateSlug } from '@/lib/api';
import Carousel from '@/components/Carousel';
import FavoriteButton from '@/components/FavoriteButton';
import Rating from '@/components/Rating';
import Collapse from '@/components/Collapse';
import ContactOwnerBtn from './ContactOwnerBtn';

export async function generateMetadata({ params }) {
  const id = extractIdFromSlug(params.slug);
  const p = await getPropertyById(id);
  if (!p) return { title: 'Propriété introuvable' };
  return { title: p.title, description: p.description };
}

export async function generateStaticParams() {
  const props = await getProperties();
  return props.map(p => ({ slug: p.slug ? `${p.slug}-${p.id}` : generateSlug(p.title, p.id) }));
}

export default async function PropertyPage({ params }) {
  const id = extractIdFromSlug(params.slug);
  const property = await getPropertyById(id);
  if (!property) notFound();

  const price = property.price_per_night || getPropertyPrice(property.id);
  const pictures = Array.isArray(property.pictures)
    ? property.pictures.map(p => typeof p === 'string' ? p : p.url) : [property.cover];
  const hostName = property.host?.name || property.host_name || 'Hôte';
  const hostPicture = property.host?.picture || property.host_picture || '';
  const hostId = property.host?.id || null;
  const ratingValue = property.rating_avg || property.rating || 0;
  const equipments = (property.equipments || []).map(e => typeof e === 'string' ? e : e.name);
  const tags = (property.tags || []).map(t => typeof t === 'string' ? t : t.name);

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'LodgingBusiness',
    name: property.title, description: property.description,
    address: { '@type': 'PostalAddress', addressRegion: property.location },
    image: pictures, priceRange: `${price}€ par nuit`,
    aggregateRating: { '@type': 'AggregateRating', ratingValue, bestRating: '5', ratingCount: property.ratings_count || '1' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="back-link"><span aria-hidden="true">←</span> Retour aux annonces</Link>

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
            <p className="detail-price"><strong>{price}€</strong><span> par nuit</span></p>
            <FavoriteButton id={property.id} variant="large" />
          </div>
        </header>

        {/* ── Tags ── */}
        {tags.length > 0 && (
          <div className="detail-section">
            <ul className="pill-list">{tags.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        )}

        {/* ── Collapse : Description ── */}
        <div className="detail-section">
          <Collapse title="Description" defaultOpen>
            <p>{property.description}</p>
          </Collapse>
        </div>

        {/* ── Collapse : Équipements ── */}
        {equipments.length > 0 && (
          <div className="detail-section">
            <Collapse title="Équipements">
              <ul className="pill-list">
                {equipments.map(eq => <li key={eq}>{eq}</li>)}
              </ul>
            </Collapse>
          </div>
        )}

        {/* ── Carte hôte ── */}
        <section className="host-card">
          <h2>Votre hôte</h2>
          <div className="host-row">
            <div className="host-mini">
              <span>{hostName}</span>
              {hostPicture && (
                <Image src={hostPicture} alt={hostName} width={64} height={64}
                  style={{ borderRadius: '50%', objectFit: 'cover' }} loading="lazy" />
              )}
            </div>
            <Rating value={ratingValue} />
          </div>
          <div className="host-actions">
            <ContactOwnerBtn hostId={hostId} hostName={hostName} propertyId={property.id} />
          </div>
        </section>
      </article>
    </>
  );
}

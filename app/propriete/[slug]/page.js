import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProperties, getPropertyById, extractIdFromSlug, getPropertyPrice, generateSlug } from '@/lib/api';
import Carousel from '@/components/Carousel';
import Collapse from '@/components/Collapse';
import ContactOwnerBtn from './ContactOwnerBtn';
import s from './detail.module.css';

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
  const pictures = Array.isArray(property.pictures) && property.pictures.length > 0
    ? property.pictures.map(p => typeof p === 'string' ? p : p.url)
    : [property.cover];

  const hostName = property.host?.name || property.host_name || 'Hôte';
  const hostPicture = property.host?.picture || property.host_picture || '';
  const hostId = property.host?.id || null;
  const ratingValue = Math.round(Number(property.rating_avg || property.rating || 0));
  const equipments = (property.equipments || []).map(e => typeof e === 'string' ? e : e.name);
  const tags = (property.tags || []).map(t => typeof t === 'string' ? t : t.name);

  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'LodgingBusiness',
    name: property.title, description: property.description,
    address: { '@type': 'PostalAddress', addressRegion: property.location },
    image: pictures, priceRange: `${price}€ par nuit`,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: ratingValue || 1, bestRating: '5', ratingCount: '1' },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/" className={s.backLink}>← Retour aux annonces</Link>

      <div className={s.layout}>
        {/* Colonne gauche : carousel + info + collapses */}
        <div className={s.mainCol}>
          {/* Carousel (exigence backlog Sprint 1 US4) */}
          <Carousel images={pictures} alt={property.title} />

          {/* Bloc info : titre + localisation + tags */}
          <article className={s.infoCard}>
            <h1 className={s.title}>{property.title}</h1>
            <p className={s.location}>
              <span className={s.pinIcon} aria-hidden="true">📍</span>
              {property.location}
            </p>

            {tags.length > 0 && (
              <ul className={s.chipsList} aria-label="Catégories">
                {tags.map(t => <li key={t} className={s.chip}>{t}</li>)}
              </ul>
            )}
          </article>

          {/* Collapses (exigence backlog Sprint 1 US4) */}
          <div className={s.collapses}>
            <Collapse title="Description" defaultOpen>
              <p>{property.description}</p>
            </Collapse>

            {equipments.length > 0 && (
              <Collapse title="Équipements">
                <ul className={s.equipmentsList}>
                  {equipments.map(eq => <li key={eq}>{eq}</li>)}
                </ul>
              </Collapse>
            )}
          </div>
        </div>

        {/* Colonne droite : carte hôte sticky (esprit maquette) */}
        <aside className={s.hostCard}>
          <h2 className={s.hostTitle}>Votre hôte</h2>
          <div className={s.hostRow}>
            {hostPicture ? (
              <Image src={hostPicture} alt={hostName} width={64} height={64}
                className={s.hostPhoto} loading="lazy" />
            ) : (
              <div className={s.hostPhotoFallback} aria-hidden="true">{hostName.charAt(0)}</div>
            )}
            <div className={s.hostInfo}>
              <span className={s.hostName}>{hostName}</span>
            </div>
            {ratingValue > 0 && (
              <div className={s.hostRating} aria-label={`Note ${ratingValue} sur 5`}>
                <span className={s.star}>★</span>
                <span>{ratingValue}</span>
              </div>
            )}
          </div>

          <div className={s.hostActions}>
            <ContactOwnerBtn hostId={hostId} hostName={hostName} propertyId={property.id} />
            <Link href={`/messagerie?to=${hostId || ''}&property=${property.id}`}
              className={s.messageBtn}>
              Envoyer un message
            </Link>
          </div>

          {price > 0 && (
            <p className={s.price}>
              <strong>{price}€</strong>
              <span> / nuit</span>
            </p>
          )}
        </aside>
      </div>
    </>
  );
}

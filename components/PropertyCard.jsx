import Link from 'next/link';
import Image from 'next/image';
import FavoriteButton from './FavoriteButton';
import { generateSlug, getPropertyPrice } from '@/lib/api';
import s from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
  const slug = property.slug ? `${property.slug}-${property.id}` : generateSlug(property.title, property.id);
  const price = property.price_per_night || getPropertyPrice(property.id);

  return (
    <article className={s.card} data-property-card={property.id}>
      <Link className={s.media} href={`/propriete/${slug}`} aria-label={`Voir : ${property.title}`}>
        <Image src={property.cover} alt={property.title} fill sizes="(max-width:768px) 100vw,(max-width:1023px) 50vw,33vw" style={{objectFit:'cover'}} loading="lazy" />
      </Link>
      <FavoriteButton id={property.id} variant="small" />
      <Link className={s.info} href={`/propriete/${slug}`}>
        <h3>{property.title}</h3>
        <p className="muted">{property.location}</p>
        <p className="price"><strong>{price}€</strong><span> par nuit</span></p>
      </Link>
    </article>
  );
}

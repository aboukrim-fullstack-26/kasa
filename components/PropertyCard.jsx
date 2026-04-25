/**
 * @module components/PropertyCard
 * @description Carte de propriété réutilisable pour la grille d'accueil et la page favoris.
 * Affiche l'image de couverture, le titre, la localisation, le prix et un
 * bouton favori. Utilise next/image pour l'optimisation automatique des images.
 *
 * Supporte deux formats de données :
 * - **Mode mock** : { id, title, cover, location, ... } (properties.json)
 * - **Mode API** : { id, title, cover, location, slug, price_per_night, ... }
 *
 * Le slug et le prix sont extraits de l'objet propriété si fournis par l'API,
 * sinon calculés localement via les utilitaires de lib/api.js.
 */
import Link from 'next/link';
import Image from 'next/image';
import FavoriteButton from './FavoriteButton';
import { generateSlug, getPropertyPrice } from '@/lib/api';

/**
 * Carte de propriété.
 * @param {{ property: object }} props
 * @returns {JSX.Element}
 */
export default function PropertyCard({ property }) {
  // Utilise le slug de l'API s'il existe, sinon le génère localement
  const slug = property.slug
    ? `${property.slug}-${property.id}`
    : generateSlug(property.title, property.id);

  // Utilise le prix de l'API s'il existe, sinon le prix mock
  const price = property.price_per_night || getPropertyPrice(property.id);

  return (
    <article className="property-card" data-property-card={property.id}>
      <Link
        className="card-media"
        href={`/propriete/${slug}`}
        aria-label={`Voir le logement : ${property.title}`}
      >
        <Image
          src={property.cover}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1023px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          loading="lazy"
        />
      </Link>

      <FavoriteButton id={property.id} variant="small" />

      <Link className="card-info" href={`/propriete/${slug}`}>
        <h3>{property.title}</h3>
        <p className="muted">{property.location}</p>
        <p className="price">
          <strong>{price}€</strong>
          <span> par nuit</span>
        </p>
      </Link>
    </article>
  );
}

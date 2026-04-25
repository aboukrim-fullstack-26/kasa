/**
 * @module app/page
 * @description Page d'accueil du site Kasa.
 * Server Component – les données sont récupérées côté serveur via
 * getProperties() et le HTML est pré-rendu (SSR/SSG) pour un
 * temps de chargement optimal et un bon SEO.
 *
 * Affiche : héro + bannière + grille de propriétés + section "Comment ça marche".
 */
import Image from 'next/image';
import { getProperties } from '@/lib/api';
import PropertyCard from '@/components/PropertyCard';

/**
 * Page d'accueil – liste de toutes les propriétés.
 * @returns {Promise<JSX.Element>}
 */
export default async function HomePage() {
  const properties = await getProperties();

  return (
    <>
      {/* ── Héro ── */}
      <header className="hero">
        <h1>Chez vous, partout et ailleurs</h1>
        <p>
          Avec Kasa, vivez des séjours uniques dans des hébergements chaleureux,
          sélectionnés avec soin par nos hôtes.
        </p>
      </header>

      {/* ── Bannière photo ── */}
      <section className="wide-banner" aria-label="Photo d'ambiance d'une maison Kasa">
        <Image
          src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=1600&q=70"
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
          priority
        />
      </section>

      {/* ── Grille des propriétés ── */}
      <section className="property-grid" aria-label="Liste des logements disponibles">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </section>

      {/* ── Comment ça marche ── */}
      <section className="how" aria-labelledby="how-title">
        <h2 id="how-title">Comment ça marche ?</h2>
        <p>
          Que vous partiez pour un week-end improvisé, des vacances en famille ou un
          voyage professionnel, Kasa vous aide à trouver un lieu qui vous ressemble.
        </p>
        <div className="how-cards">
          <article>
            <h3>Recherchez</h3>
            <p>Entrez votre destination, vos dates et laissez Kasa faire le reste.</p>
          </article>
          <article>
            <h3>Réservez</h3>
            <p>Profitez d&apos;une plateforme sécurisée et de profils d&apos;hôtes vérifiés.</p>
          </article>
          <article>
            <h3>Vivez l&apos;expérience</h3>
            <p>
              Installez-vous, profitez de votre séjour, et sentez-vous chez vous, partout.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}

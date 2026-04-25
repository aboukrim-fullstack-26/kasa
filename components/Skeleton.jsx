/**
 * @module components/Skeleton
 * @description Composant de placeholder animé (skeleton loader).
 * Affiché pendant le chargement des données pour améliorer l'UX
 * perçue. Utilise une animation CSS shimmer.
 *
 * @example
 * <Skeleton count={6} />
 */

/**
 * Grille de cartes skeleton pour simuler le chargement.
 * @param {{ count?: number }} props - Nombre de cartes à afficher
 * @returns {JSX.Element}
 */
export default function Skeleton({ count = 6 }) {
  return (
    <section className="property-grid" aria-busy="true" aria-label="Chargement des propriétés">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="property-card" style={{ overflow: 'hidden' }}>
          <div className="skeleton skeleton-card" />
          <div style={{ padding: '16px 18px' }}>
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-text short" />
          </div>
        </div>
      ))}
    </section>
  );
}

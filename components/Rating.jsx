/**
 * @module components/Rating
 * @description Composant d'affichage de note sous forme d'étoiles.
 * Server Component pur (aucun état). Affiche 5 étoiles dont `value`
 * sont pleines (classe .filled) et le reste vides, dans un conteneur
 * accessible avec aria-label.
 *
 * @example
 * <Rating value={4} />
 */

/**
 * Affiche une note de 1 à 5 étoiles.
 * @param {{ value: number | string }} props - Note (1-5)
 * @returns {JSX.Element}
 */
export default function Rating({ value }) {
  const num = Number(value) || 0;
  return (
    <div className="rating" aria-label={`Note ${num} sur 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={`star${star <= num ? ' filled' : ''}`}>
          ★
        </span>
      ))}
    </div>
  );
}

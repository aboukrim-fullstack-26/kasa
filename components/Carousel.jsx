/**
 * @module components/Carousel
 * @description Diaporama (carousel) de photos pour la page détail d'une propriété.
 * Affiche les images en plein cadre avec des boutons précédent/suivant
 * et un compteur "n / total". Si une seule image est présente, les contrôles
 * de navigation sont masqués conformément aux spécifications.
 *
 * Client Component : gère l'index de l'image courante via useState.
 *
 * @example
 * <Carousel images={['url1.jpg', 'url2.jpg']} alt="Appartement cosy" />
 */
'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';

/**
 * Carousel d'images responsive avec navigation.
 * @param {{ images: string[], alt: string }} props
 * @returns {JSX.Element}
 */
export default function Carousel({ images, alt }) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const hasMultiple = total > 1;

  /**
   * Navigue vers l'image précédente (boucle circulaire).
   * @function
   */
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  /**
   * Navigue vers l'image suivante (boucle circulaire).
   * @function
   */
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  /**
   * Navigue directement vers une image par son index (miniatures).
   * @param {number} targetIndex
   */
  const goTo = useCallback((targetIndex) => {
    setIndex(targetIndex);
  }, []);

  return (
    <>
      <section className="carousel" aria-label="Photos du logement" data-testid="carousel">
        <div className="carousel-frame">
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${alt} - photo ${i + 1}`}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              className={`carousel-image${i === index ? ' active' : ''}`}
              priority={i === 0}
              loading={i === 0 ? 'eager' : 'lazy'}
              data-testid={`carousel-image-${i}`}
            />
          ))}
        </div>

        {/* Contrôles masqués si une seule image */}
        {hasMultiple && (
          <>
            <button
              className="carousel-btn prev"
              type="button"
              onClick={prev}
              aria-label="Photo précédente"
              data-testid="carousel-prev"
            >
              ‹
            </button>
            <button
              className="carousel-btn next"
              type="button"
              onClick={next}
              aria-label="Photo suivante"
              data-testid="carousel-next"
            >
              ›
            </button>
            <p className="carousel-count" data-testid="carousel-count">
              <span data-testid="carousel-current">{index + 1}</span> / {total}
            </p>
          </>
        )}
      </section>

      {/* Miniatures (max 4) */}
      {hasMultiple && (
        <ul className="thumbs" aria-label="Miniatures des photos">
          {images.slice(0, 4).map((src, i) => (
            <li key={src}>
              <button type="button" onClick={() => goTo(i)} aria-label={`Photo ${i + 1}`}>
                <Image
                  src={src}
                  alt={`Photo ${i + 1}`}
                  width={200}
                  height={200}
                  style={{ objectFit: 'cover' }}
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

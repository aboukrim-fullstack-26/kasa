/**
 * @module components/Carousel
 * @description Diaporama (carousel) de photos pour la page détail.
 * Navigation circulaire (prev/next), compteur, miniatures.
 * Masque les contrôles si une seule image.
 *
 * Accessibilité clavier :
 * - Flèche gauche → image précédente
 * - Flèche droite → image suivante
 * - Le composant est focusable (tabIndex=0) et annonce le changement d'image
 *
 * Client Component : gère l'index de l'image courante via useState.
 *
 * @example
 * <Carousel images={['url1.jpg', 'url2.jpg']} alt="Appartement cosy" />
 */
'use client';

import { useState, useCallback, useRef } from 'react';
import Image from 'next/image';

/**
 * Carousel d'images responsive avec navigation clavier.
 * @param {{ images: string[], alt: string }} props
 * @returns {JSX.Element}
 */
export default function Carousel({ images, alt }) {
  const [index, setIndex] = useState(0);
  const carouselRef = useRef(null);
  const total = images.length;
  const hasMultiple = total > 1;

  /** Navigue vers l'image précédente (boucle circulaire). */
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  /** Navigue vers l'image suivante (boucle circulaire). */
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  /** Navigue directement vers une image par son index (miniatures). */
  const goTo = useCallback((targetIndex) => {
    setIndex(targetIndex);
  }, []);

  /**
   * Gère la navigation clavier (flèches gauche/droite).
   * @param {React.KeyboardEvent} e
   */
  const handleKeyDown = useCallback((e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
  }, [hasMultiple, prev, next]);

  return (
    <>
      <section
        className="carousel"
        aria-label="Photos du logement"
        aria-roledescription="carousel"
        data-testid="carousel"
        tabIndex={hasMultiple ? 0 : undefined}
        onKeyDown={handleKeyDown}
        ref={carouselRef}
      >
        <div className="carousel-frame" aria-live="polite">
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${alt} - photo ${i + 1} sur ${total}`}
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
              <button type="button" onClick={() => goTo(i)} aria-label={`Aller à la photo ${i + 1}`}>
                <Image
                  src={src}
                  alt=""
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

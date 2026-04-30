'use client';
import { useState, useCallback, useRef } from 'react';
import Image from 'next/image';
import s from './Carousel.module.css';

export default function Carousel({ images, alt }) {
  const [index, setIndex] = useState(0);
  const carouselRef = useRef(null);
  const total = images.length;
  const hasMultiple = total > 1;

  const prev = useCallback(() => setIndex(i => (i-1+total)%total), [total]);
  const next = useCallback(() => setIndex(i => (i+1)%total), [total]);
  const goTo = useCallback((i) => setIndex(i), []);
  const handleKeyDown = useCallback((e) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
  }, [hasMultiple, prev, next]);

  return (
    <>
      <section className={s.carousel} aria-label="Photos du logement" aria-roledescription="carousel"
        data-testid="carousel" tabIndex={hasMultiple ? 0 : undefined} onKeyDown={handleKeyDown} ref={carouselRef}>
        <div className={s.frame} aria-live="polite">
          {images.map((src, i) => (
            <Image key={src} src={src} alt={`${alt} - photo ${i+1} sur ${total}`}
              fill sizes="100vw" style={{objectFit:'cover'}}
              className={`${s.image}${i===index ? ' active' : ''}`}
              priority={i===0} loading={i===0?'eager':'lazy'} data-testid={`carousel-image-${i}`} />
          ))}
        </div>
        {hasMultiple && (
          <>
            <button className={`${s.btn} ${s.prev}`} type="button" onClick={prev} aria-label="Photo précédente" data-testid="carousel-prev">‹</button>
            <button className={`${s.btn} ${s.next}`} type="button" onClick={next} aria-label="Photo suivante" data-testid="carousel-next">›</button>
            <p className={s.count} data-testid="carousel-count"><span data-testid="carousel-current">{index+1}</span> / {total}</p>
          </>
        )}
      </section>
      {hasMultiple && (
        <ul className={s.thumbs} aria-label="Miniatures">
          {images.slice(0,4).map((src,i) => (
            <li key={src}><button type="button" onClick={()=>goTo(i)} aria-label={`Photo ${i+1}`}>
              <Image src={src} alt="" width={200} height={200} style={{objectFit:'cover'}} loading="lazy" />
            </button></li>
          ))}
        </ul>
      )}
    </>
  );
}

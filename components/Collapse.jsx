/**
 * @module components/Collapse
 * @description Composant accordéon réutilisable avec animation fluide.
 * Permet d'ouvrir/fermer une section au clic sur le titre.
 * Utilise une transition CSS max-height pour l'animation d'ouverture/fermeture.
 *
 * Client Component : gère l'état ouvert/fermé via useState.
 *
 * @example
 * <Collapse title="Description" defaultOpen>
 *   <p>Contenu de la description...</p>
 * </Collapse>
 */
'use client';

import { useState, useRef, useEffect } from 'react';

/**
 * Section pliable avec animation.
 * @param {{ title: string, children: React.ReactNode, defaultOpen?: boolean }} props
 * @returns {JSX.Element}
 */
export default function Collapse({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(defaultOpen ? 'none' : '0px');

  useEffect(() => {
    if (contentRef.current) {
      setHeight(open ? `${contentRef.current.scrollHeight}px` : '0px');
    }
  }, [open]);

  return (
    <div className="collapse-wrapper" data-testid="collapse">
      <button
        className="collapse-header"
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-expanded={open}
        aria-controls={`collapse-${title}`}
      >
        <span className="collapse-title">{title}</span>
        <span className={`collapse-chevron${open ? ' open' : ''}`} aria-hidden="true">›</span>
      </button>
      <div
        id={`collapse-${title}`}
        className="collapse-body"
        ref={contentRef}
        style={{ maxHeight: height }}
        role="region"
        aria-labelledby={`collapse-${title}`}
      >
        <div className="collapse-inner">
          {children}
        </div>
      </div>
    </div>
  );
}

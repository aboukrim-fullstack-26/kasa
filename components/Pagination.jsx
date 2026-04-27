/**
 * @module components/Pagination
 * @description Composant de pagination réutilisable.
 * @param {{ total: number, page: number, perPage: number, onChange: (p:number)=>void }} props
 */
'use client';

export default function Pagination({ total, page, perPage, onChange }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Page précédente">‹</button>
      {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
        <button key={p} className={p === page ? 'active' : ''} onClick={() => onChange(p)} aria-label={`Page ${p}`}
          aria-current={p === page ? 'page' : undefined}>{p}</button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page >= pages} aria-label="Page suivante">›</button>
    </nav>
  );
}

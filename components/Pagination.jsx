'use client';
import s from './Pagination.module.css';
export default function Pagination({ total, page, perPage, onChange }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;
  return (
    <nav className={s.pagination} aria-label="Pagination">
      <button className={s.btn} onClick={() => onChange(page-1)} disabled={page<=1} aria-label="Page précédente">‹</button>
      {Array.from({length:pages},(_,i)=>i+1).map(p => (
        <button key={p} className={`${s.btn}${p===page?` ${s.active}`:''}`} onClick={()=>onChange(p)} aria-label={`Page ${p}`} aria-current={p===page?'page':undefined}>{p}</button>
      ))}
      <button className={s.btn} onClick={() => onChange(page+1)} disabled={page>=pages} aria-label="Page suivante">›</button>
    </nav>
  );
}

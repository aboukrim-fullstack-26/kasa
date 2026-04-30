import s from './Rating.module.css';
export default function Rating({ value }) {
  const num = Number(value) || 0;
  return (
    <div className={s.rating} aria-label={`Note ${num} sur 5`}>
      {[1,2,3,4,5].map(star => (
        <span key={star} className={`${s.star}${star <= num ? ` ${s.filled}` : ''}`}>★</span>
      ))}
    </div>
  );
}

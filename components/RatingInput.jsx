/**
 * @module components/RatingInput
 * @description Composant de notation interactive (étoiles cliquables).
 * Permet à un utilisateur connecté de noter une propriété de 1 à 5.
 * Affiche la note actuelle et permet de la modifier.
 * Client Component (interactions, useAuth, état).
 */
'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { addRating } from '@/lib/api';

/**
 * @param {{ propertyId: string, currentRating: number, ratingsCount: number }} props
 */
export default function RatingInput({ propertyId, currentRating = 0, ratingsCount = 0 }) {
  const { isAuthenticated, token } = useAuth();
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [avg, setAvg] = useState(Number(currentRating) || 0);
  const [count, setCount] = useState(Number(ratingsCount) || 0);
  const [error, setError] = useState(null);

  const handleRate = useCallback(async (score) => {
    if (!isAuthenticated || !token) return;
    setError(null);
    try {
      const result = await addRating(propertyId, score, token);
      setAvg(result.rating_avg);
      setCount(result.ratings_count);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      setError(err.message);
    }
  }, [propertyId, isAuthenticated, token]);

  return (
    <div className="rating-input-wrap">
      <div className="rating-input" role="radiogroup" aria-label="Noter cette propriété">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`rating-star ${star <= (hover || Math.round(avg)) ? 'filled' : ''}`}
            onMouseEnter={() => isAuthenticated && setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => handleRate(star)}
            disabled={!isAuthenticated}
            aria-label={`${star} étoile${star > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
      <span className="rating-info">
        {avg > 0 ? `${avg}/5` : 'Pas encore noté'} · {count} avis
      </span>
      {submitted && <span className="rating-success">Merci pour votre note !</span>}
      {error && <span className="rating-error">{error}</span>}
      {!isAuthenticated && <span className="rating-hint">Connectez-vous pour noter</span>}
    </div>
  );
}

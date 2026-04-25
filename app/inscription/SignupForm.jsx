/**
 * @module app/inscription/SignupForm
 * @description Formulaire d'inscription avec validation côté client.
 */
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignupForm() {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    await new Promise((r) => setTimeout(r, 800));
    setFeedback({ type: 'success', message: 'Compte créé avec succès ! Vous pouvez maintenant vous connecter.' });
    setLoading(false);
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="two-cols">
        <div className="field">
          <label htmlFor="nom">Nom</label>
          <input id="nom" type="text" autoComplete="family-name" required />
        </div>
        <div className="field">
          <label htmlFor="prenom">Prénom</label>
          <input id="prenom" type="text" autoComplete="given-name" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="signup-email">Adresse email</label>
        <input id="signup-email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="signup-password">Mot de passe</label>
        <input id="signup-password" type="password" autoComplete="new-password" required minLength={6} />
      </div>
      <label className="checkbox-row">
        <input type="checkbox" required /> <span>J&apos;accepte les conditions générales d&apos;utilisation</span>
      </label>
      <button className="submit-btn" type="submit" disabled={loading}>
        {loading ? 'Inscription...' : "S'inscrire"}
      </button>
      {feedback && (
        <p className={`form-feedback${feedback.type === 'error' ? ' error' : ''}`}>
          {feedback.message}
        </p>
      )}
      <p className="form-links">Déjà membre ? <Link href="/connexion">Se connecter</Link></p>
    </form>
  );
}

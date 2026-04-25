/**
 * @module app/connexion/LoginForm
 * @description Formulaire de connexion interactif (Client Component).
 * Gère la validation, l'état du formulaire et l'affichage du feedback.
 */
'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * Formulaire de connexion avec validation.
 * @returns {JSX.Element}
 */
export default function LoginForm() {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  /**
   * Gère la soumission du formulaire.
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    // Simulation d'appel API (délai réseau)
    await new Promise((r) => setTimeout(r, 800));

    setFeedback({ type: 'success', message: 'Connexion réussie ! Redirection...' });
    setLoading(false);
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="login-email">Adresse email</label>
        <input id="login-email" type="email" autoComplete="email" required placeholder="nom@exemple.fr" />
      </div>
      <div className="field">
        <label htmlFor="login-password">Mot de passe</label>
        <input id="login-password" type="password" autoComplete="current-password" required placeholder="••••••••" />
      </div>
      <label className="checkbox-row">
        <input type="checkbox" /> <span>Se souvenir de moi</span>
      </label>
      <button className="submit-btn" type="submit" disabled={loading}>
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
      {feedback && (
        <p className={`form-feedback${feedback.type === 'error' ? ' error' : ''}`}>
          {feedback.message}
        </p>
      )}
      <p className="form-links"><a href="#">Mot de passe oublié ?</a></p>
      <p className="form-links">Pas encore membre ? <Link href="/inscription">Créer un compte</Link></p>
    </form>
  );
}

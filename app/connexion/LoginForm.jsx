/**
 * @module app/connexion/LoginForm
 * @description Formulaire de connexion connecté à l'API Express.js.
 * Utilise le contexte AuthContext pour la gestion du JWT.
 * En cas de succès, redirige vers la page d'accueil.
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

/**
 * Formulaire de connexion avec appel API réel.
 * @returns {JSX.Element}
 */
export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  /**
   * Gère la soumission : appelle POST /auth/login via le contexte.
   * @param {React.FormEvent} e
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      await login(email, password);
      setFeedback({ type: 'success', message: 'Connexion réussie ! Redirection...' });
      setTimeout(() => router.push('/'), 800);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || 'Identifiants incorrects.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="login-email">Adresse email</label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          required
          placeholder="nom@exemple.fr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="login-password">Mot de passe</label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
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
      <p className="form-links">Pas encore membre ? <Link href="/inscription">Créer un compte</Link></p>
    </form>
  );
}

/**
 * @module app/inscription/SignupForm
 * @description Formulaire d'inscription connecté à l'API Express.js.
 * Appelle POST /auth/register avec nom, email, mot de passe.
 * En cas de succès, connecte automatiquement l'utilisateur et redirige.
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function SignupForm() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      await register({
        name: `${prenom} ${nom}`.trim(),
        email,
        password,
        role: 'client',
      });
      setFeedback({ type: 'success', message: 'Compte créé ! Redirection...' });
      setTimeout(() => router.push('/'), 800);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message || "Erreur lors de l'inscription." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="two-cols">
        <div className="field">
          <label htmlFor="nom">Nom</label>
          <input id="nom" type="text" autoComplete="family-name" required value={nom} onChange={(e) => setNom(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="prenom">Prénom</label>
          <input id="prenom" type="text" autoComplete="given-name" required value={prenom} onChange={(e) => setPrenom(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="signup-email">Adresse email</label>
        <input id="signup-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="signup-password">Mot de passe</label>
        <input id="signup-password" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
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

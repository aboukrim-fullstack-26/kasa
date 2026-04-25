/**
 * @module app/connexion/page
 * @description Page de connexion utilisateur.
 * Formulaire fonctionnel avec validation côté client.
 * En production, soumet les données à l'API Express.js (/api/auth/login).
 * En mode mock, simule une connexion réussie avec feedback visuel.
 */
import LoginForm from './LoginForm';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Connexion',
  description: 'Connectez-vous à votre compte Kasa.',
};

export default function ConnexionPage() {
  return (
    <section className="auth-card">
      <h1>Connexion</h1>
      <p className="subtitle">
        Connectez-vous pour gérer vos favoris, votre messagerie et vos logements.
      </p>
      <LoginForm />
    </section>
  );
}

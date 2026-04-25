/**
 * @module app/inscription/page
 * @description Page d'inscription utilisateur.
 * Formulaire complet avec nom, prénom, email, mot de passe.
 */
import SignupForm from './SignupForm';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Inscription',
  description: 'Créez votre compte Kasa pour publier ou réserver un logement.',
};

export default function InscriptionPage() {
  return (
    <section className="auth-card">
      <h1>Inscription</h1>
      <p className="subtitle">
        Créez votre espace Kasa pour publier un logement ou préparer votre prochain séjour.
      </p>
      <SignupForm />
    </section>
  );
}

/**
 * @module app/not-found
 * @description Page 404 personnalisée.
 * S'affiche lorsque l'utilisateur accède à une URL inexistante
 * ou lorsque notFound() est appelé dans un Server Component.
 */
import Link from 'next/link';

/** @type {import('next').Metadata} */
export const metadata = { title: '404 - Page introuvable' };

export default function NotFound() {
  return (
    <section className="auth-card">
      <h1>Page introuvable</h1>
      <p className="subtitle">
        Oups ! La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <p className="form-links">
        <Link href="/">Retour à l&apos;accueil</Link>
      </p>
    </section>
  );
}

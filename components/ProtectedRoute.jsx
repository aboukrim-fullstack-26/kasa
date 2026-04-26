'use client';
import { useAuth } from '@/lib/AuthContext';
import Link from 'next/link';
export default function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <div className="empty-state">Chargement...</div>;
  if (!isAuthenticated) return (
    <section className="auth-card">
      <h1>Connexion requise</h1>
      <p className="subtitle">Vous devez être connecté pour accéder à cette page.</p>
      <p className="form-links"><Link href="/connexion">Se connecter</Link> ou <Link href="/inscription">Créer un compte</Link></p>
    </section>
  );
  if (roles && !roles.includes(user?.role)) return (
    <section className="auth-card">
      <h1>Accès refusé</h1>
      <p className="subtitle">Vous n'avez pas les permissions nécessaires.</p>
      <p className="form-links"><Link href="/">Retour à l'accueil</Link></p>
    </section>
  );
  return children;
}

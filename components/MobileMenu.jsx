'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import s from './MobileMenu.module.css';

export default function MobileMenu({ open, onClose }) {
  const { isAuthenticated, user, logout } = useAuth();
  const role = user?.role;
  return (
    <div className={s.menu} hidden={!open}>
      <button className={s.close} type="button" aria-label="Fermer" onClick={onClose}>×</button>
      <nav aria-label="Navigation mobile" onClick={onClose}>
        <Link href="/">Accueil</Link>
        <Link href="/a-propos">À propos</Link>
        {isAuthenticated ? (
          <>
            <Link href="/favoris">Favoris</Link>
            <Link href="/messagerie">Messagerie</Link>
            <Link href="/profil">Mon profil</Link>
            {(role==='owner'||role==='admin') && <Link href="/mes-annonces">Mes annonces</Link>}
            {role==='admin' && <Link href="/admin">Administration</Link>}
            <button className={s.logoutBtn} onClick={(e)=>{e.stopPropagation();logout();onClose();}}>Déconnexion</button>
          </>
        ) : (
          <><Link href="/connexion">Connexion</Link><Link href="/inscription">Inscription</Link></>
        )}
      </nav>
    </div>
  );
}

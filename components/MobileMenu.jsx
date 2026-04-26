'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
export default function MobileMenu({ open, onClose }) {
  const { isAuthenticated, user, logout } = useAuth();
  const role = user?.role;
  return (
    <div id="mobile-menu" className="mobile-menu" hidden={!open}>
      <button className="mobile-close" type="button" aria-label="Fermer" onClick={onClose}>×</button>
      <nav aria-label="Navigation mobile" onClick={onClose}>
        <Link href="/">Accueil</Link>
        <Link href="/a-propos">À propos</Link>
        {isAuthenticated ? (
          <>
            <Link href="/favoris">Favoris</Link>
            <Link href="/messagerie">Messagerie</Link>
            <Link href="/profil">Mon profil</Link>
            {(role === 'owner' || role === 'admin') && <Link href="/mes-annonces">Mes annonces</Link>}
            {role === 'admin' && <Link href="/admin">Administration</Link>}
            <button onClick={(e)=>{e.stopPropagation();logout();onClose();}}
              style={{display:'block',width:'100%',textAlign:'left',padding:'14px 0',fontSize:'18px',borderBottom:'1px solid var(--line)',background:'none',border:'none',cursor:'pointer',color:'var(--primary)',fontWeight:600}}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link href="/connexion">Connexion</Link>
            <Link href="/inscription">Inscription</Link>
          </>
        )}
      </nav>
    </div>
  );
}

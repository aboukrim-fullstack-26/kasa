/**
 * @module components/Providers
 * @description Wrapper de providers côté client.
 * Regroupe AuthProvider et FavoritesProvider dans un seul composant
 * utilisé par le layout racine. Cela permet de garder le layout
 * comme Server Component tout en fournissant les contextes React.
 */
'use client';

import { AuthProvider } from '@/lib/AuthContext';
import { FavoritesProvider } from '@/lib/FavoritesContext';

/**
 * Enveloppe les children avec tous les providers client.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export default function Providers({ children }) {
  return (
    <AuthProvider>
      <FavoritesProvider>
        {children}
      </FavoritesProvider>
    </AuthProvider>
  );
}

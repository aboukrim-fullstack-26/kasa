/**
 * @module components/Providers
 * @description Wrapper de providers côté client.
 * Regroupe tous les Context Providers (auth, thème, etc.) dans un seul
 * composant utilisé par le layout racine. Cela permet de garder le layout
 * comme Server Component tout en fournissant les contextes React nécessaires.
 */
'use client';

import { AuthProvider } from '@/lib/AuthContext';

/**
 * Enveloppe les children avec tous les providers client.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export default function Providers({ children }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}

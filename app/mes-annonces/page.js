import { Suspense } from 'react';
import AnnoncesClient from './AnnoncesClient';

export const metadata = { title: 'Mes annonces' };

export default function MesAnnoncesPage() {
  return (
    <Suspense fallback={<div className="empty-state">Chargement...</div>}>
      <AnnoncesClient />
    </Suspense>
  );
}

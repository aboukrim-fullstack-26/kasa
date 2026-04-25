/**
 * @module app/favoris/page
 * @description Page des favoris de l'utilisateur.
 * Composant hybride : la liste complète des propriétés est chargée côté
 * serveur, puis le filtrage par IDs favoris (stockés en localStorage)
 * est effectué côté client via le composant FavoritesGrid.
 *
 * Cette approche permet d'avoir un rendu initial rapide tout en
 * accédant au localStorage (API navigateur, indisponible côté serveur).
 */
import { getProperties } from '@/lib/api';
import FavoritesGrid from './FavoritesGrid';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Mes favoris',
  description: 'Retrouvez les logements que vous avez enregistrés en favoris.',
};

export default async function FavoritesPage() {
  const properties = await getProperties();

  return (
    <>
      <header className="intro centered">
        <h1>Mes favoris</h1>
        <p>Retrouvez ici les logements enregistrés depuis la page d&apos;accueil ou les pages détail.</p>
      </header>
      <FavoritesGrid properties={properties} />
    </>
  );
}

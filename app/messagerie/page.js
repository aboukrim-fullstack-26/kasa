/**
 * @module app/messagerie/page
 * @description Page de messagerie – interface de chat fonctionnelle.
 * Composant hybride : le layout est rendu côté serveur, mais les
 * interactions (envoi de message, changement de conversation) sont
 * gérées côté client via le composant ChatClient.
 */
import ChatClient from './ChatClient';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Messagerie',
  description: 'Échangez avec les hôtes et voyageurs sur Kasa.',
};

export default function MessageriePage() {
  return <ChatClient />;
}

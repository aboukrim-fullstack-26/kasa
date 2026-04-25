/**
 * @module app/layout
 * @description Layout racine de l'application Kasa.
 * Définit la structure HTML commune (header, footer), les métadonnées SEO
 * globales et les microdonnées schema.org pour le référencement.
 * Ce composant est un Server Component Next.js : il est rendu côté serveur
 * à chaque requête, ce qui améliore le temps de chargement initial (FCP).
 */

import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';

/** @type {import('next').Metadata} */
export const metadata = {
  title: {
    default: 'Kasa – Location d\'appartements entre particuliers',
    template: '%s | Kasa',
  },
  description:
    'Kasa vous permet de trouver et réserver des appartements et maisons entre particuliers partout en France. Plus de 500 nouvelles annonces chaque jour.',
  keywords: ['location', 'appartement', 'maison', 'particuliers', 'France', 'Kasa'],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Kasa',
  },
};

/**
 * Microdonnées schema.org pour le site (Organization).
 * Permet aux moteurs de recherche de comprendre la nature du site
 * et d'afficher des résultats enrichis.
 * @see https://schema.org/Organization
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Kasa',
  url: 'https://kasa.vercel.app',
  logo: 'https://kasa.vercel.app/logo.svg',
  description:
    'Plateforme de location d\'appartements et maisons entre particuliers en France.',
  sameAs: [],
};

/**
 * Layout racine – enveloppe toutes les pages de l'application.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/logo-footer.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Providers>
          <div className="app">
            <a href="#main-content" className="skip-link">
              Aller au contenu principal
            </a>
            <Header />
            <main id="main-content" className="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

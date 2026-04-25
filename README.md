# Kasa – Plateforme de location d'appartements entre particuliers

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-61DAFB)
![Tests](https://img.shields.io/badge/Tests-20%20passed-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## Description du projet

Kasa est une application web de location d'appartements et de maisons entre particuliers. Ce projet est une refonte complète du site existant (historiquement en ASP.NET) vers une stack JavaScript moderne : **Next.js 14** (App Router) pour le front-end et **Express.js** pour le back-end (API REST).

L'application est entièrement **responsive**, **accessible** (WCAG) et **optimisée** pour les performances (Lighthouse).

## Pré-requis

- **Node.js** ≥ 18.17 (LTS recommandé)
- **npm** ≥ 9
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)

## Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/votre-username/kasa.git
cd kasa

# 2. Installer les dépendances
npm install

# 3. Configurer l'environnement
cp .env.local.example .env.local
# Par défaut, l'app utilise les données mock (JSON local)
# Pour connecter l'API Express.js, modifier NEXT_PUBLIC_USE_MOCK=false
```

## Lancement du projet

```bash
# Mode développement (hot reload)
npm run dev
# → Ouvrir http://localhost:3000

# Build de production
npm run build
npm start

# Lancer les tests unitaires
npm test

# Tests avec couverture
npm run test:coverage
```

## Structure du projet

```
kasa/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.js           # Layout racine (header, footer, SEO)
│   ├── page.js             # Page d'accueil
│   ├── not-found.js        # Page 404 personnalisée
│   ├── sitemap.js          # Sitemap XML dynamique
│   ├── globals.css         # Styles globaux (design system Kasa)
│   ├── a-propos/           # Page À propos
│   ├── propriete/[slug]/   # Page détail propriété (route dynamique)
│   ├── favoris/            # Page des favoris (localStorage)
│   ├── messagerie/         # Interface de chat
│   ├── connexion/          # Formulaire de connexion
│   └── inscription/        # Formulaire d'inscription
├── components/             # Composants React réutilisables
│   ├── Header.jsx          # Navigation principale
│   ├── Footer.jsx          # Pied de page
│   ├── MobileMenu.jsx      # Menu mobile overlay
│   ├── PropertyCard.jsx    # Carte de propriété
│   ├── Carousel.jsx        # Diaporama d'images
│   ├── FavoriteButton.jsx  # Bouton favori (localStorage)
│   ├── Rating.jsx          # Étoiles de notation
│   ├── Button.jsx          # Bouton réutilisable
│   └── Skeleton.jsx        # Loader animé
├── lib/                    # Logique métier et données
│   ├── api.js              # Service API (mock / Express.js)
│   └── properties.json     # Données des propriétés (mock)
├── __tests__/              # Tests unitaires
│   ├── Carousel.test.jsx   # Tests du diaporama (10 tests)
│   └── FavoriteButton.test.jsx # Tests des favoris (10 tests)
└── public/                 # Assets statiques
    ├── logo.svg            # Logo Kasa (header)
    └── logo-footer.svg     # Logo compact (footer + mobile)
```

## Technologies utilisées

| Technologie | Rôle |
|---|---|
| Next.js 14 | Framework React avec SSR/SSG, App Router |
| React 18 | Bibliothèque UI (composants, hooks) |
| CSS Modules (globals) | Styles fidèles à la maquette Figma |
| Jest | Framework de tests unitaires |
| Testing Library | Utilitaires de test orientés utilisateur |
| next/image | Optimisation automatique des images |

## Fonctionnalités

- **Listing des propriétés** : grille responsive avec images optimisées
- **Page détail** : carousel, équipements, carte hôte, notation
- **Favoris** : persistance localStorage, synchronisation inter-pages
- **Messagerie** : interface de chat fonctionnelle avec envoi de messages
- **Authentification** : formulaires de connexion et inscription
- **SEO** : sitemap XML, microdonnées schema.org, métadonnées dynamiques
- **Accessibilité** : skip-link, aria-labels, focus-visible, rôles ARIA
- **Performance** : SSR, lazy loading, image optimization, skeleton loaders

## Tests

20 tests unitaires couvrent les composants critiques :
- **Carousel** (10 tests) : rendu, navigation, boucle circulaire, image unique
- **FavoriteButton** (10 tests) : toggle, localStorage, variantes, propagation

```bash
npm test
```

## Connexion avec le Backend Express.js

Le projet frontend se connecte à l'API backend Express.js fournie dans le dépôt `dev-react-P12-main`.

### Lancement du backend

```bash
# Dans un terminal séparé
cd dev-react-P12-main
npm install
npm start
# → API disponible sur http://localhost:3000
# → Documentation API : http://localhost:3000/docs.html
```

### Configuration du frontend pour l'API

```bash
# Dans .env.local, basculer en mode API :
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Endpoints API utilisés

| Endpoint | Méthode | Rôle |
|---|---|---|
| `/api/properties` | GET | Liste des propriétés |
| `/api/properties/:id` | GET | Détail d'une propriété |
| `/auth/login` | POST | Connexion (retourne JWT) |
| `/auth/register` | POST | Inscription |
| `/api/properties/:id/favorite` | POST/DELETE | Ajouter/retirer favori |
| `/api/users/:id/favorites` | GET | Liste des favoris |
| `/api/properties/:id/ratings` | POST | Ajouter une note |

### Authentification

L'API utilise JWT (JSON Web Token). Le frontend stocke le token dans le localStorage et l'envoie dans le header `Authorization: Bearer <token>` pour les requêtes authentifiées (favoris, notation).

### Mode déploiement (sans backend)

Par défaut (`NEXT_PUBLIC_USE_MOCK=true`), le frontend fonctionne en autonome avec les données mock embarquées (`lib/properties.json`). Les favoris utilisent uniquement le localStorage. La connexion et l'inscription fonctionnent en simulation.

# Kasa - Plateforme de location entre particuliers

Refonte complète du site Kasa (ASP.NET → Next.js 14) pour le projet 8 OpenClassrooms.

**38 commits · 67 fichiers · 16 composants · 10 pages · 20 tests**

## Stack

- **Next.js 14** (App Router) + **React 18**
- **Express.js 5** (SQLite + JWT) — backend fourni, patché pour CORS et messagerie
- **Jest** + **Testing Library** (20 tests unitaires)
- **CSS Modules** scopés par composant + variables CSS centralisées

## Pré-requis

- Node.js >= 18.17 (LTS)
- npm >= 9

## Installation

```bash
git clone https://github.com/votre-username/kasa.git
cd kasa
npm install
```

## Lancement

```bash
# Mode mock (sans backend)
npm run dev          # → http://localhost:3000

# Mode API (avec backend Express.js)
# Terminal 1 :
cd kasa-backend && npm install && npm start  # → http://localhost:3001
# Terminal 2 :
NEXT_PUBLIC_USE_MOCK=false npm run dev       # → http://localhost:3000

# Tests
npm test             # 20/20
npm run test:coverage
```

## Configuration (.env.local)

```
NEXT_PUBLIC_USE_MOCK=true                    # true = mock, false = API
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_BASE_URL=https://kasa.vercel.app
```

## Structure

```
app/                          → 10 pages (App Router Next.js)
  layout.js                   → Providers + Header + Footer
  page.js + HomeClient.jsx    → Accueil (SearchFilter + Pagination)
  globals.css                 → Design system (variables CSS)
  sitemap.js / not-found.js   → SEO + 404
  a-propos/                   → Page À propos
  propriete/[slug]/page.js    → Détail (Carousel + Collapse + carte hôte sticky)
  favoris/                    → Page favoris (filtrage Context)
  messagerie/                 → Chat (API messages)
  connexion/ + inscription/   → Auth JWT
  profil/                     → 3 onglets (info + sécurité + favoris)
  mes-annonces/               → CRUD propriétés (owner)
  admin/                      → CRUD users + props (admin)

components/                   → 16 composants + 10 CSS Modules
  Header / Footer / MobileMenu
  PropertyCard / Carousel / Collapse / FavoriteButton
  ImageUpload / SearchFilter / Pagination / Rating / RatingInput
  Button / Skeleton / ProtectedRoute / Providers

lib/                          → Logique métier
  api.js (20 fonctions)       → Service Layer mock/API
  AuthContext.js              → JWT (login/register/logout)
  FavoritesContext.js         → Context + localStorage
  properties.json             → 20 propriétés mock

__tests__/                    → 20 tests
  Carousel.test.jsx           → 10 tests (navigation, clavier, boucle)
  FavoriteButton.test.jsx     → 10 tests (Context, localStorage)
```

## Sprint 1 — 6/6 user stories ✓

| User story | Implémentation | Fichier clé |
|------------|----------------|-------------|
| Afficher les logements | PropertyCard + grille | app/page.js + HomeClient |
| Ajouter aux favoris | FavoritesContext + localStorage | FavoriteButton + FavoritesContext |
| Naviguer vers logement | Link + slug SEO-friendly | PropertyCard.jsx |
| Détails propriété | **Carousel clavier + Collapse animés** | propriete/[slug]/page.js |
| Contacter l'hôte | ContactOwnerBtn → /messagerie?to= | ContactOwnerBtn.jsx |
| Se connecter | POST /auth/login + JWT | LoginForm + AuthContext |

## Page détail propriété

Conforme **à la fois au backlog Sprint 1** et **à la maquette Figma** :
- **Carousel** en haut (navigation circulaire, clavier ArrowLeft/Right, masque flèches si 1 image)
- **Collapse Description** (ouvert par défaut)
- **Collapse Équipements** (fermé par défaut)
- **Carte hôte sticky** à droite (photo, nom, note ★, boutons d'action)
- Layout 2 colonnes responsive (desktop, tablette, mobile)

## Sprint 2 — 5/6 implémentées

- Ajouter une propriété (formulaire fidèle maquette + upload images)
- 24 équipements en checkboxes
- Inscription + auto-login
- Page favoris avec retrait
- Messagerie API (backend modifié : table messages + service + routes)

## Bonus

- SearchFilter + tags cliquables + tri (6 options)
- Pagination réutilisable (4 pages)
- Profil 3 onglets (info, sécurité, favoris)
- Admin CRUD users + propriétés + filtres
- Navigation conditionnelle par rôle (client/owner/admin)
- ProtectedRoute (garde auth + rôle)
- Page 404 personnalisée + sitemap dynamique

## Tests

```
PASS  __tests__/Carousel.test.jsx       (10 tests)
PASS  __tests__/FavoriteButton.test.jsx (10 tests)
Tests: 20 passed, 20 total
```

## Performance & Accessibilité

- **Lighthouse vert** : SSR/SSG, next/image WebP, lazy loading, Server Components
- **WCAG 2.1 AA** : skip-link, aria-*, focus-visible, contrastes, prefers-reduced-motion
- **SEO** : metadata API, sitemap.js, schema.org (LodgingBusiness + Organization)

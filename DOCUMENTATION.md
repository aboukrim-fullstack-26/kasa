# Documentation Kasa — Architecture & Conformité

**34 commits · 66 fichiers · 16 composants · 10 CSS Modules · 10 pages · 20 fonctions API · 20 tests**

## Architecture

```
app/                                → 10 pages (App Router Next.js 14)
  layout.js                         → Layout racine SSR
  page.js + HomeClient.jsx          → Accueil (SearchFilter + Pagination)
  globals.css                       → Variables, reset, shell (125 lignes)
  sitemap.js / not-found.js         → SEO + 404
  a-propos/
    page.js + about.module.css      → SSG statique
  propriete/[slug]/
    page.js + detail.module.css     → SSG dynamique (Carousel, Collapse, RatingInput)
    ContactOwnerBtn.jsx             → Lien conditionnel messagerie
  favoris/ + messagerie/            → Client Components + chat.module.css
  connexion/ + inscription/         → Auth JWT
  profil/
    ProfileClient + profile.module.css → 3 onglets + upload photo + mdp
  mes-annonces/
    AnnoncesClient + annonces.module.css → CRUD + upload images
  admin/
    AdminClient + admin.module.css  → CRUD users + propriétés + filtres

components/                         → 16 composants réutilisables
  Header.jsx + .module.css          → Navigation conditionnelle rôle
  Footer.jsx + .module.css          → Server Component pur
  MobileMenu.jsx + .module.css      → Menu burger overlay
  PropertyCard.jsx + .module.css    → Carte (4 usages)
  Carousel.jsx + .module.css        → Diaporama clavier + boucle
  Collapse.jsx + .module.css        → Accordéon animé max-height
  FavoriteButton.jsx + .module.css  → Context + localStorage + API
  ImageUpload.jsx + .module.css     → Upload fichier + URL
  SearchFilter.jsx + .module.css    → Recherche + catégories + équipements + tri
  Pagination.jsx + .module.css      → Navigation pages (4 usages)
  RatingInput.jsx + .module.css     → Étoiles cliquables 1-5
  Rating.jsx + .module.css          → Étoiles statiques (Server)
  Button.jsx + Skeleton.jsx         → Server Components
  ProtectedRoute.jsx + Providers.jsx → Auth + FavoritesProvider

lib/                                → Logique métier
  api.js (20 fonctions)             → Double mode mock / API Express.js
  AuthContext.js                    → JWT (login/register/logout)
  FavoritesContext.js               → Context + localStorage
  properties.json                   → 20 propriétés mock

__tests__/                          → 20 tests (10 Carousel + 10 FavoriteButton)
```

## CSS Modulaire (10 CSS Modules)

| Avant | Après |
|-------|-------|
| 1 fichier globals.css (1490 lignes) | globals.css (125 lignes) + 12 CSS Modules composants + 6 CSS Modules pages |

**globals.css** ne contient que les variables (:root), le reset, le shell, l'accessibilité et les formulaires génériques.
Chaque composant a son propre `.module.css` avec des classes scopées automatiquement par Next.js.

## Sprint 1 — 6/6 ✓ · Sprint 2 — 5/6 · Checklist — 10/10 · Bonus — 8

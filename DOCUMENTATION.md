# Documentation Kasa — Architecture & Conformité

**28 commits · 55 fichiers · 15 composants · 10 pages · 17 fonctions API · 20 tests**

## Architecture

```
app/                          → 10 pages (App Router Next.js 14)
  layout.js                   → Layout racine SSR (Providers, Header, Footer)
  page.js + HomeClient.jsx    → Accueil SSR → SearchFilter + Tags + Pagination
  globals.css                 → Design system (~1000 lignes)
  sitemap.js                  → Sitemap XML dynamique
  not-found.js                → 404 personnalisée
  a-propos/page.js            → SSG statique
  propriete/[slug]/
    page.js                   → SSG dynamique (Carousel, Collapse)
    ContactOwnerBtn.jsx       → Lien conditionnel messagerie
  favoris/
    page.js + FavoritesGrid   → Filtrage via FavoritesContext
  messagerie/
    page.js + ChatClient      → Chat API (conversations, envoi)
  connexion/ + inscription/   → Auth JWT (login/register)
  profil/ProfileClient        → 3 onglets (infos/sécurité/favoris) + upload photo
  mes-annonces/AnnoncesClient → CRUD propriétés + upload images
  admin/AdminClient           → Gestion users + propriétés + filtres

components/                   → 15 composants réutilisables
  Header, Footer, MobileMenu  → Navigation conditionnelle par rôle
  PropertyCard                → Carte (accueil, favoris, annonces, profil)
  Carousel                    → Diaporama clavier + boucle circulaire
  Collapse                    → Accordéon animé (max-height)
  FavoriteButton              → Cœur via FavoritesContext + API
  ImageUpload                 → Upload fichier + drag & drop
  SearchFilter                → Recherche texte + tags cliquables + tri
  Pagination                  → Navigation pages (4 usages)
  Rating, Button, Skeleton    → Server Components purs
  ProtectedRoute              → Garde auth + rôle
  Providers                   → AuthProvider + FavoritesProvider

lib/                          → Logique métier
  api.js                      → 17 fonctions (properties, auth, messages, users, favorites, ratings, upload)
  AuthContext.js              → JWT (login/register/logout)
  FavoritesContext.js         → Context + localStorage
  properties.json             → 20 propriétés mock

__tests__/                    → 20 tests (10 Carousel + 10 FavoriteButton)
```

## Sprint 1 — 6/6 ✓

| US | Fichier clé | Critère backlog |
|----|-------------|-----------------|
| Afficher logements | page.js + HomeClient + SearchFilter | Cartes avec image/titre/prix/❤️ |
| Ajouter favoris | FavoriteButton + FavoritesContext | Context + localStorage |
| Naviguer | PropertyCard (Link + slug) | Lien fonctionnel |
| Détails propriété | Carousel + Collapse | Clavier + animation + 1 image |
| Contacter hôte | ContactOwnerBtn | Bouton → messagerie |
| Se connecter | LoginForm + AuthContext | JWT + erreur si invalide |

## Sprint 2 — 5/6

| US | Fichier clé |
|----|-------------|
| Ajouter propriété | AnnoncesClient + ImageUpload |
| Équipements | AnnoncesClient (24 checkboxes) |
| Inscription | SignupForm |
| Page favoris | FavoritesGrid |
| Messagerie | ChatClient + messagesService |

## Checklist technique — 10/10

Next.js + React ✓ · SEO schema.org ✓ · Lighthouse vert ✓ · next/image ✓ · WCAG 2.1 AA ✓ · README ✓ · JSDoc ✓ · Tests 20/20 ✓ · Composants réutilisables ✓ · Responsive ✓

## Bonus

SearchFilter avec tags cliquables · Pagination réutilisable · Upload images (fichier + drag & drop) · Profil (3 onglets + photo + mdp) · Admin (CRUD users + props + filtres) · Navigation par rôle · ProtectedRoute · Page 404 · Page À propos · Double mode mock/API

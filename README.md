# Kasa – Plateforme de location d'appartements entre particuliers

## Description

Kasa est une application web de location entre particuliers. Refonte complète du site ASP.NET vers **Next.js 14** (App Router) + **React 18**, connecté à une API **Express.js 5** (SQLite, JWT).

**27 commits · 66 fichiers · 15 composants · 10 pages · 20 tests**

## Pré-requis

- Node.js ≥ 18.17 (LTS)
- npm ≥ 9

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

```bash
NEXT_PUBLIC_USE_MOCK=true          # true = mock, false = API
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_BASE_URL=https://kasa.vercel.app
```

## Structure du projet

```
app/                  → 10 pages (App Router Next.js)
components/           → 15 composants réutilisables
lib/                  → api.js (17 fonctions), AuthContext, FavoritesContext
__tests__/            → 20 tests (Carousel + FavoriteButton)
public/               → Logos SVG
```

## Composants (15)

| Composant | Type | Utilisation |
|-----------|------|-------------|
| Header | Client | Navigation conditionnelle par rôle |
| Footer | Server | Pied de page statique |
| MobileMenu | Client | Menu burger overlay |
| PropertyCard | Mixte | Grille accueil, favoris, annonces, profil |
| Carousel | Client | Page détail (clavier, boucle, 1 image) |
| Collapse | Client | Description + Équipements (accordéon) |
| FavoriteButton | Client | Cœur via FavoritesContext + API |
| ImageUpload | Client | Upload fichier + drag & drop |
| SearchFilter | Client | Recherche texte + tags + tri |
| Pagination | Client | Navigation par pages (4 usages) |
| Rating | Server | Étoiles 1-5 |
| Button | Server | Variantes primary/submit |
| Skeleton | Server | Loader shimmer |
| ProtectedRoute | Client | Garde auth + rôle |
| Providers | Client | AuthProvider + FavoritesProvider |

## Endpoints API utilisés (17)

| Endpoint | Méthode | Rôle |
|----------|---------|------|
| /api/properties | GET | Liste propriétés |
| /api/properties/:id | GET | Détail propriété |
| /api/properties | POST | Créer (owner/admin) |
| /api/properties/:id | PATCH | Modifier (owner/admin) |
| /api/properties/:id | DELETE | Supprimer (owner/admin) |
| /auth/login | POST | Connexion → JWT |
| /auth/register | POST | Inscription |
| /api/users/:id | GET | Profil utilisateur |
| /api/users/:id | PATCH | Modifier profil |
| /api/users | GET | Liste users (admin) |
| /api/properties/:id/favorite | POST/DELETE | Favoris |
| /api/users/:id/favorites | GET | Liste favoris |
| /api/messages/conversations | GET | Conversations |
| /api/messages/:userId | GET | Messages avec user |
| /api/messages | POST | Envoyer message |
| /api/uploads/image | POST | Upload image |
| /api/properties/:id/ratings | POST | Noter propriété |

## Tests

```
PASS  __tests__/Carousel.test.jsx      (10 tests)
PASS  __tests__/FavoriteButton.test.jsx (10 tests)
Tests: 20 passed, 20 total
```

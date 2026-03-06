# 🚲 VeloCalc SaaS

> Calculateur de leasing vélo électrique — SaaS white-label multi-client

## Concept

**NaturaVélo** opère la plateforme. Depuis l'admin, on crée des pages personnalisées pour chaque entreprise cliente (SNCF, La Poste, Décathlon...) avec leur branding, catalogue et paramètres. Chaque page est intégrable en **iframe**.

## Quick Start

```bash
# 1. Cloner et installer
git clone <repo-url> && cd velocalc-saas
npm install

# 2. Config
cp .env.example .env

# 3. Base de données
cd api && npx prisma generate && npx prisma db push && npx prisma db seed && cd ..

# 4. Lancer
npm run dev
```

## URLs (dev)

| Service | URL |
|---------|-----|
| Simulateur NaturaVélo | http://localhost:3000 |
| Page client SNCF | http://localhost:3000/c/sncf |
| Embed SNCF (iframe) | http://localhost:3000/embed/sncf |
| Admin | http://localhost:3002 |
| API | http://localhost:3001/api |

## Stack

- **Frontend** : React 18, Vite, TypeScript, Tailwind, Framer Motion, Zustand
- **Admin** : React 18, Vite, TypeScript, Tailwind, shadcn/ui
- **API** : NestJS, Prisma, PostgreSQL
- **Déploiement** : Vercel (frontends) + Render (API) + Prisma Postgres (DB)

## Déploiement

| Service | Plateforme |
|---------|-----------|
| Frontend public | Vercel (`apps/web`) |
| Frontend admin | Vercel (`apps/admin`) |
| API | Render.com (`api/`) |
| Base de données | Prisma Postgres (cloud) |

## Docs

- [Architecture](docs/ARCHITECTURE.md)
- [White-Label](docs/WHITE-LABEL.md)
- [Formules](docs/FORMULAS.md)
- [Embed](docs/EMBED-GUIDE.md)
- [Déploiement](docs/DEPLOYMENT.md)

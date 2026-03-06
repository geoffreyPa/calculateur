# CLAUDE.md — Instructions Projet VeloCalc

## Projet
VeloCalc est un SaaS white-label de calculateur de leasing vélo électrique.
NaturaVélo est l'opérateur. On crée des pages personnalisées par entreprise cliente (SNCF, La Poste...) intégrables en iframe.

## Stack
- **API**: NestJS + Prisma + PostgreSQL (Prisma Postgres cloud)
- **Frontend Public**: React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion + Zustand
- **Frontend Admin**: React 18 + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Monorepo**: npm workspaces
- **Cache**: Simple Map en mémoire avec TTL (pas de Redis)
- **Déploiement**: Vercel (frontends) + Render (API)

## Structure
```
velocalc-saas/
├── api/                         # NestJS backend
├── apps/web/                    # Frontend public (simulateur)
├── apps/admin/                  # Frontend admin (back-office)
├── packages/types/              # Types TypeScript partagés
├── packages/calculator-engine/  # Moteur de calcul
└── docs/                        # Documentation
```

## Base de données
- ORM: Prisma
- DB: Prisma Postgres (connection string dans .env)
- MCP: `npx -y mcp-remote https://mcp.prisma.io/mcp`
- Schéma: `api/prisma/schema.prisma`

## Commandes
```bash
npm run dev              # Tout lancer (API + web + admin)
npm run dev:api          # API seule :3001
npm run dev:web          # Frontend public :3000
npm run dev:admin        # Admin :3002

cd api && npx prisma generate    # Générer client Prisma
cd api && npx prisma db push     # Push schema
cd api && npx prisma db seed     # Seed data
cd api && npx prisma studio      # GUI DB
```

## Conventions
- TypeScript strict partout
- Prisma pour tout accès DB
- class-validator sur les DTOs NestJS, Zod côté frontend
- Functional components React + hooks
- Tailwind CSS (pas de CSS modules)
- Fichiers: kebab-case, Composants: PascalCase

## Architecture Clé
- **Multi-tenant via slug**: `/c/sncf`, `/c/la-poste`
- **Theming dynamique**: CSS variables injectées selon config client
- **Mode embed**: `/embed/:slug` = iframe sans header/footer
- **Cache mémoire**: configs cachées 5 min, invalidées au PUT admin
- **Moteur de calcul**: package partagé dans packages/calculator-engine

## Ports (dev)
- API: 3001
- Web: 3000
- Admin: 3002

## Déploiement
- Frontends → Vercel (2 projets séparés)
- API → Render.com
- DB → Prisma Postgres (déjà cloud)

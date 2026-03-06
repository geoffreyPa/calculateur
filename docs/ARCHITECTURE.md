# Architecture — VeloCalc SaaS

## Vue d'Ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                        INTERNET                              │
├──────────┬──────────────┬───────────────┬───────────────────┤
│  iframe  │  Intranet    │  Navigateur   │  Admin NaturaVélo │
│  SNCF    │  La Poste    │  direct       │                   │
├──────────┴──────────────┴───────┬───────┴───────────────────┤
│                                 │                           │
│   Frontend Public (Vercel)      │   Frontend Admin (Vercel) │
│   React + Vite                  │   React + Vite + shadcn   │
│   /  /c/:slug  /embed/:slug    │   /dashboard /clients...  │
│                                 │                           │
├─────────────────────────────────┴───────────────────────────┤
│                                                              │
│              API NestJS (Render.com)                         │
│                                                              │
│  ┌────────┬─────────┬────────┬──────────┬────────┐          │
│  │  Auth  │ Clients │ Bikes  │Calculator│  CRM   │          │
│  └────────┴─────────┴────────┴──────────┴────────┘          │
│  ┌────────┬─────────┬────────┬──────────┬────────┐          │
│  │Services│ Config  │  PDF   │  Email   │Analytics│         │
│  └────────┴─────────┴────────┴──────────┴────────┘          │
│                                                              │
│  Cache mémoire (Map + TTL)                                  │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│              PostgreSQL (Prisma Postgres cloud)              │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Flux Principal

```
1. Utilisateur accède à /c/sncf
2. Frontend extrait slug "sncf"
3. GET /api/clients/sncf/public-config
   → API vérifie cache mémoire
   → Si hit → retourne
   → Si miss → query Prisma → cache 5 min → retourne
4. Frontend applique le thème (CSS variables)
5. GET /api/clients/sncf/catalog → Vélos filtrés
6. GET /api/clients/sncf/services → Services
7. Utilisateur interagit → calculs côté client (calculator-engine)
8. POST /api/analytics/event → Track
9. POST /api/pdf/quote → PDF
10. POST /api/leads → Lead
```

## Multi-Tenant

Un seul schéma DB. Filtrage par `clientId`. Chaque client a un `slug` unique.
Le client `isDefault: true` est NaturaVélo, affiché sur `/`.

## Packages Partagés

- **packages/types** : Interfaces TypeScript front + back
- **packages/calculator-engine** : Moteur de calcul pur, sans framework. Côté client pour la réactivité, côté serveur pour la validation.

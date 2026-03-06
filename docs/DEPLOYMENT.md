# Déploiement — VeloCalc SaaS

## Architecture de Déploiement

```
Vercel ──── velocalc-web   (apps/web)    → calc.naturavelo.fr
       └── velocalc-admin  (apps/admin)  → admin.naturavelo.fr

Render ──── velocalc-api   (api/)        → api.naturavelo.fr

Prisma Postgres (cloud) ─── Base de données
```

---

## 1. API — Render.com

### Depuis le dashboard Render :

1. New → Web Service → connecter le repo Git
2. Configuration :
   - **Name** : `velocalc-api`
   - **Region** : Frankfurt (EU)
   - **Runtime** : Node
   - **Build Command** : `cd api && npm install && npx prisma generate && npm run build`
   - **Start Command** : `cd api && node dist/main.js`
   - **Plan** : Starter ($7/mois) ou Free (avec cold start)
3. Variables d'environnement :
   - `DATABASE_URL` → copier depuis .env
   - `JWT_SECRET` → générer une chaîne aléatoire 64 chars
   - `JWT_REFRESH_SECRET` → idem
   - `NODE_ENV` → `production`
   - `CORS_ORIGINS` → `https://calc.naturavelo.fr,https://admin.naturavelo.fr`
   - `WEB_URL` → `https://calc.naturavelo.fr`
   - `ADMIN_URL` → `https://admin.naturavelo.fr`
   - Variables SMTP si emails activés

### Ou via render.yaml :

Le fichier `render.yaml` à la racine configure tout automatiquement.
Render le détecte et propose "Blueprint" au premier deploy.

---

## 2. Frontend Public — Vercel

1. Import project → sélectionner le repo
2. Configuration :
   - **Root Directory** : `apps/web`
   - **Framework Preset** : Vite
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
3. Variables d'environnement :
   - `VITE_API_URL` → `https://api.naturavelo.fr`
4. Domaine custom : `calc.naturavelo.fr`

### vercel.json (apps/web/) :

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Ceci assure que les routes SPA (`/c/sncf`, `/embed/la-poste`) fonctionnent.

---

## 3. Frontend Admin — Vercel

Même procédure, projet séparé :

1. **Root Directory** : `apps/admin`
2. Variables : `VITE_API_URL` → `https://api.naturavelo.fr`
3. Domaine : `admin.naturavelo.fr`

### vercel.json (apps/admin/) :

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## 4. Base de Données

Déjà provisionnée sur Prisma Postgres. Rien à déployer.

Pour appliquer les migrations en production :
```bash
cd api && DATABASE_URL="..." npx prisma db push
cd api && DATABASE_URL="..." npx prisma db seed
```

---

## CORS

L'API doit autoriser les domaines des frontends. Dans `.env` production :

```
CORS_ORIGINS=https://calc.naturavelo.fr,https://admin.naturavelo.fr
```

Les domaines des clients embed sont gérés dynamiquement via `allowedDomains` dans la config client.

---

## Checklist Premier Déploiement

- [ ] Déployer l'API sur Render avec toutes les variables
- [ ] Vérifier `GET https://api.naturavelo.fr/api/health`
- [ ] Pousser le schéma : `npx prisma db push`
- [ ] Seeder les données : `npx prisma db seed`
- [ ] Déployer web sur Vercel, tester `/` et `/c/sncf`
- [ ] Déployer admin sur Vercel, tester login
- [ ] Configurer les domaines custom DNS
- [ ] Tester l'embed iframe depuis un domaine autorisé

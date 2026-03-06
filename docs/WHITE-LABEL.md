# White-Label Multi-Client — Guide

## Concept

VeloCalc fonctionne en mode **white-label** : NaturaVélo est l'opérateur unique qui gère le back-office,
et chaque entreprise cliente (SNCF, La Poste, Décathlon...) dispose d'une page personnalisée avec son branding.

## Flux de Création d'un Client

```
1. Admin NaturaVélo → Page "Clients" → "Nouveau Client"
2. Renseigne : nom, slug, logo, couleurs, textes
3. Sélectionne les vélos du catalogue à proposer
4. Configure les services et paramètres de calcul
5. Définit les domaines autorisés pour l'embed
6. Sauvegarde → Page client disponible immédiatement
```

## URLs

| URL | Description |
|-----|-------------|
| `/` | Page NaturaVélo (client par défaut) |
| `/c/:slug` | Page complète du client (standalone) |
| `/embed/:slug` | Page embed (optimisée pour iframe) |

## Theming Dynamique

Quand un utilisateur accède à `/c/sncf`, le frontend :
1. Extrait le slug `sncf` de l'URL
2. Appelle `GET /api/clients/sncf/public-config`
3. Reçoit la config complète (couleurs, logo, textes, catalogue, paramètres)
4. Injecte les CSS variables sur `:root`
5. Affiche la page avec le branding SNCF

```css
:root {
  --color-primary: #0C1E8A;    /* Bleu SNCF */
  --color-secondary: #E2001A;  /* Rouge SNCF */
  --color-accent: #00A3E0;
  --color-bg: #F9FAFB;
  --font-family: 'Inter';
  --border-radius: 12px;
}
```

## Embed iframe

### Code fourni au client

```html
<iframe
  src="https://calc.naturavelo.fr/embed/sncf"
  width="100%"
  height="900"
  frameborder="0"
  style="border: none; border-radius: 12px;"
></iframe>
```

### Sécurité

- Header `X-Frame-Options` configuré par client
- Liste blanche de domaines (`allowedDomains`)
- CORS dynamique basé sur les domaines autorisés
- Rate limiting par IP

### Auto-resize

Le simulateur embed communique sa hauteur au parent :
```javascript
// Dans le simulateur embed
const observer = new ResizeObserver(entries => {
  const height = entries[0].contentRect.height;
  window.parent.postMessage({ type: 'velocalc-resize', height }, '*');
});
```

## Cache Redis

Les configs clients sont cachées dans Redis avec un TTL de 5 minutes :
- `client:config:{slug}` — Configuration publique
- `client:catalog:{slug}` — Catalogue vélos
- `client:services:{slug}` — Services

Invalidation automatique à chaque modification admin.

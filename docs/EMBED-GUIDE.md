# Guide d'Intégration — Embed iframe

## Intégration Rapide

Copiez le code suivant et collez-le dans votre site web ou intranet :

```html
<iframe
  src="https://calc.naturavelo.fr/embed/VOTRE-SLUG"
  width="100%"
  height="900"
  frameborder="0"
  allow="clipboard-write"
  style="border: none; border-radius: 12px; max-width: 1200px; margin: 0 auto; display: block;"
></iframe>
```

Remplacez `VOTRE-SLUG` par le slug fourni par NaturaVélo (ex: `sncf`, `la-poste`).

## Auto-redimensionnement

Pour que l'iframe s'adapte automatiquement à la hauteur du contenu :

```html
<iframe
  id="velocalc-frame"
  src="https://calc.naturavelo.fr/embed/VOTRE-SLUG"
  width="100%"
  frameborder="0"
  style="border: none; border-radius: 12px;"
></iframe>

<script>
  window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'velocalc-resize') {
      document.getElementById('velocalc-frame').style.height = event.data.height + 'px';
    }
  });
</script>
```

## Sécurité

- Seuls les domaines autorisés par NaturaVélo peuvent intégrer l'iframe
- Contactez votre référent NaturaVélo pour ajouter un domaine
- HTTPS requis pour l'intégration

## Responsive

L'iframe est entièrement responsive. Sur mobile, le simulateur s'adapte automatiquement.
Pour un rendu optimal, utilisez `width="100%"` et ne fixez pas de largeur maximale inférieure à 360px.

## Personnalisation

Toute personnalisation (couleurs, logo, catalogue, textes) se fait via le back-office NaturaVélo.
Aucune modification côté client n'est nécessaire.

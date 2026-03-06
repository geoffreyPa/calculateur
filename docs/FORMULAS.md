# Formules de Calcul — VeloCalc

## 1. Calcul Leasing de Base

```
Services Total     = Σ(prix de chaque service sélectionné)
Assurance Total    = Assurance mensuelle × Durée (mois)
Total TTC          = Prix vélo TTC + Services Total + Assurance Total
Total HT           = Total TTC / (1 + TVA / 100)
Loyer mensuel TTC  = Total TTC / Durée
Loyer mensuel HT   = Total HT / Durée
```

### Exemple (Duma 4 à 2 099€, 36 mois)

| Ligne | Montant |
|-------|---------|
| Prix vélo TTC | 2 099 € |
| Services (livraison + révisions + casque + antivol) | 470 € |
| Assurance (13€ × 36 mois) | 468 € |
| **Total TTC** | **3 037 €** |
| Total HT (÷ 1.20) | 2 530,83 € |
| Loyer mensuel TTC (÷ 36) | 84,36 € |
| Loyer mensuel HT | 70,30 € |

---

## 2. Méthode 1 — Conversion de Salaire

Le loyer est prélevé **avant impôt** sur le salaire brut du collaborateur.

```
Coût brut employé  = Loyer HT - Contribution employeur
Économie impôt     = Coût brut × Taux marginal imposition
Économie charges   = Coût brut × Taux charges sociales
Coût net employé   = Coût brut - Économie impôt
```

L'employeur peut optionnellement contribuer (0€ à max).

---

## 3. Méthode 2 — Ticket Restaurant

L'employeur redirige une partie de sa contribution ticket restaurant vers le leasing.

```
Coût employé       = Loyer HT - Montant employeur
Coût net employeur  = Montant employeur × (1 - Part employeur %)
```

La part employeur est exonérée de charges dans certaines limites.

---

## 4. Méthode 3 — Forfait Mobilité Durable (FMD)

L'employeur verse un FMD mensuel plafonné (max 50€/mois, 600€/an).

```
FMD effectif        = min(FMD demandé, Plafond mensuel)
Coût employeur      = FMD effectif (exonéré de charges)
Coût employé        = Loyer HT - FMD effectif
```

Le FMD est **exonéré de charges sociales et d'impôt** pour le collaborateur.

---

## 5. Comparaison Achat vs Leasing

```
-- Leasing --
Coût collaborateur sur durée  = Coût mensuel net × Durée
Coût rachat                   = Prix vélo × Valeur résiduelle %
Total leasing                 = Coût collaborateur + Coût rachat

-- Achat classique --
Coût vélo + accessoires TTC   = Prix vélo TTC + Services
Entretien sur durée           = Entretien annuel × (Durée / 12)
Assurance sur durée           = Assurance annuelle × (Durée / 12)
Total achat classique         = Coût vélo + Entretien + Assurance

-- Économie --
Économie (€)                  = Total classique - Total leasing
Économie (%)                  = Économie / Total classique × 100

-- Valeur revente estimée après leasing --
Revente min                   = Prix vélo × Revente min %
Revente max                   = Prix vélo × Revente max %
```

---

## Paramètres Configurables (par client)

| Paramètre | Défaut | Description |
|-----------|--------|-------------|
| `leaseDurationMonths` | 36 | Durée du leasing |
| `tvaRate` | 20% | Taux de TVA |
| `socialChargesRate` | 45% | Charges sociales |
| `incomeTaxRate` | 30% | Tranche marginale d'imposition |
| `insuranceMonthlyRate` | 13€ | Assurance mensuelle |
| `fmdMaxMonthly` | 50€ | Plafond FMD mensuel |
| `ticketRestoEmployerShare` | 60% | Part employeur ticket resto |
| `residualValuePercent` | 10% | Valeur résiduelle après leasing |
| `resaleMinPercent` | 35% | Estimation revente basse |
| `resaleMaxPercent` | 49% | Estimation revente haute |
| `classicMaintenanceYearly` | 150€ | Entretien annuel (achat classique) |
| `classicInsuranceYearly` | 120€ | Assurance annuelle (achat classique) |

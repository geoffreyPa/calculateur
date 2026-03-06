# 🚲 VeloCalc SaaS — Prompt Complet Claude Code

> **Copie ce prompt entièrement dans Claude Code pour générer le projet.**

---

## 🎯 Contexte du Projet

Tu dois créer **VeloCalc**, une application SaaS **white-label multi-tenant** de **calculateur de coût de leasing vélo électrique** pour entreprises.

**Le concept :**
- **NaturaVélo** est l'opérateur principal (nous). On possède le back-office admin.
- Depuis l'admin, on crée des **pages client personnalisées** (ex: SNCF, La Poste, Décathlon...).
- Chaque page client a son propre **slug URL** (`/c/sncf`, `/c/la-poste`), ses **couleurs**, son **logo**, son **catalogue vélos filtré**, et ses **paramètres de calcul spécifiques**.
- Ces pages sont **intégrables en iframe** dans l'intranet ou le site du client.
- Tout est **100% configurable** depuis le panneau admin sans toucher au code.

**Référence visuelle :** https://simul.monveloo.fr/

---

## 🏗️ Stack Technique

| Couche | Technologie |
|--------|------------|
| **Frontend Public** | React 18 (Vite) + TypeScript + Tailwind CSS 3 + Framer Motion |
| **Frontend Admin** | React 18 (Vite) + TypeScript + Tailwind CSS 3 + shadcn/ui |
| **API Backend** | NestJS 10 + TypeScript |
| **ORM** | **Prisma** (avec Prisma Postgres) |
| **Base de données** | PostgreSQL (Prisma Postgres cloud) |
| **Cache** | Cache mémoire simple (Map avec TTL) — pas de Redis |
| **Auth** | JWT (access + refresh tokens) + bcrypt |
| **Export PDF** | PDFKit (devis personnalisé avec branding client) |
| **Email** | Nodemailer + templates Handlebars |
| **Analytics** | Module custom interne + events tracking |
| **CRM** | Module leads intégré + webhooks + intégrations HubSpot/Salesforce |
| **Monorepo** | npm workspaces |

### 🚀 Hébergement

| Service | Plateforme |
|---------|-----------|
| **Frontend Public** | **Vercel** (build Vite → static) |
| **Frontend Admin** | **Vercel** (build Vite → static, séparé) |
| **API NestJS** | **Render.com** (free tier ou starter, auto-deploy depuis Git) |
| **Base de données** | **Prisma Postgres** (déjà provisionné, cloud) |

> **Pas de Docker, pas de Redis.** Le projet est simple, on garde ça léger.

---

## 🔗 Connexion Base de Données

```
DATABASE_URL="postgres://1565f7d14347c79f0f25aea6ea78d13d2ede64c9c8129c12c0dca5b01edbcb43:sk_F5H9-z6xay7-TgUgLQnWS@db.prisma.io:5432/postgres?sslmode=require"
```

**Prisma MCP Server :**
```bash
npx -y mcp-remote https://mcp.prisma.io/mcp
```

---

## 🏛️ Concept White-Label Multi-Client

### Principe

```
NaturaVélo (opérateur)
├── Admin Back-office
│   ├── Crée "Client SNCF"
│   │   ├── slug: "sncf"
│   │   ├── logo: sncf-logo.png
│   │   ├── couleurs: { primary: "#0C1E8A", secondary: "#E2001A" }
│   │   ├── catalogue: [vélos sélectionnés pour SNCF]
│   │   ├── config calcul: { durée: 36, TVA: 20%, assurance: 13€... }
│   │   ├── domaines autorisés: ["intranet.sncf.fr"]
│   │   └── iframe embed code généré automatiquement
│   │
│   ├── Crée "Client La Poste"
│   │   ├── slug: "la-poste"
│   │   └── ...
│   │
│   └── Page NaturaVélo par défaut (slug: "naturavelo", isDefault: true)
```

### URLs

```
https://calc.naturavelo.fr/                  → Page NaturaVélo (défaut)
https://calc.naturavelo.fr/c/sncf            → Page branded SNCF
https://calc.naturavelo.fr/embed/sncf        → Version iframe SNCF (sans header/footer)
```

### Intégration iframe

```html
<iframe
  src="https://calc.naturavelo.fr/embed/sncf"
  width="100%" height="900" frameborder="0"
  style="border: none; border-radius: 12px;"
></iframe>
```

---

## 📁 Architecture des Fichiers

```
velocalc-saas/
│
├── apps/
│   ├── web/                          # 🌐 Frontend public (simulateur)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── ui/               # Button, Input, Card, Slider, Modal, Badge
│   │   │   │   ├── catalog/          # CatalogGrid, BikeCard, BikeModal
│   │   │   │   ├── calculator/       # PriceInput, ServicesSelector, LeasingDetails
│   │   │   │   ├── financing/        # FinancingMethodCard, SalaryConversion, TicketResto, FMD
│   │   │   │   ├── comparison/       # ComparisonTable, SavingsDisplay
│   │   │   │   ├── advantages/       # AdvantagesList, AdvantageCard
│   │   │   │   ├── embed/            # EmbedWrapper (détecte mode iframe)
│   │   │   │   ├── pdf/              # QuotePreview, DownloadButton
│   │   │   │   └── layout/           # Header, Footer, Container, PoweredBy
│   │   │   ├── hooks/
│   │   │   │   ├── useCalculator.ts
│   │   │   │   ├── useClientConfig.ts    # Charge config via slug
│   │   │   │   ├── useCatalog.ts
│   │   │   │   ├── useTheme.ts           # Injecte CSS variables du client
│   │   │   │   ├── useEmbed.ts           # Détecte iframe
│   │   │   │   └── useAnalytics.ts
│   │   │   ├── lib/
│   │   │   │   ├── calculator-engine.ts
│   │   │   │   ├── api-client.ts
│   │   │   │   ├── theme-provider.ts
│   │   │   │   └── formatters.ts
│   │   │   ├── pages/
│   │   │   │   ├── HomePage.tsx           # Page NaturaVélo par défaut
│   │   │   │   ├── ClientPage.tsx         # /c/:slug
│   │   │   │   └── EmbedPage.tsx          # /embed/:slug
│   │   │   ├── stores/
│   │   │   │   ├── calculatorStore.ts     # Zustand
│   │   │   │   └── clientStore.ts
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   └── package.json
│   │
│   └── admin/                        # 🔧 Back-office NaturaVélo
│       ├── src/
│       │   ├── components/
│       │   │   ├── ui/               # shadcn/ui
│       │   │   ├── clients/          # ClientForm, ClientList, BrandingEditor, EmbedCodeGenerator
│       │   │   ├── bikes/            # BikeForm, BikeList, BikeImportCSV
│       │   │   ├── services/         # ServiceForm, ServiceList
│       │   │   ├── config/           # CalculatorConfigForm
│       │   │   ├── analytics/        # DashboardCharts, UsageByClient
│       │   │   ├── crm/              # LeadsList, LeadDetail, ExportLeads
│       │   │   └── layout/           # AdminSidebar, AdminHeader
│       │   ├── pages/
│       │   │   ├── DashboardPage.tsx
│       │   │   ├── ClientsPage.tsx
│       │   │   ├── ClientEditPage.tsx    # 6 onglets + preview live
│       │   │   ├── BikesPage.tsx
│       │   │   ├── ServicesPage.tsx
│       │   │   ├── ConfigPage.tsx
│       │   │   ├── AnalyticsPage.tsx
│       │   │   ├── CRMPage.tsx
│       │   │   ├── UsersPage.tsx
│       │   │   └── SettingsPage.tsx
│       │   ├── hooks/
│       │   ├── lib/
│       │   └── stores/
│       ├── vite.config.ts
│       └── package.json
│
├── api/                              # ⚙️ Backend NestJS
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/                 # JWT, guards, decorators
│   │   │   ├── clients/              # CRUD entreprises clientes
│   │   │   ├── bikes/                # CRUD vélos + catalogue
│   │   │   ├── services/             # Services optionnels
│   │   │   ├── calculator/           # Moteur de calcul
│   │   │   ├── config/               # Configuration par client
│   │   │   ├── pdf/                  # Export PDF devis
│   │   │   ├── crm/                  # Leads + intégrations
│   │   │   ├── email/                # Emails
│   │   │   ├── analytics/            # Tracking
│   │   │   ├── media/                # Upload images
│   │   │   └── users/                # Utilisateurs admin
│   │   ├── common/
│   │   │   ├── guards/
│   │   │   ├── decorators/
│   │   │   ├── filters/
│   │   │   ├── interceptors/
│   │   │   └── cache/
│   │   │       └── memory-cache.service.ts  # Cache mémoire simple (Map + TTL)
│   │   ├── prisma/
│   │   │   ├── prisma.service.ts
│   │   │   └── prisma.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── nest-cli.json
│   └── package.json
│
├── packages/
│   ├── types/                        # Types TypeScript partagés
│   │   └── src/
│   │       ├── client.types.ts
│   │       ├── bike.types.ts
│   │       ├── calculator.types.ts
│   │       ├── config.types.ts
│   │       ├── crm.types.ts
│   │       └── index.ts
│   │
│   └── calculator-engine/            # Moteur de calcul pur
│       ├── src/
│       │   ├── leasing.ts
│       │   ├── financing-methods.ts
│       │   ├── comparison.ts
│       │   ├── tax-utils.ts
│       │   └── index.ts
│       └── __tests__/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── FORMULAS.md
│   ├── WHITE-LABEL.md
│   ├── EMBED-GUIDE.md
│   └── DEPLOYMENT.md
│
├── .env.example
├── .gitignore
├── .mcp.json
├── CLAUDE.md
├── package.json
├── tsconfig.base.json
└── README.md
```

---

## 🗄️ Schéma Prisma Complet

Crée `api/prisma/schema.prisma` avec exactement ce contenu :

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// ENTREPRISES CLIENTES (white-label)
// ============================================

model Client {
  id                String    @id @default(uuid())
  name              String
  slug              String    @unique
  isDefault         Boolean   @default(false)
  isActive          Boolean   @default(true)
  expiresAt         DateTime?

  // Branding
  logoUrl           String?
  faviconUrl        String?
  primaryColor      String    @default("#2563EB")
  secondaryColor    String    @default("#10B981")
  accentColor       String    @default("#F59E0B")
  backgroundColor   String    @default("#F9FAFB")
  fontFamily        String    @default("Inter")
  borderRadius      String    @default("12px")
  customCSS         String?   @db.Text

  // Textes
  headerTitle       String    @default("Calculateur de Leasing Vélo Électrique")
  headerSubtitle    String    @default("Estimez le coût pour votre entreprise")
  catalogTitle      String    @default("Aperçu de notre catalogue")
  welcomeMessage    String?   @db.Text
  footerText        String?

  // Affichage
  showCatalog       Boolean   @default(true)
  showAdvantages    Boolean   @default(true)
  showComparison    Boolean   @default(true)
  showPoweredBy     Boolean   @default(true)
  showPdfExport     Boolean   @default(true)
  showContactForm   Boolean   @default(false)

  // Embed
  allowedDomains    String[]  @default([])
  allowEmbed        Boolean   @default(true)
  contactEmail      String?
  webhookUrl        String?

  // Relations
  calculatorConfig  CalculatorConfig?
  clientBikes       ClientBike[]
  clientServices    ClientService[]
  clientAdvantages  ClientAdvantage[]
  leads             Lead[]
  analyticsEvents   AnalyticsEvent[]
  sessions          AnalyticsSession[]

  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt

  @@map("clients")
}

// ============================================
// CONFIGURATION CALCULATEUR (1 par client)
// ============================================

model CalculatorConfig {
  id                      String   @id @default(uuid())
  clientId                String   @unique
  client                  Client   @relation(fields: [clientId], references: [id], onDelete: Cascade)

  leaseDurationMonths     Int      @default(36)
  availableDurations      Int[]    @default([24, 36, 48])

  tvaRate                 Float    @default(20.0)
  socialChargesRate       Float    @default(45.0)
  incomeTaxRate           Float    @default(30.0)

  insuranceMonthlyRate    Float    @default(13.0)
  insuranceIsFixed        Boolean  @default(true)
  insurancePercentage     Float    @default(0.5)
  insuranceMandatory      Boolean  @default(true)

  minBikePrice            Float    @default(1500.0)
  maxBikePrice            Float    @default(10000.0)
  priceStep               Float    @default(100.0)

  enableSalaryConversion  Boolean  @default(true)
  enableTicketResto       Boolean  @default(true)
  enableFMD               Boolean  @default(true)

  fmdMaxMonthly           Float    @default(50.0)
  fmdAnnualMax            Float    @default(600.0)
  ticketRestoEmployerShare Float   @default(60.0)

  defaultEmployerContribution Float @default(0.0)
  maxEmployerContribution     Float @default(100.0)

  residualValuePercent    Float    @default(10.0)
  resaleMinPercent        Float    @default(35.0)
  resaleMaxPercent        Float    @default(49.0)

  classicMaintenanceYearly Float   @default(150.0)
  classicInsuranceYearly   Float   @default(120.0)

  createdAt               DateTime @default(now())
  updatedAt               DateTime @updatedAt

  @@map("calculator_configs")
}

// ============================================
// CATALOGUE VÉLOS
// ============================================

model BikeBrand {
  id          String   @id @default(uuid())
  name        String   @unique
  logoUrl     String?
  isFrench    Boolean  @default(true)
  website     String?
  sortOrder   Int      @default(0)
  isActive    Boolean  @default(true)
  bikes       Bike[]
  createdAt   DateTime @default(now())

  @@map("bike_brands")
}

model BikeCategory {
  id          String   @id @default(uuid())
  name        String   @unique
  slug        String   @unique
  icon        String?
  description String?
  sortOrder   Int      @default(0)
  isActive    Boolean  @default(true)
  bikes       Bike[]
  createdAt   DateTime @default(now())

  @@map("bike_categories")
}

model Bike {
  id               String       @id @default(uuid())
  name             String
  slug             String       @unique
  brandId          String
  brand            BikeBrand    @relation(fields: [brandId], references: [id])
  categoryId       String
  category         BikeCategory @relation(fields: [categoryId], references: [id])
  priceTTC         Float
  priceHT          Float?
  description      String?      @db.Text
  shortDescription String?
  motorBrand       String?
  motorPower       Int?
  batteryCapacity  Int?
  range            Int?
  weight           Float?
  frameSize        String[]     @default([])
  imageUrl         String?
  imageUrls        String[]     @default([])
  isActive         Boolean      @default(true)
  isFeatured       Boolean      @default(false)
  isNew            Boolean      @default(false)
  sortOrder        Int          @default(0)
  clientBikes      ClientBike[]
  createdAt        DateTime     @default(now())
  updatedAt        DateTime     @updatedAt

  @@map("bikes")
}

model ClientBike {
  id          String   @id @default(uuid())
  clientId    String
  client      Client   @relation(fields: [clientId], references: [id], onDelete: Cascade)
  bikeId      String
  bike        Bike     @relation(fields: [bikeId], references: [id], onDelete: Cascade)
  customPrice Float?
  isFeatured  Boolean  @default(false)
  sortOrder   Int      @default(0)

  @@unique([clientId, bikeId])
  @@map("client_bikes")
}

// ============================================
// SERVICES
// ============================================

model ServiceOption {
  id              String          @id @default(uuid())
  name            String
  slug            String          @unique
  description     String?
  priceTTC        Float
  priceType       String          @default("fixed")
  percentageBase  Float?
  icon            String?
  isMandatory     Boolean         @default(false)
  isActive        Boolean         @default(true)
  sortOrder       Int             @default(0)
  clientServices  ClientService[]
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  @@map("service_options")
}

model ClientService {
  id              String        @id @default(uuid())
  clientId        String
  client          Client        @relation(fields: [clientId], references: [id], onDelete: Cascade)
  serviceId       String
  service         ServiceOption @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  isEnabled       Boolean       @default(true)
  isPreSelected   Boolean       @default(false)
  customPrice     Float?

  @@unique([clientId, serviceId])
  @@map("client_services")
}

// ============================================
// AVANTAGES
// ============================================

model ClientAdvantage {
  id          String   @id @default(uuid())
  clientId    String
  client      Client   @relation(fields: [clientId], references: [id], onDelete: Cascade)
  title       String
  description String?
  icon        String?
  sortOrder   Int      @default(0)

  @@map("client_advantages")
}

// ============================================
// CRM — LEADS
// ============================================

model Lead {
  id                String           @id @default(uuid())
  clientId          String
  client            Client           @relation(fields: [clientId], references: [id])
  email             String
  firstName         String?
  lastName          String?
  phone             String?
  company           String?
  jobTitle          String?
  selectedBikeName  String?
  selectedBikePrice Float?
  financingMethod   String?
  monthlyEstimate   Float?
  totalSavings      Float?
  simulationData    Json?
  status            String           @default("new")
  source            String           @default("simulator")
  notes             String?          @db.Text
  externalCrmId     String?
  crmSyncedAt       DateTime?
  interactions      LeadInteraction[]
  createdAt         DateTime         @default(now())
  updatedAt         DateTime         @updatedAt

  @@index([clientId, status])
  @@index([email])
  @@map("leads")
}

model LeadInteraction {
  id          String   @id @default(uuid())
  leadId      String
  lead        Lead     @relation(fields: [leadId], references: [id], onDelete: Cascade)
  type        String
  description String?  @db.Text
  metadata    Json?
  createdAt   DateTime @default(now())

  @@map("lead_interactions")
}

// ============================================
// ANALYTICS
// ============================================

model AnalyticsSession {
  id              String           @id @default(uuid())
  clientId        String
  client          Client           @relation(fields: [clientId], references: [id])
  sessionToken    String           @unique
  userAgent       String?
  ipHash          String?
  referrer        String?
  isEmbed         Boolean          @default(false)
  events          AnalyticsEvent[]
  startedAt       DateTime         @default(now())
  lastActivityAt  DateTime         @default(now())

  @@index([clientId, startedAt])
  @@map("analytics_sessions")
}

model AnalyticsEvent {
  id              String            @id @default(uuid())
  clientId        String
  client          Client            @relation(fields: [clientId], references: [id])
  sessionId       String?
  session         AnalyticsSession? @relation(fields: [sessionId], references: [id])
  eventType       String
  eventData       Json?
  page            String?
  createdAt       DateTime          @default(now())

  @@index([clientId, eventType, createdAt])
  @@index([createdAt])
  @@map("analytics_events")
}

// ============================================
// UTILISATEURS ADMIN
// ============================================

model User {
  id            String         @id @default(uuid())
  email         String         @unique
  passwordHash  String
  firstName     String?
  lastName      String?
  role          String         @default("admin")
  isActive      Boolean        @default(true)
  avatarUrl     String?
  lastLoginAt   DateTime?
  refreshTokens RefreshToken[]
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  @@map("users")
}

model RefreshToken {
  id          String   @id @default(uuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  token       String   @unique
  expiresAt   DateTime
  createdAt   DateTime @default(now())

  @@map("refresh_tokens")
}
```

---

## 💾 Cache Mémoire Simple (pas de Redis)

Crée `api/src/common/cache/memory-cache.service.ts` :

```typescript
import { Injectable } from '@nestjs/common';

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

@Injectable()
export class MemoryCacheService {
  private cache = new Map<string, CacheEntry<any>>();
  private readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs?: number): void {
    this.cache.set(key, {
      value,
      expiresAt: Date.now() + (ttlMs || this.DEFAULT_TTL),
    });
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  deleteByPrefix(prefix: string): void {
    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) this.cache.delete(key);
    }
  }

  clear(): void {
    this.cache.clear();
  }
}
```

**Usage dans les services :**
```typescript
// Cache les configs clients avec clé "client:config:{slug}"
// Invalidation : à chaque PUT admin sur un client → deleteByPrefix(`client:${slug}`)
```

---

## 🧮 Formules de Calcul

### Calcul Leasing de Base

```typescript
function calculateLeasing(input: {
  bikePriceTTC: number;
  services: { priceTTC: number }[];
  insuranceMonthly: number;
  leaseDuration: number;
  tvaRate: number;
}) {
  const servicesTotal = input.services.reduce((sum, s) => sum + s.priceTTC, 0);
  const insuranceTotal = input.insuranceMonthly * input.leaseDuration;
  const totalTTC = input.bikePriceTTC + servicesTotal + insuranceTotal;
  const totalHT = totalTTC / (1 + input.tvaRate / 100);
  const monthlyTTC = totalTTC / input.leaseDuration;
  const monthlyHT = totalHT / input.leaseDuration;
  return { bikePriceTTC: input.bikePriceTTC, servicesTotal, insuranceTotal, totalTTC, totalHT, monthlyTTC, monthlyHT };
}
```

### Méthode 1 : Conversion de Salaire

```typescript
function calculateSalaryConversion(input: {
  monthlyHT: number;
  employerContribution: number;
  socialChargesRate: number;
  incomeTaxRate: number;
}) {
  const employeeCostGross = Math.max(0, input.monthlyHT - input.employerContribution);
  const taxSaving = employeeCostGross * (input.incomeTaxRate / 100);
  const employeeCostNet = employeeCostGross - taxSaving;
  return { employerContribution: input.employerContribution, employeeCostGross, employeeCostNet, taxSaving };
}
```

### Méthode 2 : Ticket Restaurant

```typescript
function calculateTicketResto(input: {
  monthlyHT: number;
  employerAmount: number;
  employerShareRate: number;
}) {
  const employeeCost = Math.max(0, input.monthlyHT - input.employerAmount);
  const employerNetCost = input.employerAmount * (1 - input.employerShareRate / 100);
  return { employerNetCost, employeeCost };
}
```

### Méthode 3 : Forfait Mobilité Durable (FMD)

```typescript
function calculateFMD(input: {
  monthlyHT: number;
  fmdMonthly: number;
  fmdMaxMonthly: number;
}) {
  const fmdAmount = Math.min(input.fmdMonthly, input.fmdMaxMonthly);
  const employeeCost = Math.max(0, input.monthlyHT - fmdAmount);
  return { fmdAmount, employerNetCost: fmdAmount, employeeCost };
}
```

### Comparaison Achat vs Leasing

```typescript
function calculateComparison(input: {
  employeeMonthlyCost: number;
  duration: number;
  bikePriceTTC: number;
  servicesTotal: number;
  residualValuePercent: number;
  resaleMinPercent: number;
  resaleMaxPercent: number;
  classicMaintenanceYearly: number;
  classicInsuranceYearly: number;
}) {
  const leasingCost = input.employeeMonthlyCost * input.duration;
  const buyback = input.bikePriceTTC * (input.residualValuePercent / 100);
  const leasingTotal = leasingCost + buyback;

  const classicBike = input.bikePriceTTC + input.servicesTotal;
  const classicServices = (input.classicMaintenanceYearly + input.classicInsuranceYearly) * (input.duration / 12);
  const classicTotal = classicBike + classicServices;

  const savings = classicTotal - leasingTotal;
  const savingsPercent = (savings / classicTotal) * 100;
  const resaleMin = input.bikePriceTTC * (input.resaleMinPercent / 100);
  const resaleMax = input.bikePriceTTC * (input.resaleMaxPercent / 100);

  return { leasingCost, buyback, leasingTotal, classicTotal, savings, savingsPercent, resaleMin, resaleMax };
}
```

---

## 🔌 API Endpoints

### Publics (sans auth)

```
GET    /api/clients/:slug/public-config     → Config publique (branding + calcul)
GET    /api/clients/:slug/catalog           → Catalogue vélos du client
GET    /api/clients/:slug/services          → Services disponibles
POST   /api/calculator/calculate            → Calcul complet
POST   /api/leads                           → Soumission lead
POST   /api/pdf/quote                       → Génération PDF devis
POST   /api/analytics/event                 → Track événement
POST   /api/analytics/session               → Créer session
GET    /api/health                          → Health check
```

### Admin (auth JWT)

```
POST   /api/auth/login
POST   /api/auth/refresh
POST   /api/auth/logout
GET    /api/auth/me

GET    /api/admin/clients
POST   /api/admin/clients
GET    /api/admin/clients/:id
PUT    /api/admin/clients/:id
DELETE /api/admin/clients/:id
POST   /api/admin/clients/:id/duplicate
GET    /api/admin/clients/:id/config
PUT    /api/admin/clients/:id/config
GET    /api/admin/clients/:id/bikes
PUT    /api/admin/clients/:id/bikes
GET    /api/admin/clients/:id/services
PUT    /api/admin/clients/:id/services
GET    /api/admin/clients/:id/advantages
PUT    /api/admin/clients/:id/advantages

GET    /api/admin/bikes
POST   /api/admin/bikes
PUT    /api/admin/bikes/:id
DELETE /api/admin/bikes/:id
POST   /api/admin/bikes/import-csv

GET    /api/admin/brands
POST   /api/admin/brands
PUT    /api/admin/brands/:id
GET    /api/admin/categories
POST   /api/admin/categories

GET    /api/admin/services
POST   /api/admin/services
PUT    /api/admin/services/:id
DELETE /api/admin/services/:id

GET    /api/admin/leads
GET    /api/admin/leads/:id
PUT    /api/admin/leads/:id
POST   /api/admin/leads/:id/interactions
POST   /api/admin/leads/export

GET    /api/admin/analytics/overview
GET    /api/admin/analytics/clients/:id

POST   /api/admin/media/upload
GET    /api/admin/users
POST   /api/admin/users
PUT    /api/admin/users/:id
DELETE /api/admin/users/:id
```

---

## 🎨 Frontend Public — Spécifications

### Theming Dynamique

```typescript
// Quand /c/sncf est chargé :
// 1. Extrait "sncf" de l'URL
// 2. GET /api/clients/sncf/public-config
// 3. Injecte les CSS variables :
function applyTheme(config: ClientPublicConfig) {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', config.primaryColor);
  root.style.setProperty('--color-secondary', config.secondaryColor);
  root.style.setProperty('--color-accent', config.accentColor);
  root.style.setProperty('--color-bg', config.backgroundColor);
  root.style.setProperty('--font-family', config.fontFamily);
  root.style.setProperty('--border-radius', config.borderRadius);
}
// Tailwind utilise ces variables : bg-[var(--color-primary)], etc.
```

### Routes

```typescript
<Routes>
  <Route path="/" element={<HomePage />} />           {/* NaturaVélo */}
  <Route path="/c/:slug" element={<ClientPage />} />   {/* Page branded */}
  <Route path="/embed/:slug" element={<EmbedPage />} /> {/* iframe */}
</Routes>
```

### Sections du Simulateur (ordre d'affichage)

1. **Header** — Logo client + titre + sous-titre personnalisés
2. **Catalogue** (si showCatalog) — Grille vélos, clic = remplit le prix
3. **Détails Vélo & Services** — Input prix TTC + checkboxes services + assurance
4. **Récapitulatif Leasing** — Prix vélo, services, assurance, total TTC/HT, loyer mensuel
5. **3 Méthodes de Financement** — Cartes numérotées 1/2/3, chacune avec slider contribution
6. **Comparaison Économies** — Sélecteur méthode, tableau comparatif, badge économie vert
7. **Avantages Entreprise** (si showAdvantages) — Grille 4 cartes avec icônes
8. **Footer** — "Powered by NaturaVélo" (si showPoweredBy)

### Mode Embed (/embed/:slug)

- Pas de header/footer global, design compact
- Détection : `window.self !== window.top`
- Auto-resize communiquée au parent :
```javascript
const observer = new ResizeObserver(entries => {
  window.parent.postMessage({ type: 'velocalc-resize', height: entries[0].contentRect.height }, '*');
});
```
- CORS : seuls les `allowedDomains` sont autorisés

### Design

- Moderne, sobre, professionnel. Inspiré de https://simul.monveloo.fr/
- Couleurs NaturaVélo par défaut : Vert (#10B981) + Bleu (#2563EB)
- Framer Motion pour transitions et hover
- Typographie : DM Sans ou Plus Jakarta Sans, monospace pour les prix
- Cards : ombres douces, rounded-xl, hover scale
- Badge vert flash pour les économies
- Icônes : lucide-react
- Mobile-first responsive

---

## 🔧 Admin — Spécifications

### Sidebar

```
📊 Dashboard
🏢 Clients          ← LE PLUS IMPORTANT
🚲 Catalogue Vélos
🔧 Services
⚙️ Configuration
📊 Analytics
📇 CRM / Leads
👤 Utilisateurs
⚙️ Paramètres
```

### Page Clients — Formulaire Édition (6 onglets)

1. **Identité & Branding** — Nom, slug, logo, couleurs (color pickers), fonts, textes, preview live
2. **Catalogue** — Checkboxes vélos, filtre marque/catégorie/prix, prix custom, drag & drop
3. **Services** — Activer/désactiver, pré-cocher, prix custom par service
4. **Configuration Calcul** — Tous les champs CalculatorConfig
5. **Intégration & Embed** — Code iframe (copier 1 clic), domaines autorisés, QR code, preview iframe
6. **CRM & Notifications** — Email contact, webhook, intégration CRM

### Page Analytics

- Stats globales : simulations, leads, taux conversion, top vélos
- Par client : dropdown → stats dédiées
- Graphiques recharts : simulations/jour, répartition financement, top vélos
- Période sélectionnable : 7j, 30j, 90j, custom

---

## 🌱 Seed Data

Le seed (`api/prisma/seed.ts`) doit créer :

1. **Super admin** : admin@naturavelo.fr / NaturaVelo2024!
2. **Client NaturaVélo** (isDefault: true, slug: "naturavelo") avec config complète
3. **Marques** : Moustache, O2Feel, Voltaire, Gitane, Kalkhoff, Peugeot, Angell, Cowboy
4. **Catégories** : Urbain, VTC, Cargo, Pliant, VTT Électrique, Speed Bike
5. **8 vélos** :
   - O2Feel OG16 — 1 799€
   - O2Feel iVog 3 — 1 999€
   - Moustache Duma 4 — 2 099€
   - Moustache Samedi 28.2 — 2 799€
   - Voltaire Jean II — 2 990€
   - Moustache Equo 3 — 3 699€
   - Moustache J.all — 3 999€
   - Moustache Trail 150.2 — 4 699€
6. **4 services** : Livraison (120€), Révisions annuelles (200€), Casque (80€), Antivol (70€)
7. **4 avantages** NaturaVélo :
   - Catalogue de vélo Français (icon: "bike")
   - Outil inclusif de fidélisation (icon: "heart")
   - Amélioration de votre empreinte carbone (icon: "leaf")
   - Réduction des arrêts maladie (icon: "activity")
8. **2 clients démo** :
   - SNCF (slug: "sncf", primary: "#0C1E8A", secondary: "#E2001A")
   - La Poste (slug: "la-poste", primary: "#FFD900", secondary: "#003DA5")
   - Chacun avec config calcul, tous les vélos, tous les services, avantages personnalisés

---

## 🚀 Déploiement

### Frontend (Vercel)

Crée 2 projets Vercel séparés :

**velocalc-web** :
- Root Directory: `apps/web`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment: `VITE_API_URL=https://api.naturavelo.fr`

**velocalc-admin** :
- Root Directory: `apps/admin`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment: `VITE_API_URL=https://api.naturavelo.fr`

### API (Render.com)

- Runtime: Node
- Build Command: `cd api && npm install && npx prisma generate && npm run build`
- Start Command: `cd api && node dist/main.js`
- Environment: toutes les variables de `.env`

### Fichier `render.yaml` (optionnel, pour infra-as-code) :

```yaml
services:
  - type: web
    name: velocalc-api
    runtime: node
    plan: starter
    buildCommand: cd api && npm install && npx prisma generate && npm run build
    startCommand: cd api && node dist/main.js
    envVars:
      - key: DATABASE_URL
        sync: false
      - key: JWT_SECRET
        generateValue: true
      - key: JWT_REFRESH_SECRET
        generateValue: true
      - key: NODE_ENV
        value: production
```

---

## 🚀 Ordre de Développement

```
Étape 1 → Setup monorepo (package.json, workspaces, .env, .gitignore, tsconfig)
Étape 2 → Package types partagés (packages/types)
Étape 3 → Package calculator-engine + tests unitaires (packages/calculator-engine)
Étape 4 → API NestJS
  → prisma/schema.prisma + npx prisma generate + npx prisma db push
  → PrismaService + PrismaModule
  → MemoryCacheService
  → Module Auth (JWT, guards, decorators)
  → Module Clients (CRUD + public-config)
  → Module Bikes (CRUD + catalogue par client)
  → Module Services
  → Module Calculator
  → Module Config
  → Module CRM / Leads
  → Module Analytics
  → Module PDF
  → Module Email
  → Module Media
  → Seed data (npx prisma db seed)
Étape 5 → Frontend Public (apps/web)
  → Setup Vite + React + Tailwind + Zustand + Framer Motion
  → Theming dynamique (CSS variables)
  → Composants UI de base
  → Toutes les sections du simulateur
  → Pages : Home, Client, Embed
  → Responsive mobile-first
Étape 6 → Frontend Admin (apps/admin)
  → Setup Vite + React + Tailwind + shadcn/ui
  → Layout admin (sidebar, header)
  → Dashboard
  → Page Clients (CRUD + 6 onglets + preview live)
  → Page Catalogue, Services, Config
  → Page Analytics (graphiques recharts)
  → Page CRM, Users, Settings
Étape 7 → Tests & polish
```

### Règles de Code

- TypeScript strict partout (`strict: true`)
- Prisma pour tout accès DB
- `class-validator` + `class-transformer` sur les DTOs NestJS
- `zod` pour validation côté frontend
- Mobile-first responsive
- Accessibilité : ARIA labels, navigation clavier
- Lazy loading composants + pagination API
- Rate limiting (simple middleware compteur en mémoire)
- CORS dynamique par client
- Helmet pour les headers de sécurité

---

**Exécute ce prompt étape par étape dans Claude Code. Commence par l'Étape 1 et vérifie que chaque étape compile avant de passer à la suivante.**

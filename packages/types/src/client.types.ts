export interface ClientBranding {
  logoUrl?: string | null;
  faviconUrl?: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: string;
  borderRadius: string;
  customCSS?: string | null;
}

export interface ClientTexts {
  headerTitle: string;
  headerSubtitle: string;
  catalogTitle: string;
  welcomeMessage?: string | null;
  footerText?: string | null;
}

export interface ClientDisplay {
  showCatalog: boolean;
  showAdvantages: boolean;
  showComparison: boolean;
  showPoweredBy: boolean;
  showPdfExport: boolean;
  showContactForm: boolean;
}

export interface ClientEmbed {
  allowedDomains: string[];
  allowEmbed: boolean;
  contactEmail?: string | null;
  webhookUrl?: string | null;
}

export interface Client extends ClientBranding, ClientTexts, ClientDisplay, ClientEmbed {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
  isActive: boolean;
  expiresAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientPublicConfig extends ClientBranding, ClientTexts, ClientDisplay {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
  allowEmbed: boolean;
  allowedDomains: string[];
  calculatorConfig: CalculatorConfigPublic;
  advantages: ClientAdvantage[];
}

export interface CalculatorConfigPublic {
  leaseDurationMonths: number;
  availableDurations: number[];
  tvaRate: number;
  socialChargesRate: number;
  incomeTaxRate: number;
  insuranceMonthlyRate: number;
  insuranceIsFixed: boolean;
  insurancePercentage: number;
  insuranceMandatory: boolean;
  minBikePrice: number;
  maxBikePrice: number;
  priceStep: number;
  enableSalaryConversion: boolean;
  enableTicketResto: boolean;
  enableFMD: boolean;
  fmdMaxMonthly: number;
  fmdAnnualMax: number;
  ticketRestoEmployerShare: number;
  defaultEmployerContribution: number;
  maxEmployerContribution: number;
  residualValuePercent: number;
  resaleMinPercent: number;
  resaleMaxPercent: number;
  classicMaintenanceYearly: number;
  classicInsuranceYearly: number;
}

export interface ClientAdvantage {
  id: string;
  title: string;
  description?: string | null;
  icon?: string | null;
  sortOrder: number;
}

export interface CreateClientDto {
  name: string;
  slug: string;
  isDefault?: boolean;
  isActive?: boolean;
  expiresAt?: Date | null;
  logoUrl?: string | null;
  faviconUrl?: string | null;
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  backgroundColor?: string;
  fontFamily?: string;
  borderRadius?: string;
  customCSS?: string | null;
  headerTitle?: string;
  headerSubtitle?: string;
  catalogTitle?: string;
  welcomeMessage?: string | null;
  footerText?: string | null;
  showCatalog?: boolean;
  showAdvantages?: boolean;
  showComparison?: boolean;
  showPoweredBy?: boolean;
  showPdfExport?: boolean;
  showContactForm?: boolean;
  allowedDomains?: string[];
  allowEmbed?: boolean;
  contactEmail?: string | null;
  webhookUrl?: string | null;
}

export type UpdateClientDto = Partial<CreateClientDto>;

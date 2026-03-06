export interface CalculatorConfig {
  id: string;
  clientId: string;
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
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateCalculatorConfigDto {
  leaseDurationMonths?: number;
  availableDurations?: number[];
  tvaRate?: number;
  socialChargesRate?: number;
  incomeTaxRate?: number;
  insuranceMonthlyRate?: number;
  insuranceIsFixed?: boolean;
  insurancePercentage?: number;
  insuranceMandatory?: boolean;
  minBikePrice?: number;
  maxBikePrice?: number;
  priceStep?: number;
  enableSalaryConversion?: boolean;
  enableTicketResto?: boolean;
  enableFMD?: boolean;
  fmdMaxMonthly?: number;
  fmdAnnualMax?: number;
  ticketRestoEmployerShare?: number;
  defaultEmployerContribution?: number;
  maxEmployerContribution?: number;
  residualValuePercent?: number;
  resaleMinPercent?: number;
  resaleMaxPercent?: number;
  classicMaintenanceYearly?: number;
  classicInsuranceYearly?: number;
}

export interface ServiceOption {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  priceTTC: number;
  priceType: string;
  percentageBase?: number | null;
  icon?: string | null;
  isMandatory: boolean;
  isActive: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClientService {
  id: string;
  clientId: string;
  serviceId: string;
  service: ServiceOption;
  isEnabled: boolean;
  isPreSelected: boolean;
  customPrice?: number | null;
}

export interface CreateServiceDto {
  name: string;
  slug?: string;
  description?: string | null;
  priceTTC: number;
  priceType?: string;
  percentageBase?: number | null;
  icon?: string | null;
  isMandatory?: boolean;
  sortOrder?: number;
}

export type UpdateServiceDto = Partial<CreateServiceDto>;

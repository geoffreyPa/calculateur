export interface LeasingInput {
  bikePriceTTC: number;
  services: Array<{ id: string; name: string; priceTTC: number }>;
  insuranceMonthly: number;
  leaseDuration: number;
  tvaRate: number;
}

export interface LeasingResult {
  bikePriceTTC: number;
  servicesTotal: number;
  insuranceTotal: number;
  totalTTC: number;
  totalHT: number;
  monthlyTTC: number;
  monthlyHT: number;
}

export type FinancingMethod = 'salary_conversion' | 'ticket_resto' | 'fmd';

export interface SalaryConversionInput {
  monthlyHT: number;
  employerContribution: number;
  socialChargesRate: number;
  incomeTaxRate: number;
}

export interface SalaryConversionResult {
  employerContribution: number;
  employeeCostGross: number;
  employeeCostNet: number;
  taxSaving: number;
}

export interface TicketRestoInput {
  monthlyHT: number;
  employerAmount: number;
  employerShareRate: number;
}

export interface TicketRestoResult {
  employerNetCost: number;
  employeeCost: number;
}

export interface FMDInput {
  monthlyHT: number;
  fmdMonthly: number;
  fmdMaxMonthly: number;
}

export interface FMDResult {
  fmdAmount: number;
  employerNetCost: number;
  employeeCost: number;
}

export interface ComparisonInput {
  employeeMonthlyCost: number;
  duration: number;
  bikePriceTTC: number;
  servicesTotal: number;
  residualValuePercent: number;
  resaleMinPercent: number;
  resaleMaxPercent: number;
  classicMaintenanceYearly: number;
  classicInsuranceYearly: number;
}

export interface ComparisonResult {
  leasingCost: number;
  buyback: number;
  leasingTotal: number;
  classicTotal: number;
  savings: number;
  savingsPercent: number;
  resaleMin: number;
  resaleMax: number;
}

export interface FullCalculationInput {
  bikePriceTTC: number;
  services: Array<{ id: string; name: string; priceTTC: number }>;
  leaseDuration: number;
  employerContribution: number;
  fmdMonthly: number;
  config: {
    tvaRate: number;
    socialChargesRate: number;
    incomeTaxRate: number;
    insuranceMonthlyRate: number;
    insuranceIsFixed: boolean;
    insurancePercentage: number;
    ticketRestoEmployerShare: number;
    fmdMaxMonthly: number;
    residualValuePercent: number;
    resaleMinPercent: number;
    resaleMaxPercent: number;
    classicMaintenanceYearly: number;
    classicInsuranceYearly: number;
  };
}

export interface FullCalculationResult {
  leasing: LeasingResult;
  salaryConversion: SalaryConversionResult;
  ticketResto: TicketRestoResult;
  fmd: FMDResult;
  comparison: {
    salaryConversion: ComparisonResult;
    ticketResto: ComparisonResult;
    fmd: ComparisonResult;
  };
}

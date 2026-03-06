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

export function calculateSalaryConversion(input: SalaryConversionInput): SalaryConversionResult {
  const employeeCostGross = Math.max(0, input.monthlyHT - input.employerContribution);
  const taxSaving = employeeCostGross * (input.incomeTaxRate / 100);
  const employeeCostNet = employeeCostGross - taxSaving;

  return {
    employerContribution: input.employerContribution,
    employeeCostGross,
    employeeCostNet,
    taxSaving,
  };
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

export function calculateTicketResto(input: TicketRestoInput): TicketRestoResult {
  const employeeCost = Math.max(0, input.monthlyHT - input.employerAmount);
  const employerNetCost = input.employerAmount * (1 - input.employerShareRate / 100);

  return { employerNetCost, employeeCost };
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

export function calculateFMD(input: FMDInput): FMDResult {
  const fmdAmount = Math.min(input.fmdMonthly, input.fmdMaxMonthly);
  const employeeCost = Math.max(0, input.monthlyHT - fmdAmount);

  return { fmdAmount, employerNetCost: fmdAmount, employeeCost };
}

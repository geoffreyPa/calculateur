export * from './leasing';
export * from './financing-methods';
export * from './comparison';
export * from './tax-utils';

import { calculateLeasing, computeInsurance, type LeasingInput } from './leasing';
import {
  calculateSalaryConversion,
  calculateTicketResto,
  calculateFMD,
} from './financing-methods';
import { calculateComparison } from './comparison';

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

export function calculateFull(input: FullCalculationInput) {
  const { bikePriceTTC, services, leaseDuration, employerContribution, fmdMonthly, config } = input;

  const insuranceMonthly = computeInsurance(
    bikePriceTTC,
    config.insuranceIsFixed,
    config.insuranceMonthlyRate,
    config.insurancePercentage,
  );

  const leasingInput: LeasingInput = {
    bikePriceTTC,
    services,
    insuranceMonthly,
    leaseDuration,
    tvaRate: config.tvaRate,
  };

  const leasing = calculateLeasing(leasingInput);

  const salaryConversion = calculateSalaryConversion({
    monthlyHT: leasing.monthlyHT,
    employerContribution,
    socialChargesRate: config.socialChargesRate,
    incomeTaxRate: config.incomeTaxRate,
  });

  const ticketResto = calculateTicketResto({
    monthlyHT: leasing.monthlyHT,
    employerAmount: employerContribution,
    employerShareRate: config.ticketRestoEmployerShare,
  });

  const fmd = calculateFMD({
    monthlyHT: leasing.monthlyHT,
    fmdMonthly,
    fmdMaxMonthly: config.fmdMaxMonthly,
  });

  const comparisonBase = {
    duration: leaseDuration,
    bikePriceTTC,
    servicesTotal: leasing.servicesTotal,
    residualValuePercent: config.residualValuePercent,
    resaleMinPercent: config.resaleMinPercent,
    resaleMaxPercent: config.resaleMaxPercent,
    classicMaintenanceYearly: config.classicMaintenanceYearly,
    classicInsuranceYearly: config.classicInsuranceYearly,
  };

  return {
    leasing,
    insuranceMonthly,
    salaryConversion,
    ticketResto,
    fmd,
    comparison: {
      salaryConversion: calculateComparison({
        ...comparisonBase,
        employeeMonthlyCost: salaryConversion.employeeCostNet,
      }),
      ticketResto: calculateComparison({
        ...comparisonBase,
        employeeMonthlyCost: ticketResto.employeeCost,
      }),
      fmd: calculateComparison({
        ...comparisonBase,
        employeeMonthlyCost: fmd.employeeCost,
      }),
    },
  };
}

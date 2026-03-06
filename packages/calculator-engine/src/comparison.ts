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

export function calculateComparison(input: ComparisonInput): ComparisonResult {
  const leasingCost = input.employeeMonthlyCost * input.duration;
  const buyback = input.bikePriceTTC * (input.residualValuePercent / 100);
  const leasingTotal = leasingCost + buyback;

  const classicBike = input.bikePriceTTC + input.servicesTotal;
  const classicServices =
    (input.classicMaintenanceYearly + input.classicInsuranceYearly) * (input.duration / 12);
  const classicTotal = classicBike + classicServices;

  const savings = classicTotal - leasingTotal;
  const savingsPercent = classicTotal > 0 ? (savings / classicTotal) * 100 : 0;
  const resaleMin = input.bikePriceTTC * (input.resaleMinPercent / 100);
  const resaleMax = input.bikePriceTTC * (input.resaleMaxPercent / 100);

  return {
    leasingCost,
    buyback,
    leasingTotal,
    classicTotal,
    savings,
    savingsPercent,
    resaleMin,
    resaleMax,
  };
}

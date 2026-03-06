export interface LeasingInput {
  bikePriceTTC: number;
  services: Array<{ priceTTC: number }>;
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

export function calculateLeasing(input: LeasingInput): LeasingResult {
  const servicesTotal = input.services.reduce((sum, s) => sum + s.priceTTC, 0);
  const insuranceTotal = input.insuranceMonthly * input.leaseDuration;
  const totalTTC = input.bikePriceTTC + servicesTotal + insuranceTotal;
  const totalHT = totalTTC / (1 + input.tvaRate / 100);
  const monthlyTTC = totalTTC / input.leaseDuration;
  const monthlyHT = totalHT / input.leaseDuration;

  return {
    bikePriceTTC: input.bikePriceTTC,
    servicesTotal,
    insuranceTotal,
    totalTTC,
    totalHT,
    monthlyTTC,
    monthlyHT,
  };
}

export function computeInsurance(
  bikePriceTTC: number,
  isFixed: boolean,
  fixedRate: number,
  percentageRate: number,
): number {
  if (isFixed) return fixedRate;
  return (bikePriceTTC * percentageRate) / 100;
}

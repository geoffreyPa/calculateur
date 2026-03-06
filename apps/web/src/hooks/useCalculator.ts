import { useMemo } from 'react';
import { calculateFull } from '@velocalc/calculator-engine';
import { useCalculatorStore } from '../stores/calculatorStore';
import { useClientStore } from '../stores/clientStore';

export function useCalculator() {
  const { bikePriceTTC, selectedServices, leaseDuration, employerContribution, fmdMonthly } =
    useCalculatorStore();
  const { config } = useClientStore();

  const calcConfig = config?.calculatorConfig as Record<string, number & boolean> | null;

  const result = useMemo(() => {
    if (!calcConfig || bikePriceTTC <= 0) return null;

    try {
      return calculateFull({
        bikePriceTTC,
        services: selectedServices,
        leaseDuration,
        employerContribution,
        fmdMonthly,
        config: {
          tvaRate: (calcConfig['tvaRate'] as number) ?? 20,
          socialChargesRate: (calcConfig['socialChargesRate'] as number) ?? 45,
          incomeTaxRate: (calcConfig['incomeTaxRate'] as number) ?? 30,
          insuranceMonthlyRate: (calcConfig['insuranceMonthlyRate'] as number) ?? 13,
          insuranceIsFixed: (calcConfig['insuranceIsFixed'] as boolean) ?? true,
          insurancePercentage: (calcConfig['insurancePercentage'] as number) ?? 0.5,
          ticketRestoEmployerShare: (calcConfig['ticketRestoEmployerShare'] as number) ?? 60,
          fmdMaxMonthly: (calcConfig['fmdMaxMonthly'] as number) ?? 50,
          residualValuePercent: (calcConfig['residualValuePercent'] as number) ?? 10,
          resaleMinPercent: (calcConfig['resaleMinPercent'] as number) ?? 35,
          resaleMaxPercent: (calcConfig['resaleMaxPercent'] as number) ?? 49,
          classicMaintenanceYearly: (calcConfig['classicMaintenanceYearly'] as number) ?? 150,
          classicInsuranceYearly: (calcConfig['classicInsuranceYearly'] as number) ?? 120,
        },
      });
    } catch {
      return null;
    }
  }, [bikePriceTTC, selectedServices, leaseDuration, employerContribution, fmdMonthly, calcConfig]);

  return result;
}

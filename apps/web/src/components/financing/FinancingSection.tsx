import React from 'react';
import { FinancingMethodCard } from './FinancingMethodCard';
import { useCalculator } from '../../hooks/useCalculator';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { useClientStore } from '../../stores/clientStore';

export function FinancingSection() {
  const result = useCalculator();
  const {
    employerContribution,
    fmdMonthly,
    activeFinancingMethod,
    setEmployerContribution,
    setFmdMonthly,
    setActiveFinancingMethod,
  } = useCalculatorStore();
  const { config } = useClientStore();

  const calcConfig = config?.calculatorConfig as Record<string, unknown> | null;
  const enableSalary = (calcConfig?.['enableSalaryConversion'] as boolean) ?? true;
  const enableTicket = (calcConfig?.['enableTicketResto'] as boolean) ?? true;
  const enableFMD = (calcConfig?.['enableFMD'] as boolean) ?? true;
  const maxContrib = (calcConfig?.['maxEmployerContribution'] as number) ?? 200;
  const maxFmd = (calcConfig?.['fmdMaxMonthly'] as number) ?? 50;

  if (!result) return null;

  return (
    <section id="financing-section" className="py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Méthodes de financement employeur
      </h2>
      <p className="text-gray-500 text-sm mb-6">
        Choisissez la méthode qui correspond le mieux à votre politique RH
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FinancingMethodCard
          number={1}
          title="Conversion de salaire"
          description="L'employeur prend en charge une partie du loyer, déductible du salaire brut"
          employeeCost={result.salaryConversion.employeeCostNet}
          taxSaving={result.salaryConversion.taxSaving}
          sliderLabel="Participation employeur"
          sliderValue={employerContribution}
          sliderMin={0}
          sliderMax={maxContrib}
          sliderStep={5}
          onSliderChange={setEmployerContribution}
          isActive={activeFinancingMethod === 'salary_conversion'}
          onActivate={() => setActiveFinancingMethod('salary_conversion')}
          isEnabled={enableSalary}
        />

        <FinancingMethodCard
          number={2}
          title="Ticket Restaurant"
          description="Financement via le budget Ticket Restaurant de l'entreprise"
          employeeCost={result.ticketResto.employeeCost}
          employerCost={result.ticketResto.employerNetCost}
          sliderLabel="Montant pris en charge"
          sliderValue={employerContribution}
          sliderMin={0}
          sliderMax={maxContrib}
          sliderStep={5}
          onSliderChange={setEmployerContribution}
          isActive={activeFinancingMethod === 'ticket_resto'}
          onActivate={() => setActiveFinancingMethod('ticket_resto')}
          isEnabled={enableTicket}
        />

        <FinancingMethodCard
          number={3}
          title="Forfait Mobilité Durable"
          description="Aide FMD exonérée de charges sociales et d'impôts"
          employeeCost={result.fmd.employeeCost}
          fmdAmount={result.fmd.fmdAmount}
          sliderLabel="FMD mensuel"
          sliderValue={fmdMonthly}
          sliderMin={0}
          sliderMax={maxFmd}
          sliderStep={5}
          onSliderChange={setFmdMonthly}
          isActive={activeFinancingMethod === 'fmd'}
          onActivate={() => setActiveFinancingMethod('fmd')}
          isEnabled={enableFMD}
        />
      </div>
    </section>
  );
}

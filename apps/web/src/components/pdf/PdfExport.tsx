import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { useCalculator } from '../../hooks/useCalculator';
import { publicApi } from '../../lib/api-client';

export function PdfExport() {
  const { config } = useClientStore();
  const { bikePriceTTC, selectedBikeName, selectedServices, leaseDuration, activeFinancingMethod } =
    useCalculatorStore();
  const result = useCalculator();
  const [loading, setLoading] = useState(false);

  if (!config?.showPdfExport || !result) return null;

  const compKey =
    activeFinancingMethod === 'salary_conversion' ? 'salaryConversion' : activeFinancingMethod;
  const comparison = result.comparison[compKey as keyof typeof result.comparison];

  const employeeCost =
    activeFinancingMethod === 'salary_conversion'
      ? result.salaryConversion.employeeCostNet
      : activeFinancingMethod === 'ticket_resto'
      ? result.ticketResto.employeeCost
      : result.fmd.employeeCost;

  const methodName =
    activeFinancingMethod === 'salary_conversion'
      ? 'Conversion de salaire'
      : activeFinancingMethod === 'ticket_resto'
      ? 'Ticket Restaurant'
      : 'Forfait Mobilité Durable';

  const handleDownload = async () => {
    setLoading(true);
    try {
      const blob = await publicApi.generatePdf({
        clientName: config.name,
        primaryColor: config.primaryColor,
        bikeName: selectedBikeName ?? `Vélo ${bikePriceTTC} €`,
        bikePriceTTC,
        services: selectedServices.map((s) => ({ name: s.name, priceTTC: s.priceTTC })),
        leaseDuration,
        monthlyHT: result.leasing.monthlyHT,
        monthlyTTC: result.leasing.monthlyTTC,
        totalTTC: result.leasing.totalTTC,
        financingMethod: methodName,
        employeeCost,
        insuranceMonthly: result.insuranceMonthly,
        savings: comparison.savings > 0 ? comparison.savings : undefined,
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `devis-leasing-velo.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Erreur génération PDF', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-4 flex justify-center">
      <button
        onClick={handleDownload}
        disabled={loading}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-opacity disabled:opacity-60"
        style={{ backgroundColor: 'var(--color-primary)' }}
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        {loading ? 'Génération...' : 'Télécharger mon devis PDF'}
      </button>
    </div>
  );
}

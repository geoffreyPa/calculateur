import React from 'react';
import { motion } from 'framer-motion';
import { useCalculator } from '../../hooks/useCalculator';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { useClientStore } from '../../stores/clientStore';
import { formatCurrency } from '../../lib/formatters';

export function LeasingDetails() {
  const result = useCalculator();
  const { leaseDuration, setLeaseDuration } = useCalculatorStore();
  const { config } = useClientStore();
  const calcConfig = config?.calculatorConfig as Record<string, unknown> | null;
  const availableDurations = (calcConfig?.['availableDurations'] as number[]) ?? [24, 36, 48];

  if (!result) return null;

  return (
    <section id="leasing-section" className="py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Récapitulatif du leasing</h2>

      {/* Duration selector */}
      <div className="flex gap-2 mb-6">
        {availableDurations.map((d) => (
          <button
            key={d}
            onClick={() => setLeaseDuration(d)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
              leaseDuration === d
                ? 'text-white border-[var(--color-primary)]'
                : 'border-gray-200 text-gray-600 hover:border-[var(--color-primary)]/40'
            }`}
            style={leaseDuration === d ? { backgroundColor: 'var(--color-primary)' } : undefined}
          >
            {d} mois
          </button>
        ))}
      </div>

      {/* Summary rows */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="divide-y divide-gray-50">
          <Row label="Prix vélo TTC" value={formatCurrency(result.leasing.bikePriceTTC)} />
          {result.leasing.servicesTotal > 0 && (
            <Row label="Services" value={`+${formatCurrency(result.leasing.servicesTotal)}`} />
          )}
          <Row label={`Assurance (${result.insuranceMonthly.toFixed(2)} €/mois × ${leaseDuration})`} value={`+${formatCurrency(result.leasing.insuranceTotal)}`} />
          <Row label="Total TTC" value={formatCurrency(result.leasing.totalTTC)} bold />
          <Row label="Total HT" value={formatCurrency(result.leasing.totalHT)} muted />
        </div>

        {/* Monthly highlight */}
        <div
          className="p-5 flex items-center justify-between"
          style={{ backgroundColor: 'var(--color-primary)', color: 'white' }}
        >
          <div>
            <div className="text-sm opacity-80">Loyer mensuel TTC</div>
            <div className="text-3xl font-bold price mt-0.5">
              {formatCurrency(result.leasing.monthlyTTC)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-80">Loyer mensuel HT</div>
            <div className="text-xl font-semibold price mt-0.5">
              {formatCurrency(result.leasing.monthlyHT)}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Row({
  label,
  value,
  bold,
  muted,
}: {
  label: string;
  value: string;
  bold?: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`px-5 py-3 flex justify-between items-center text-sm ${bold ? 'bg-gray-50' : ''}`}>
      <span className={muted ? 'text-gray-400' : 'text-gray-600'}>{label}</span>
      <span className={`price ${bold ? 'font-bold text-gray-900 text-base' : muted ? 'text-gray-400' : 'font-medium text-gray-900'}`}>
        {value}
      </span>
    </div>
  );
}

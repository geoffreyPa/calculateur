import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, ArrowRight } from 'lucide-react';
import { useCalculator } from '../../hooks/useCalculator';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { useClientStore } from '../../stores/clientStore';
import { formatCurrency, formatPercent } from '../../lib/formatters';

export function ComparisonSection() {
  const result = useCalculator();
  const { activeFinancingMethod, leaseDuration } = useCalculatorStore();
  const { config } = useClientStore();

  if (!result || !config?.showComparison) return null;

  const methodKey = activeFinancingMethod === 'salary_conversion' ? 'salaryConversion' : activeFinancingMethod;
  const comparison = result.comparison[methodKey as keyof typeof result.comparison];
  const methodName =
    activeFinancingMethod === 'salary_conversion'
      ? 'Conversion de salaire'
      : activeFinancingMethod === 'ticket_resto'
      ? 'Ticket Restaurant'
      : 'Forfait Mobilité Durable';

  const savings = comparison.savings;
  const hasSavings = savings > 0;

  return (
    <section id="comparison-section" className="py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Comparaison avec l'achat classique</h2>
      <p className="text-sm text-gray-500 mb-6">
        Méthode sélectionnée : <strong>{methodName}</strong> · Durée : {leaseDuration} mois
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Leasing cost */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">Coût leasing total</div>
          <div className="text-2xl font-bold text-gray-900 price">
            {formatCurrency(comparison.leasingTotal)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            dont {formatCurrency(comparison.buyback)} rachat final ({leaseDuration} mois)
          </div>
        </div>

        {/* Classic cost */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="text-xs text-gray-400 uppercase tracking-wide mb-2">Achat classique total</div>
          <div className="text-2xl font-bold text-gray-900 price">
            {formatCurrency(comparison.classicTotal)}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Vélo + services + entretien + assurance
          </div>
        </div>

        {/* Savings */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className={`rounded-xl p-5 ${
            hasSavings
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          <div className="text-xs uppercase tracking-wide opacity-80 mb-2">
            {hasSavings ? 'Économies réalisées' : 'Différence'}
          </div>
          <div className="text-2xl font-bold price">
            {hasSavings ? '+' : ''}{formatCurrency(Math.abs(savings))}
          </div>
          {hasSavings && (
            <div className="text-sm opacity-90 mt-1">
              soit {formatPercent(comparison.savingsPercent)} de moins
            </div>
          )}
        </motion.div>
      </div>

      {/* Comparison bar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-3 mb-4">
          {hasSavings && <TrendingDown className="w-5 h-5 text-emerald-500" />}
          <h3 className="font-semibold text-gray-900">Comparaison visuelle</h3>
        </div>

        <div className="space-y-4">
          {/* Leasing bar */}
          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium" style={{ color: 'var(--color-primary)' }}>
                Leasing
              </span>
              <span className="price font-bold">{formatCurrency(comparison.leasingTotal)}</span>
            </div>
            <div className="h-8 rounded-lg overflow-hidden bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(100, (comparison.leasingTotal / comparison.classicTotal) * 100)}%`,
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-lg flex items-center justify-end pr-3"
                style={{ backgroundColor: 'var(--color-primary)' }}
              />
            </div>
          </div>

          {/* Classic bar */}
          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-gray-500">Achat classique</span>
              <span className="price font-bold text-gray-700">
                {formatCurrency(comparison.classicTotal)}
              </span>
            </div>
            <div className="h-8 rounded-lg overflow-hidden bg-gray-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Resale value */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
          <ArrowRight className="w-4 h-4" />
          <span>
            Valeur de revente estimée à la fin du contrat :{' '}
            <strong className="text-gray-800">
              {formatCurrency(comparison.resaleMin)} – {formatCurrency(comparison.resaleMax)}
            </strong>
          </span>
        </div>
      </div>
    </section>
  );
}

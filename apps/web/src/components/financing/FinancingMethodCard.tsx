import React from 'react';
import { motion } from 'framer-motion';
import { Slider } from '../ui/Slider';
import { formatCurrency } from '../../lib/formatters';

interface FinancingMethodCardProps {
  number: number;
  title: string;
  description: string;
  employeeCost: number;
  taxSaving?: number;
  employerCost?: number;
  fmdAmount?: number;
  sliderLabel?: string;
  sliderValue?: number;
  sliderMin?: number;
  sliderMax?: number;
  sliderStep?: number;
  onSliderChange?: (value: number) => void;
  isActive: boolean;
  onActivate: () => void;
  isEnabled?: boolean;
}

export function FinancingMethodCard({
  number,
  title,
  description,
  employeeCost,
  taxSaving,
  employerCost,
  fmdAmount,
  sliderLabel,
  sliderValue,
  sliderMin = 0,
  sliderMax = 200,
  sliderStep = 5,
  onSliderChange,
  isActive,
  onActivate,
  isEnabled = true,
}: FinancingMethodCardProps) {
  if (!isEnabled) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: number * 0.1 }}
      onClick={onActivate}
      className={`bg-white rounded-xl border-2 p-5 cursor-pointer transition-all ${
        isActive
          ? 'border-[var(--color-primary)] shadow-lg'
          : 'border-gray-100 hover:border-[var(--color-primary)]/30 hover:shadow-md'
      }`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ backgroundColor: isActive ? 'var(--color-primary)' : '#9CA3AF' }}
        >
          {number}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        </div>
      </div>

      {/* Slider */}
      {sliderLabel && onSliderChange && sliderValue !== undefined && (
        <div className="mb-4" onClick={(e) => e.stopPropagation()}>
          <Slider
            label={sliderLabel}
            value={sliderValue}
            onChange={onSliderChange}
            min={sliderMin}
            max={sliderMax}
            step={sliderStep}
            formatValue={(v) => formatCurrency(v)}
          />
        </div>
      )}

      {/* Result */}
      <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
        {taxSaving !== undefined && taxSaving > 0 && (
          <div className="flex justify-between text-xs text-gray-500">
            <span>Économie fiscale</span>
            <span className="text-emerald-600 font-medium">{formatCurrency(taxSaving)}/mois</span>
          </div>
        )}
        {employerCost !== undefined && (
          <div className="flex justify-between text-xs text-gray-500">
            <span>Coût employeur net</span>
            <span className="font-medium">{formatCurrency(employerCost)}/mois</span>
          </div>
        )}
        {fmdAmount !== undefined && fmdAmount > 0 && (
          <div className="flex justify-between text-xs text-gray-500">
            <span>Aide FMD</span>
            <span className="text-emerald-600 font-medium">-{formatCurrency(fmdAmount)}/mois</span>
          </div>
        )}
        <div className="flex justify-between items-center pt-1 border-t border-gray-200">
          <span className="text-sm font-semibold text-gray-700">Coût salarié net</span>
          <span
            className="text-xl font-bold price"
            style={{ color: 'var(--color-primary)' }}
          >
            {formatCurrency(employeeCost)}/mois
          </span>
        </div>
      </div>
    </motion.div>
  );
}

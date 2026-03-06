import React from 'react';
import { Euro } from 'lucide-react';
import { useCalculatorStore } from '../../stores/calculatorStore';

interface PriceInputProps {
  min?: number;
  max?: number;
  step?: number;
}

export function PriceInput({ min = 500, max = 15000, step = 100 }: PriceInputProps) {
  const { bikePriceTTC, selectedBikeName, setBikePrice } = useCalculatorStore();

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-gray-700">
        Prix du vélo (TTC)
        {selectedBikeName && (
          <span className="ml-2 text-xs font-normal text-[var(--color-primary)]">
            — {selectedBikeName}
          </span>
        )}
      </label>
      <div className="relative">
        <Euro className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={bikePriceTTC}
          onChange={(e) => setBikePrice(Number(e.target.value))}
          className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl text-lg font-bold focus:outline-none focus:border-[var(--color-primary)] transition-colors price"
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={bikePriceTTC}
        onChange={(e) => setBikePrice(Number(e.target.value))}
        className="w-full accent-[var(--color-primary)] cursor-pointer"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{min.toLocaleString('fr-FR')} €</span>
        <span>{max.toLocaleString('fr-FR')} €</span>
      </div>
    </div>
  );
}

import React from 'react';
import { Bike } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';

export function Footer() {
  const { config } = useClientStore();

  if (!config?.showPoweredBy && !config?.footerText) return null;

  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {config?.footerText && (
          <p className="text-sm text-gray-500">{config.footerText}</p>
        )}
        {config?.showPoweredBy && (
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span>Propulsé par</span>
            <div className="flex items-center gap-1 font-semibold text-gray-600">
              <Bike className="w-3.5 h-3.5" />
              <span>NaturaVélo</span>
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}

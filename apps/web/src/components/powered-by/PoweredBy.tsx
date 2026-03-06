import React from 'react';
import { useClientStore } from '../../stores/clientStore';

export function PoweredBy() {
  const { config } = useClientStore();

  if (!config?.showPoweredBy) return null;

  return (
    <div className="py-6 flex justify-center">
      <a
        href="https://naturavelo.fr"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-gray-600 transition-colors"
      >
        <span>Propulsé par</span>
        <span className="font-semibold text-gray-500">NaturaVélo</span>
      </a>
    </div>
  );
}

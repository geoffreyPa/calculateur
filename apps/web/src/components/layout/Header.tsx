import React from 'react';
import { Bike } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';

export function Header() {
  const { config } = useClientStore();

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {config?.logoUrl ? (
            <img src={config.logoUrl} alt={config.name} className="h-8 object-contain" />
          ) : (
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <Bike className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-900 text-lg">
                {config?.name ?? 'VeloCalc'}
              </span>
            </div>
          )}
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-500">
          <span>Simulateur</span>
          {config?.showContactForm && config.contactEmail && (
            <a
              href={`mailto:${config.contactEmail}`}
              className="text-[var(--color-primary)] font-medium hover:opacity-80 transition-opacity"
            >
              Nous contacter
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

import React from 'react';
import { Bike } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';

export function SimulatorHero() {
  const { config } = useClientStore();

  if (!config) return null;

  return (
    <div
      className="relative overflow-hidden py-16 sm:py-20"
      style={{ backgroundColor: 'var(--color-primary)' }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
        {config.logoUrl ? (
          <img
            src={config.logoUrl}
            alt={config.name}
            className="h-14 object-contain mx-auto mb-6 brightness-0 invert"
          />
        ) : (
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Bike className="w-7 h-7 text-white" />
            </div>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl font-bold mb-3">{config.headerTitle}</h1>
        <p className="text-lg opacity-80">{config.headerSubtitle}</p>

        {config.welcomeMessage && (
          <p className="mt-4 text-sm opacity-70 max-w-2xl mx-auto">{config.welcomeMessage}</p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          <div className="bg-white/20 px-4 py-2 rounded-full">✓ Sans engagement immédiat</div>
          <div className="bg-white/20 px-4 py-2 rounded-full">✓ Simulation instantanée</div>
          <div className="bg-white/20 px-4 py-2 rounded-full">✓ 100% gratuit</div>
        </div>
      </div>
    </div>
  );
}

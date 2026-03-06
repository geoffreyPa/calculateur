import React from 'react';
import { CatalogGrid } from '../catalog/CatalogGrid';
import { PriceInput } from '../calculator/PriceInput';
import { ServicesSelector } from '../calculator/ServicesSelector';
import { LeasingDetails } from '../calculator/LeasingDetails';
import { FinancingSection } from '../financing/FinancingSection';
import { ComparisonSection } from '../comparison/ComparisonSection';
import { AdvantagesSection } from '../advantages/AdvantagesSection';
import { SimulatorHero } from './SimulatorHero';
import { useClientStore } from '../../stores/clientStore';
import { useCatalog } from '../../hooks/useCatalog';
import { Card } from '../ui/Card';

interface SimulatorProps {
  slug: string;
  embed?: boolean;
}

export function Simulator({ slug, embed }: SimulatorProps) {
  const { config } = useClientStore();
  const { bikes } = useCatalog(slug);

  const calcConfig = config?.calculatorConfig as Record<string, unknown> | null;
  const minPrice = (calcConfig?.['minBikePrice'] as number) ?? 1500;
  const maxPrice = (calcConfig?.['maxBikePrice'] as number) ?? 10000;
  const priceStep = (calcConfig?.['priceStep'] as number) ?? 100;

  return (
    <div>
      {/* Hero */}
      {!embed && <SimulatorHero />}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Catalog */}
        {config?.showCatalog && bikes.length > 0 && (
          <CatalogGrid bikes={bikes} title={config.catalogTitle} />
        )}

        {/* Calculator section */}
        <section id="calculator-section" className="py-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Configurez votre simulation</h2>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left — inputs */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <PriceInput min={minPrice} max={maxPrice} step={priceStep} />
              </Card>
              <Card className="p-6">
                <ServicesSelector clientSlug={slug} />
              </Card>
            </div>
            {/* Right — leasing summary */}
            <div className="lg:col-span-3">
              <LeasingDetails />
            </div>
          </div>
        </section>

        {/* Financing methods */}
        <FinancingSection />

        {/* Comparison */}
        <ComparisonSection />

        {/* Advantages */}
        <AdvantagesSection />
      </div>
    </div>
  );
}

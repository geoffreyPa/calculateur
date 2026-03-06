import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { BikeCard } from './BikeCard';
import { useCalculatorStore } from '../../stores/calculatorStore';

interface CatalogBike {
  id: string;
  name: string;
  brand: { name: string };
  category: { name: string; slug: string };
  displayPrice: number;
  shortDescription?: string | null;
  imageUrl?: string | null;
  isFeatured: boolean;
  isNew: boolean;
  motorPower?: number | null;
  batteryCapacity?: number | null;
  range?: number | null;
  weight?: number | null;
}

interface CatalogGridProps {
  bikes: CatalogBike[];
  title?: string;
}

export function CatalogGrid({ bikes, title = 'Catalogue' }: CatalogGridProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { bikePriceTTC, selectedBikeName, setSelectedBike } = useCalculatorStore();

  const categories = ['all', ...Array.from(new Set(bikes.map((b) => b.category.slug)))];

  const filtered = bikes.filter((b) => {
    const matchSearch =
      !search ||
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.brand.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'all' || b.category.slug === activeCategory;
    return matchSearch && matchCategory;
  });

  const handleSelect = (bike: CatalogBike) => {
    setSelectedBike(bike.displayPrice, bike.name);
    // Scroll to calculator
    setTimeout(() => {
      document.getElementById('calculator-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <section id="catalog-section" className="py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un vélo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 w-64"
          />
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${
              activeCategory === cat
                ? 'text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={
              activeCategory === cat
                ? { backgroundColor: 'var(--color-primary)' }
                : undefined
            }
          >
            {cat === 'all' ? 'Tous' : cat.replace('-', ' ')}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🚲</div>
          <p>Aucun vélo trouvé</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
              onSelect={handleSelect}
              isSelected={selectedBikeName === bike.name && bikePriceTTC === bike.displayPrice}
            />
          ))}
        </div>
      )}
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Battery, Gauge, Weight } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../lib/formatters';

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

interface BikeCardProps {
  bike: CatalogBike;
  onSelect: (bike: CatalogBike) => void;
  isSelected?: boolean;
}

export function BikeCard({ bike, onSelect, isSelected }: BikeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(bike)}
      className={`bg-white rounded-xl border-2 cursor-pointer transition-colors overflow-hidden ${
        isSelected
          ? 'border-[var(--color-primary)] shadow-lg'
          : 'border-gray-100 hover:border-[var(--color-primary)]/30'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 flex items-center justify-center">
        {bike.imageUrl ? (
          <img
            src={bike.imageUrl}
            alt={bike.name}
            className="object-contain w-full h-full p-4"
            loading="lazy"
          />
        ) : (
          <div className="text-gray-300 text-6xl">🚲</div>
        )}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {bike.isFeatured && <Badge variant="blue">Vedette</Badge>}
          {bike.isNew && <Badge variant="green">Nouveau</Badge>}
        </div>
        {isSelected && (
          <div
            className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            ✓
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">
          {bike.brand.name} · {bike.category.name}
        </div>
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">{bike.name}</h3>
        {bike.shortDescription && (
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{bike.shortDescription}</p>
        )}

        {/* Specs */}
        <div className="grid grid-cols-2 gap-1.5 mb-3">
          {bike.motorPower && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Zap className="w-3 h-3" style={{ color: 'var(--color-accent)' }} />
              <span>{bike.motorPower}W</span>
            </div>
          )}
          {bike.batteryCapacity && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Battery className="w-3 h-3 text-emerald-500" />
              <span>{bike.batteryCapacity} Wh</span>
            </div>
          )}
          {bike.range && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Gauge className="w-3 h-3 text-blue-500" />
              <span>~{bike.range} km</span>
            </div>
          )}
          {bike.weight && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Weight className="w-3 h-3 text-purple-500" />
              <span>{bike.weight} kg</span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-[var(--color-primary)] price">
              {formatCurrency(bike.displayPrice)}
            </div>
            <div className="text-xs text-gray-400">TTC</div>
          </div>
          <button
            className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
            style={{
              backgroundColor: isSelected ? 'var(--color-primary)' : '#EFF6FF',
              color: isSelected ? 'white' : 'var(--color-primary)',
            }}
          >
            {isSelected ? 'Sélectionné' : 'Choisir'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

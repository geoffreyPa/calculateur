import React from 'react';
import { motion } from 'framer-motion';
import { Bike, Heart, Leaf, Activity, Star, Shield, Zap, Clock, Mail, Users, Truck, Wrench, Lock, Mountain } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  bike: Bike, heart: Heart, leaf: Leaf, activity: Activity,
  star: Star, shield: Shield, zap: Zap, clock: Clock,
  mail: Mail, users: Users, truck: Truck, wrench: Wrench,
  lock: Lock, mountain: Mountain,
};

export function AdvantagesSection() {
  const { config } = useClientStore();

  if (!config?.showAdvantages || !config.advantages?.length) return null;

  return (
    <section id="advantages-section" className="py-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Vos avantages</h2>
      <p className="text-gray-500 mb-8">Pourquoi choisir le leasing vélo pour votre entreprise</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {config.advantages.map((adv, i) => {
          const Icon = ICON_MAP[adv.icon ?? 'star'] ?? Star;
          return (
            <motion.div
              key={adv.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: 'var(--color-primary)', opacity: 0.9 }}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{adv.title}</h3>
              {adv.description && (
                <p className="text-sm text-gray-500 leading-relaxed">{adv.description}</p>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

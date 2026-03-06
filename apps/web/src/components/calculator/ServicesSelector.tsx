import React, { useEffect, useState } from 'react';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { publicApi } from '../../lib/api-client';
import { formatCurrency } from '../../lib/formatters';

interface ClientService {
  id: string;
  serviceId: string;
  isEnabled: boolean;
  isPreSelected: boolean;
  customPrice?: number | null;
  service: {
    id: string;
    name: string;
    priceTTC: number;
    description?: string | null;
    icon?: string | null;
  };
}

interface ServicesSelectorProps {
  clientSlug: string;
}

export function ServicesSelector({ clientSlug }: ServicesSelectorProps) {
  const { selectedServices, toggleService } = useCalculatorStore();
  const [services, setServices] = useState<ClientService[]>([]);

  useEffect(() => {
    publicApi.getServices(clientSlug).then((data: ClientService[]) => {
      setServices(data);
      // Pre-select default services
      data
        .filter((cs: ClientService) => cs.isPreSelected)
        .forEach((cs: ClientService) => {
          const svc = {
            id: cs.service.id,
            name: cs.service.name,
            priceTTC: cs.customPrice ?? cs.service.priceTTC,
          };
          if (!selectedServices.find((s) => s.id === svc.id)) {
            toggleService(svc);
          }
        });
    });
  }, [clientSlug]);

  if (services.length === 0) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Services optionnels</h3>
      <div className="space-y-2">
        {services.map((cs) => {
          const price = cs.customPrice ?? cs.service.priceTTC;
          const isSelected = selectedServices.some((s) => s.id === cs.service.id);

          return (
            <label
              key={cs.id}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
                  : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() =>
                  toggleService({ id: cs.service.id, name: cs.service.name, priceTTC: price })
                }
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                    : 'border-gray-300'
                }`}
              >
                {isSelected && (
                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-gray-900">{cs.service.name}</div>
                {cs.service.description && (
                  <div className="text-xs text-gray-500 truncate">{cs.service.description}</div>
                )}
              </div>
              <span className="text-sm font-semibold text-gray-700 price">
                +{formatCurrency(price)}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

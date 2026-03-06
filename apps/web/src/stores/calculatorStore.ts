import { create } from 'zustand';

interface SelectedService {
  id: string;
  name: string;
  priceTTC: number;
}

interface CalculatorStore {
  bikePriceTTC: number;
  selectedBikeName: string | null;
  selectedServices: SelectedService[];
  leaseDuration: number;
  employerContribution: number;
  fmdMonthly: number;
  activeFinancingMethod: 'salary_conversion' | 'ticket_resto' | 'fmd';

  setBikePrice: (price: number, bikeName?: string) => void;
  setSelectedBike: (price: number, name: string) => void;
  toggleService: (service: SelectedService) => void;
  setLeaseDuration: (duration: number) => void;
  setEmployerContribution: (amount: number) => void;
  setFmdMonthly: (amount: number) => void;
  setActiveFinancingMethod: (method: 'salary_conversion' | 'ticket_resto' | 'fmd') => void;
  reset: () => void;
}

const DEFAULT_STATE = {
  bikePriceTTC: 2500,
  selectedBikeName: null,
  selectedServices: [] as SelectedService[],
  leaseDuration: 36,
  employerContribution: 0,
  fmdMonthly: 0,
  activeFinancingMethod: 'salary_conversion' as const,
};

export const useCalculatorStore = create<CalculatorStore>((set) => ({
  ...DEFAULT_STATE,

  setBikePrice: (price, bikeName) =>
    set({ bikePriceTTC: price, selectedBikeName: bikeName ?? null }),

  setSelectedBike: (price, name) => set({ bikePriceTTC: price, selectedBikeName: name }),

  toggleService: (service) =>
    set((state) => {
      const exists = state.selectedServices.find((s) => s.id === service.id);
      return {
        selectedServices: exists
          ? state.selectedServices.filter((s) => s.id !== service.id)
          : [...state.selectedServices, service],
      };
    }),

  setLeaseDuration: (duration) => set({ leaseDuration: duration }),
  setEmployerContribution: (amount) => set({ employerContribution: amount }),
  setFmdMonthly: (amount) => set({ fmdMonthly: amount }),
  setActiveFinancingMethod: (method) => set({ activeFinancingMethod: method }),
  reset: () => set(DEFAULT_STATE),
}));

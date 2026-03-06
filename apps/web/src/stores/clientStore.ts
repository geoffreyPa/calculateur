import { create } from 'zustand';

interface ClientConfig {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
  logoUrl?: string | null;
  faviconUrl?: string | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: string;
  borderRadius: string;
  customCSS?: string | null;
  headerTitle: string;
  headerSubtitle: string;
  catalogTitle: string;
  welcomeMessage?: string | null;
  footerText?: string | null;
  contactEmail?: string | null;
  showCatalog: boolean;
  showAdvantages: boolean;
  showComparison: boolean;
  showPoweredBy: boolean;
  showPdfExport: boolean;
  showContactForm: boolean;
  allowEmbed: boolean;
  allowedDomains: string[];
  calculatorConfig: Record<string, unknown>;
  advantages: Array<{ id: string; title: string; description?: string | null; icon?: string | null; sortOrder: number }>;
}

interface ClientStore {
  config: ClientConfig | null;
  loading: boolean;
  error: string | null;
  setConfig: (config: ClientConfig) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useClientStore = create<ClientStore>((set) => ({
  config: null,
  loading: false,
  error: null,
  setConfig: (config) => set({ config }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

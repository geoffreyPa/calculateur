import { useState, useEffect } from 'react';
import { publicApi } from '../lib/api-client';

interface CatalogBike {
  id: string;
  name: string;
  slug: string;
  brand: { id: string; name: string };
  category: { id: string; name: string; slug: string };
  priceTTC: number;
  displayPrice: number;
  customPrice?: number | null;
  shortDescription?: string | null;
  imageUrl?: string | null;
  isFeatured: boolean;
  isNew: boolean;
  motorBrand?: string | null;
  motorPower?: number | null;
  batteryCapacity?: number | null;
  range?: number | null;
  weight?: number | null;
}

export function useCatalog(slug: string) {
  const [bikes, setBikes] = useState<CatalogBike[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    publicApi
      .getCatalog(slug)
      .then((data) => setBikes(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  return { bikes, loading, error };
}

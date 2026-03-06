import { useEffect } from 'react';
import { publicApi } from '../lib/api-client';
import { useClientStore } from '../stores/clientStore';

export function useClientConfig(slug: string) {
  const { config, loading, error, setConfig, setLoading, setError } = useClientStore();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);

    publicApi
      .getClientConfig(slug)
      .then((data) => {
        setConfig(data);
      })
      .catch((err: Error) => {
        setError(err.message ?? 'Failed to load config');
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { config, loading, error };
}

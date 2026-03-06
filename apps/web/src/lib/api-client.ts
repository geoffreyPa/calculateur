import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Public API
export const publicApi = {
  getClientConfig: (slug: string) => api.get(`/clients/${slug}/public-config`).then((r) => r.data),
  getCatalog: (slug: string) => api.get(`/clients/${slug}/catalog`).then((r) => r.data),
  getServices: (slug: string) => api.get(`/clients/${slug}/services`).then((r) => r.data),
  calculate: (data: unknown) => api.post('/calculator/calculate', data).then((r) => r.data),
  createLead: (data: unknown) => api.post('/leads', data).then((r) => r.data),
  generatePdf: (data: unknown) => api.post('/pdf/quote', data, { responseType: 'blob' }).then((r) => r.data),
  trackEvent: (data: unknown) => api.post('/analytics/event', data).then((r) => r.data),
  createSession: (data: unknown) => api.post('/analytics/session', data).then((r) => r.data),
};

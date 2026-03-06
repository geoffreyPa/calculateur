import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL ?? '';

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${BASE_URL}/api/auth/refresh`, { refreshToken });
          localStorage.setItem('accessToken', data.accessToken);
          localStorage.setItem('refreshToken', data.refreshToken);
          original.headers['Authorization'] = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          localStorage.clear();
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error as Error);
  },
);

export const adminApi = {
  // Auth
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }).then((r) => r.data),
  getMe: () => api.get('/auth/me').then((r) => r.data),

  // Clients
  getClients: () => api.get('/admin/clients').then((r) => r.data),
  getClient: (id: string) => api.get(`/admin/clients/${id}`).then((r) => r.data),
  createClient: (data: unknown) => api.post('/admin/clients', data).then((r) => r.data),
  updateClient: (id: string, data: unknown) => api.put(`/admin/clients/${id}`, data).then((r) => r.data),
  deleteClient: (id: string) => api.delete(`/admin/clients/${id}`).then((r) => r.data),
  duplicateClient: (id: string) => api.post(`/admin/clients/${id}/duplicate`).then((r) => r.data),
  getClientConfig: (id: string) => api.get(`/admin/clients/${id}/config`).then((r) => r.data),
  updateClientConfig: (id: string, data: unknown) => api.put(`/admin/clients/${id}/config`, data).then((r) => r.data),
  getClientBikes: (id: string) => api.get(`/admin/clients/${id}/bikes`).then((r) => r.data),
  updateClientBikes: (id: string, data: unknown) => api.put(`/admin/clients/${id}/bikes`, data).then((r) => r.data),
  getClientServices: (id: string) => api.get(`/admin/clients/${id}/services`).then((r) => r.data),
  updateClientServices: (id: string, data: unknown) => api.put(`/admin/clients/${id}/services`, data).then((r) => r.data),
  getClientAdvantages: (id: string) => api.get(`/admin/clients/${id}/advantages`).then((r) => r.data),
  updateClientAdvantages: (id: string, data: unknown) => api.put(`/admin/clients/${id}/advantages`, data).then((r) => r.data),

  // Bikes
  getBikes: () => api.get('/admin/bikes').then((r) => r.data),
  createBike: (data: unknown) => api.post('/admin/bikes', data).then((r) => r.data),
  updateBike: (id: string, data: unknown) => api.put(`/admin/bikes/${id}`, data).then((r) => r.data),
  deleteBike: (id: string) => api.delete(`/admin/bikes/${id}`).then((r) => r.data),
  getBrands: () => api.get('/admin/brands').then((r) => r.data),
  createBrand: (data: unknown) => api.post('/admin/brands', data).then((r) => r.data),
  updateBrand: (id: string, data: unknown) => api.put(`/admin/brands/${id}`, data).then((r) => r.data),
  deleteBrand: (id: string) => api.delete(`/admin/brands/${id}`).then((r) => r.data),
  getCategories: () => api.get('/admin/categories').then((r) => r.data),
  createCategory: (data: unknown) => api.post('/admin/categories', data).then((r) => r.data),
  updateCategory: (id: string, data: unknown) => api.put(`/admin/categories/${id}`, data).then((r) => r.data),
  deleteCategory: (id: string) => api.delete(`/admin/categories/${id}`).then((r) => r.data),

  // Services
  getServices: () => api.get('/admin/services').then((r) => r.data),
  createService: (data: unknown) => api.post('/admin/services', data).then((r) => r.data),
  updateService: (id: string, data: unknown) => api.put(`/admin/services/${id}`, data).then((r) => r.data),
  deleteService: (id: string) => api.delete(`/admin/services/${id}`).then((r) => r.data),

  // Leads / CRM
  getLeads: (clientId?: string) =>
    api.get('/admin/leads', { params: clientId ? { clientId } : {} }).then((r) => r.data),
  getLead: (id: string) => api.get(`/admin/leads/${id}`).then((r) => r.data),
  updateLead: (id: string, data: unknown) => api.put(`/admin/leads/${id}`, data).then((r) => r.data),
  addLeadInteraction: (id: string, data: unknown) =>
    api.post(`/admin/leads/${id}/interactions`, data).then((r) => r.data),
  exportLeads: (clientId?: string) =>
    api.post('/admin/leads/export', {}, { params: clientId ? { clientId } : {} }).then((r) => r.data),

  // Analytics
  getOverview: (days?: number) =>
    api.get('/admin/analytics/overview', { params: days ? { days } : {} }).then((r) => r.data),
  getClientStats: (id: string, days?: number) =>
    api.get(`/admin/analytics/clients/${id}`, { params: days ? { days } : {} }).then((r) => r.data),

  // Users
  getUsers: () => api.get('/admin/users').then((r) => r.data),
  createUser: (data: unknown) => api.post('/admin/users', data).then((r) => r.data),
  updateUser: (id: string, data: unknown) => api.put(`/admin/users/${id}`, data).then((r) => r.data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`).then((r) => r.data),

  // Media
  uploadMedia: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post('/admin/media/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
};

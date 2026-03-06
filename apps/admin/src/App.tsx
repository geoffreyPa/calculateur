import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AdminLayout } from './components/layout/AdminLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ClientsPage } from './pages/ClientsPage';
import { ClientEditPage } from './pages/ClientEditPage';
import { BikesPage } from './pages/BikesPage';
import { ServicesPage } from './pages/ServicesPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CRMPage } from './pages/CRMPage';
import { UsersPage } from './pages/UsersPage';
import { SettingsPage } from './pages/SettingsPage';
import { useAuthStore } from './stores/authStore';
import { adminApi } from './lib/api';

function AuthInit({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, setUser, logout } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      adminApi.getMe().then(setUser).catch(() => logout());
    }
  }, []);

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.PROD ? '/admin' : ''}>
      <AuthInit>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AdminLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/clients/:id" element={<ClientEditPage />} />
            <Route path="/bikes" element={<BikesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/crm" element={<CRMPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </AuthInit>
    </BrowserRouter>
  );
}

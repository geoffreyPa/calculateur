import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Simulator } from '../components/simulator/Simulator';
import { useClientConfig } from '../hooks/useClientConfig';
import { useTheme } from '../hooks/useTheme';

export function HomePage() {
  const { config, loading } = useClientConfig('naturavelo');
  useTheme(config);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div
          className="w-10 h-10 rounded-full border-4 animate-spin"
          style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Header />
      <main className="flex-1">
        <Simulator slug="naturavelo" />
      </main>
      <Footer />
    </div>
  );
}

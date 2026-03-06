import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Simulator } from '../components/simulator/Simulator';
import { useClientConfig } from '../hooks/useClientConfig';
import { useTheme } from '../hooks/useTheme';

export function ClientPage() {
  const { slug } = useParams<{ slug: string }>();
  const { config, loading, error } = useClientConfig(slug ?? '');
  useTheme(config);

  if (!slug) return <Navigate to="/" replace />;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div
          className="w-10 h-10 rounded-full border-4 animate-spin"
          style={{
            borderColor: 'var(--color-primary)',
            borderTopColor: 'transparent',
          }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🚲</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Page introuvable</h1>
          <p className="text-gray-500">Ce calculateur n'existe pas ou n'est plus disponible.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Header />
      <main className="flex-1">
        <Simulator slug={slug} />
      </main>
      <Footer />
    </div>
  );
}

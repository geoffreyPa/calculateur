import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Simulator } from '../components/simulator/Simulator';
import { useClientConfig } from '../hooks/useClientConfig';
import { useTheme } from '../hooks/useTheme';
import { useEmbed } from '../hooks/useEmbed';

export function EmbedPage() {
  const { slug } = useParams<{ slug: string }>();
  const { config, loading } = useClientConfig(slug ?? '');
  useTheme(config);
  useEmbed();

  if (!slug) return <Navigate to="/" replace />;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div
          className="w-8 h-8 rounded-full border-4 animate-spin"
          style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--color-bg)' }}>
      <Simulator slug={slug} embed />
    </div>
  );
}

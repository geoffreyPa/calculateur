import React from 'react';
import { Settings } from 'lucide-react';

export function SettingsPage() {
  const webUrl = import.meta.env.VITE_WEB_URL ?? 'http://localhost:3000';
  const adminUrl = window.location.origin;

  return (
    <div className="p-6 space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <h2 className="font-semibold text-gray-900 flex items-center gap-2">
          <Settings className="w-4 h-4" /> Configuration système
        </h2>
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">URL Frontend Public</span>
            <a href={webUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-mono text-xs">{webUrl}</a>
          </div>
          <div className="flex justify-between py-2 border-b border-gray-50">
            <span className="text-gray-500">URL Admin</span>
            <span className="font-mono text-xs text-gray-700">{adminUrl}</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-gray-500">Version</span>
            <span className="text-gray-700">1.0.0</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-3">À propos</h2>
        <p className="text-sm text-gray-500">
          VeloCalc SaaS — Plateforme white-label de calculateur de leasing vélo électrique.
          Développé par NaturaVélo.
        </p>
      </div>
    </div>
  );
}

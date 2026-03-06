import React, { useEffect, useState } from 'react';
import { BarChart3, Users, Building2, TrendingUp } from 'lucide-react';
import { adminApi } from '../lib/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatCurrency } from '../lib/utils';

const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function DashboardPage() {
  const [overview, setOverview] = useState<{
    totalSessions: number;
    totalSimulations: number;
    totalLeads: number;
    conversionRate: number;
    topBikes: Array<{ bikeName: string; count: number }>;
    financingMethodBreakdown: Array<{ method: string; count: number }>;
  } | null>(null);
  const [clients, setClients] = useState<Array<{ id: string; name: string; slug: string; _count?: { leads: number } }>>([]);

  useEffect(() => {
    adminApi.getOverview(30).then(setOverview).catch(console.error);
    adminApi.getClients().then(setClients).catch(console.error);
  }, []);

  const stats = [
    { label: 'Sessions', value: overview?.totalSessions ?? 0, icon: Users, color: 'bg-blue-500' },
    { label: 'Simulations', value: overview?.totalSimulations ?? 0, icon: BarChart3, color: 'bg-emerald-500' },
    { label: 'Leads', value: overview?.totalLeads ?? 0, icon: TrendingUp, color: 'bg-amber-500' },
    { label: 'Clients', value: clients.length, icon: Building2, color: 'bg-purple-500' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Vue d'ensemble des 30 derniers jours</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{s.label}</span>
              <div className={`w-9 h-9 ${s.color} rounded-lg flex items-center justify-center`}>
                <s.icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{s.value.toLocaleString('fr-FR')}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top bikes */}
        {overview?.topBikes && overview.topBikes.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Vélos les plus sélectionnés</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={overview.topBikes} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="bikeName" tick={{ fontSize: 11 }} width={130} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563EB" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Financing methods */}
        {overview?.financingMethodBreakdown && overview.financingMethodBreakdown.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Méthodes de financement</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={overview.financingMethodBreakdown}
                  dataKey="count"
                  nameKey="method"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  label={({ method, percent }) =>
                    `${method} ${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {overview.financingMethodBreakdown.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Recent clients */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Clients actifs</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {clients.slice(0, 8).map((client) => (
            <div key={client.id} className="px-5 py-3 flex items-center justify-between">
              <div>
                <div className="font-medium text-sm text-gray-900">{client.name}</div>
                <div className="text-xs text-gray-400">/{client.slug}</div>
              </div>
              <span className="text-xs text-gray-400">
                {client._count?.leads ?? 0} lead{(client._count?.leads ?? 0) !== 1 ? 's' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion rate */}
      {overview && (
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Taux de conversion (simulation → lead)</div>
            <div className="text-3xl font-bold text-gray-900">{overview.conversionRate}%</div>
          </div>
        </div>
      )}
    </div>
  );
}

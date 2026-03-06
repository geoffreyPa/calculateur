import React, { useEffect, useState } from 'react';
import { adminApi } from '../lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function AnalyticsPage() {
  const [overview, setOverview] = useState<{
    totalSessions: number; totalSimulations: number; totalLeads: number; conversionRate: number;
    topBikes: Array<{ bikeName: string; count: number }>;
    financingMethodBreakdown: Array<{ method: string; count: number }>;
    period: number;
  } | null>(null);
  const [days, setDays] = useState(30);

  useEffect(() => {
    adminApi.getOverview(days).then(setOverview).catch(console.error);
  }, [days]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
          {[7, 30, 90].map((d) => (
            <button key={d} onClick={() => setDays(d)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${days === d ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              {d}j
            </button>
          ))}
        </div>
      </div>

      {overview && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Sessions', value: overview.totalSessions, color: 'text-blue-600' },
              { label: 'Simulations', value: overview.totalSimulations, color: 'text-emerald-600' },
              { label: 'Leads', value: overview.totalLeads, color: 'text-amber-600' },
              { label: 'Taux de conversion', value: `${overview.conversionRate}%`, color: 'text-purple-600' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <div className="text-sm text-gray-500 mb-1">{s.label}</div>
                <div className={`text-3xl font-bold ${s.color}`}>{typeof s.value === 'number' ? s.value.toLocaleString('fr-FR') : s.value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {overview.topBikes.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Top vélos sélectionnés</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={overview.topBikes} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12 }} />
                    <YAxis type="category" dataKey="bikeName" tick={{ fontSize: 11 }} width={140} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#2563EB" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {overview.financingMethodBreakdown.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-4">Méthodes de financement</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={overview.financingMethodBreakdown} dataKey="count" nameKey="method" cx="50%" cy="50%" outerRadius={90} label={({ method, percent }) => `${method} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                      {overview.financingMethodBreakdown.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

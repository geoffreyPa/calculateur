import React, { useEffect, useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { adminApi } from '../lib/api';
import { formatDate } from '../lib/utils';

interface Lead {
  id: string; email: string; firstName?: string | null; lastName?: string | null;
  selectedBikeName?: string | null; financingMethod?: string | null;
  monthlyEstimate?: number | null; status: string; createdAt: string;
  client: { name: string; slug: string };
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  new: { label: 'Nouveau', color: 'bg-blue-100 text-blue-700' },
  contacted: { label: 'Contacté', color: 'bg-yellow-100 text-yellow-700' },
  qualified: { label: 'Qualifié', color: 'bg-purple-100 text-purple-700' },
  converted: { label: 'Converti', color: 'bg-emerald-100 text-emerald-700' },
  lost: { label: 'Perdu', color: 'bg-red-100 text-red-700' },
};

export function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Lead | null>(null);

  useEffect(() => {
    adminApi.getLeads().then(setLeads).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await adminApi.updateLead(id, { status });
    setLeads((leads) => leads.map((l) => (l.id === id ? { ...l, status } : l)));
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const handleExport = () => {
    adminApi.exportLeads().then((data) => {
      const csv = [data.headers.join(','), ...data.rows.map((r: string[]) => r.join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'leads.csv'; a.click();
    });
  };

  return (
    <div className="p-6 flex gap-6 h-[calc(100vh-1px)]">
      {/* List */}
      <div className={`flex flex-col space-y-4 ${selected ? 'w-1/2' : 'w-full'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">CRM / Leads</h1>
          <button onClick={handleExport} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-3 py-2 rounded-xl text-sm hover:bg-gray-200 transition-colors">
            <Download className="w-4 h-4" /> Exporter CSV
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex-1 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Contact</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Client</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Statut</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {leads.map((lead) => {
                  const status = STATUS_LABELS[lead.status] ?? { label: lead.status, color: 'bg-gray-100 text-gray-600' };
                  return (
                    <tr key={lead.id} className={`hover:bg-gray-50 cursor-pointer ${selected?.id === lead.id ? 'bg-blue-50' : ''}`} onClick={() => setSelected(lead)}>
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">{lead.firstName} {lead.lastName}</div>
                        <div className="text-xs text-gray-400">{lead.email}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{lead.client.name}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400">{formatDate(lead.createdAt)}</td>
                      <td className="px-4 py-3">
                        <button onClick={(e) => { e.stopPropagation(); setSelected(lead); }} className="p-1 text-gray-400 hover:text-blue-600 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-1/2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 overflow-y-auto space-y-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">{selected.firstName} {selected.lastName}</h2>
              <p className="text-sm text-gray-500">{selected.email}</p>
            </div>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Statut</label>
            <select
              value={selected.status}
              onChange={(e) => updateStatus(selected.id, e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              {Object.entries(STATUS_LABELS).map(([val, { label }]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <Info label="Client" value={selected.client.name} />
            <Info label="Vélo sélectionné" value={selected.selectedBikeName ?? '—'} />
            <Info label="Méthode financement" value={selected.financingMethod ?? '—'} />
            <Info label="Mensualité estimée" value={selected.monthlyEstimate ? `${selected.monthlyEstimate.toFixed(2)} €` : '—'} />
            <Info label="Date" value={formatDate(selected.createdAt)} />
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-gray-400 font-medium mb-0.5">{label}</div>
      <div className="text-gray-900">{value}</div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { adminApi } from '../lib/api';

interface Service {
  id: string; name: string; priceTTC: number; description?: string | null;
  icon?: string | null; isMandatory: boolean; isActive: boolean;
}

export function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', priceTTC: 0, description: '', icon: '', isMandatory: false });

  const load = () => { setLoading(true); adminApi.getServices().then(setServices).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (editId) await adminApi.updateService(editId, form);
    else await adminApi.createService(form);
    setShowForm(false); setEditId(null);
    setForm({ name: '', priceTTC: 0, description: '', icon: '', isMandatory: false });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce service ?')) return;
    await adminApi.deleteService(id); load();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Ajouter
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-semibold">{editId ? 'Modifier' : 'Nouveau service'}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Nom</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="label">Prix TTC (€)</label><input type="number" className="input" value={form.priceTTC} onChange={(e) => setForm({ ...form, priceTTC: Number(e.target.value) })} /></div>
            <div><label className="label">Description</label><input className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><label className="label">Icône</label><input className="input" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="truck, wrench..." /></div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isMandatory} onChange={(e) => setForm({ ...form, isMandatory: e.target.checked })} className="w-4 h-4 accent-blue-600" />
            <span className="text-sm">Service obligatoire</span>
          </label>
          <div className="flex gap-2">
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Enregistrer</button>
            <button onClick={() => { setShowForm(false); setEditId(null); }} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm">Annuler</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Service</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Prix TTC</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Type</th>
              <th className="px-5 py-3" />
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4"><div className="font-medium text-gray-900">{s.name}</div>{s.description && <div className="text-xs text-gray-400">{s.description}</div>}</td>
                  <td className="px-5 py-4 font-semibold">{s.priceTTC} €</td>
                  <td className="px-5 py-4">{s.isMandatory ? <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Obligatoire</span> : <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Optionnel</span>}</td>
                  <td className="px-5 py-4"><div className="flex gap-1 justify-end">
                    <button onClick={() => { setEditId(s.id); setForm({ name: s.name, priceTTC: s.priceTTC, description: s.description ?? '', icon: s.icon ?? '', isMandatory: s.isMandatory }); setShowForm(true); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(s.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

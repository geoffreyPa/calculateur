import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { adminApi } from '../lib/api';

interface Bike {
  id: string;
  name: string;
  priceTTC: number;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  brand: { name: string };
  category: { name: string };
  range?: number | null;
  motorPower?: number | null;
}

interface Brand { id: string; name: string; }
interface Category { id: string; name: string; }

export function BikesPage() {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editBike, setEditBike] = useState<Bike | null>(null);
  const [form, setForm] = useState({ name: '', brandId: '', categoryId: '', priceTTC: 0, shortDescription: '', range: '', motorPower: '', batteryCapacity: '', weight: '' });

  const load = () => {
    setLoading(true);
    Promise.all([adminApi.getBikes(), adminApi.getBrands(), adminApi.getCategories()])
      .then(([b, br, c]) => { setBikes(b); setBrands(br); setCategories(c); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    const data = { ...form, priceTTC: Number(form.priceTTC), range: form.range ? Number(form.range) : undefined, motorPower: form.motorPower ? Number(form.motorPower) : undefined, batteryCapacity: form.batteryCapacity ? Number(form.batteryCapacity) : undefined, weight: form.weight ? Number(form.weight) : undefined };
    if (editBike) await adminApi.updateBike(editBike.id, data);
    else await adminApi.createBike(data);
    setShowForm(false);
    setEditBike(null);
    setForm({ name: '', brandId: '', categoryId: '', priceTTC: 0, shortDescription: '', range: '', motorPower: '', batteryCapacity: '', weight: '' });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce vélo ?')) return;
    await adminApi.deleteBike(id);
    load();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Catalogue Vélos</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" /> Ajouter un vélo
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">{editBike ? 'Modifier' : 'Nouveau vélo'}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Nom</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="label">Prix TTC (€)</label><input type="number" className="input" value={form.priceTTC} onChange={(e) => setForm({ ...form, priceTTC: Number(e.target.value) })} /></div>
            <div><label className="label">Marque</label><select className="input" value={form.brandId} onChange={(e) => setForm({ ...form, brandId: e.target.value })}><option value="">Choisir...</option>{brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
            <div><label className="label">Catégorie</label><select className="input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}><option value="">Choisir...</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            <div><label className="label">Puissance moteur (W)</label><input type="number" className="input" value={form.motorPower} onChange={(e) => setForm({ ...form, motorPower: e.target.value })} /></div>
            <div><label className="label">Autonomie (km)</label><input type="number" className="input" value={form.range} onChange={(e) => setForm({ ...form, range: e.target.value })} /></div>
            <div><label className="label">Batterie (Wh)</label><input type="number" className="input" value={form.batteryCapacity} onChange={(e) => setForm({ ...form, batteryCapacity: e.target.value })} /></div>
            <div><label className="label">Poids (kg)</label><input type="number" className="input" value={form.weight} onChange={(e) => setForm({ ...form, weight: e.target.value })} /></div>
            <div className="col-span-2"><label className="label">Description courte</label><input className="input" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} /></div>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Enregistrer</button>
            <button onClick={() => { setShowForm(false); setEditBike(null); }} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm">Annuler</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Vélo</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Prix TTC</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Catégorie</th>
              <th className="px-5 py-3" />
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {bikes.map((bike) => (
                <tr key={bike.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="font-medium text-gray-900">{bike.name}</div>
                    <div className="text-xs text-gray-400">{bike.brand.name} {bike.motorPower ? `· ${bike.motorPower}W` : ''} {bike.range ? `· ${bike.range}km` : ''}</div>
                  </td>
                  <td className="px-5 py-4 font-semibold">{bike.priceTTC.toLocaleString('fr-FR')} €</td>
                  <td className="px-5 py-4 text-gray-500">{bike.category.name}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1 justify-end">
                      <button onClick={() => { setEditBike(bike); setForm({ name: bike.name, brandId: bike.brand.name, categoryId: bike.category.name, priceTTC: bike.priceTTC, shortDescription: '', range: String(bike.range ?? ''), motorPower: String(bike.motorPower ?? ''), batteryCapacity: '', weight: '' }); setShowForm(true); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(bike.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

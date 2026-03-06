import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { adminApi } from '../lib/api';
import { formatDate } from '../lib/utils';

interface User {
  id: string; email: string; firstName?: string | null; lastName?: string | null;
  role: string; isActive: boolean; lastLoginAt?: string | null; createdAt: string;
}

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '', role: 'admin', isActive: true });

  const load = () => { setLoading(true); adminApi.getUsers().then(setUsers).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (editId) await adminApi.updateUser(editId, form);
    else await adminApi.createUser(form);
    setShowForm(false); setEditId(null);
    setForm({ email: '', password: '', firstName: '', lastName: '', role: 'admin', isActive: true });
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    await adminApi.deleteUser(id); load();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Ajouter
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 className="font-semibold">{editId ? 'Modifier' : 'Nouvel utilisateur'}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Email</label><input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label className="label">Mot de passe{editId ? ' (laisser vide pour ne pas modifier)' : ''}</label><input type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
            <div><label className="label">Prénom</label><input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>
            <div><label className="label">Nom</label><input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></div>
            <div><label className="label">Rôle</label><select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="admin">Admin</option><option value="superadmin">Super Admin</option><option value="viewer">Lecteur</option></select></div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 accent-blue-600" /><span className="text-sm">Compte actif</span></label>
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
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Utilisateur</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Rôle</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Dernière connexion</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase">Statut</th>
              <th className="px-5 py-3" />
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4"><div className="font-medium text-gray-900">{user.firstName} {user.lastName}</div><div className="text-xs text-gray-400">{user.email}</div></td>
                  <td className="px-5 py-4 capitalize text-gray-600">{user.role}</td>
                  <td className="px-5 py-4 text-xs text-gray-400">{user.lastLoginAt ? formatDate(user.lastLoginAt) : '—'}</td>
                  <td className="px-5 py-4"><span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{user.isActive ? 'Actif' : 'Inactif'}</span></td>
                  <td className="px-5 py-4"><div className="flex gap-1 justify-end">
                    <button onClick={() => { setEditId(user.id); setForm({ email: user.email, password: '', firstName: user.firstName ?? '', lastName: user.lastName ?? '', role: user.role, isActive: user.isActive }); setShowForm(true); }} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(user.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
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

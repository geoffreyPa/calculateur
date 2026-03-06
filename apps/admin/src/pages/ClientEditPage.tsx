import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Code2, Eye } from 'lucide-react';
import { adminApi } from '../lib/api';

const TABS = ['Identité & Branding', 'Catalogue', 'Services', 'Configuration', 'Embed', 'CRM'];

export function ClientEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [activeTab, setActiveTab] = useState(0);
  const [saving, setSaving] = useState(false);
  const [client, setClient] = useState<Record<string, unknown>>({
    name: '',
    slug: '',
    isActive: true,
    primaryColor: '#2563EB',
    secondaryColor: '#10B981',
    accentColor: '#F59E0B',
    backgroundColor: '#F9FAFB',
    fontFamily: 'Inter',
    borderRadius: '12px',
    headerTitle: 'Calculateur de Leasing Vélo Électrique',
    headerSubtitle: 'Estimez le coût pour votre entreprise',
    catalogTitle: 'Aperçu de notre catalogue',
    showCatalog: true,
    showAdvantages: true,
    showComparison: true,
    showPoweredBy: true,
    showPdfExport: true,
    showContactForm: false,
    allowEmbed: true,
    allowedDomains: [],
  });

  const [allBikes, setAllBikes] = useState<Array<{ id: string; name: string; priceTTC: number; brand: { name: string } }>>([]);
  const [clientBikes, setClientBikes] = useState<string[]>([]);
  const [allServices, setAllServices] = useState<Array<{ id: string; name: string; priceTTC: number }>>([]);
  const [clientServices, setClientServices] = useState<string[]>([]);
  const [calcConfig, setCalcConfig] = useState<Record<string, unknown>>({});

  useEffect(() => {
    adminApi.getBikes().then(setAllBikes).catch(console.error);
    adminApi.getServices().then(setAllServices).catch(console.error);

    if (!isNew && id) {
      adminApi.getClient(id).then((data) => {
        setClient(data);
      }).catch(console.error);
      adminApi.getClientBikes(id).then((data: Array<{ bikeId: string }>) => {
        setClientBikes(data.map((cb) => cb.bikeId));
      }).catch(console.error);
      adminApi.getClientServices(id).then((data: Array<{ serviceId: string }>) => {
        setClientServices(data.map((cs) => cs.serviceId));
      }).catch(console.error);
      adminApi.getClientConfig(id).then(setCalcConfig).catch(console.error);
    }
  }, [id, isNew]);

  const handleSave = async () => {
    setSaving(true);
    try {
      let savedId = id;
      if (isNew) {
        const created = await adminApi.createClient(client);
        savedId = created.id;
      } else {
        await adminApi.updateClient(id!, client);
      }

      if (savedId && savedId !== 'new') {
        await adminApi.updateClientBikes(savedId, {
          bikes: clientBikes.map((bikeId) => ({ bikeId })),
        });
        await adminApi.updateClientServices(savedId, {
          services: clientServices.map((serviceId) => ({ serviceId, isEnabled: true })),
        });
        if (!isNew) {
          await adminApi.updateClientConfig(savedId, calcConfig);
        }
      }

      navigate('/clients');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const webUrl = import.meta.env.VITE_WEB_URL ?? 'http://localhost:3000';
  const embedUrl = `${webUrl}/embed/${client['slug']}`;
  const iframeCode = `<iframe\n  src="${embedUrl}"\n  width="100%"\n  height="900"\n  frameborder="0"\n  style="border: none; border-radius: 12px;"\n></iframe>`;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/clients')}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'Nouveau client' : (client['name'] as string) || 'Modifier le client'}
          </h1>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Enregistrement...' : 'Enregistrer'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl overflow-x-auto">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 min-w-max px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === i ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

        {/* Tab 0: Identité & Branding */}
        {activeTab === 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Nom du client" required>
                <input
                  type="text"
                  value={(client['name'] as string) ?? ''}
                  onChange={(e) => setClient({ ...client, name: e.target.value })}
                  className="input"
                  placeholder="SNCF"
                />
              </Field>
              <Field label="Slug URL" required>
                <input
                  type="text"
                  value={(client['slug'] as string) ?? ''}
                  onChange={(e) => setClient({ ...client, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                  className="input font-mono"
                  placeholder="sncf"
                />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Couleur primaire">
                <div className="flex gap-2">
                  <input type="color" value={(client['primaryColor'] as string) ?? '#2563EB'} onChange={(e) => setClient({ ...client, primaryColor: e.target.value })} className="w-10 h-10 rounded cursor-pointer border border-gray-200" />
                  <input type="text" value={(client['primaryColor'] as string) ?? ''} onChange={(e) => setClient({ ...client, primaryColor: e.target.value })} className="input flex-1 font-mono text-sm" />
                </div>
              </Field>
              <Field label="Couleur secondaire">
                <div className="flex gap-2">
                  <input type="color" value={(client['secondaryColor'] as string) ?? '#10B981'} onChange={(e) => setClient({ ...client, secondaryColor: e.target.value })} className="w-10 h-10 rounded cursor-pointer border border-gray-200" />
                  <input type="text" value={(client['secondaryColor'] as string) ?? ''} onChange={(e) => setClient({ ...client, secondaryColor: e.target.value })} className="input flex-1 font-mono text-sm" />
                </div>
              </Field>
            </div>

            <Field label="Titre du header">
              <input type="text" value={(client['headerTitle'] as string) ?? ''} onChange={(e) => setClient({ ...client, headerTitle: e.target.value })} className="input" />
            </Field>
            <Field label="Sous-titre du header">
              <input type="text" value={(client['headerSubtitle'] as string) ?? ''} onChange={(e) => setClient({ ...client, headerSubtitle: e.target.value })} className="input" />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="URL du logo">
                <input type="text" value={(client['logoUrl'] as string) ?? ''} onChange={(e) => setClient({ ...client, logoUrl: e.target.value })} className="input" placeholder="https://..." />
              </Field>
              <Field label="Email de contact">
                <input type="email" value={(client['contactEmail'] as string) ?? ''} onChange={(e) => setClient({ ...client, contactEmail: e.target.value })} className="input" placeholder="contact@client.fr" />
              </Field>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(['showCatalog', 'showAdvantages', 'showComparison', 'showPoweredBy', 'showPdfExport', 'showContactForm'] as const).map((key) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(client[key] as boolean) ?? false}
                    onChange={(e) => setClient({ ...client, [key]: e.target.checked })}
                    className="w-4 h-4 rounded accent-blue-600"
                  />
                  <span className="text-sm text-gray-700 capitalize">{key.replace('show', 'Afficher ')}</span>
                </label>
              ))}
            </div>

            {/* Preview */}
            <div className="mt-6 rounded-xl overflow-hidden border-2 border-dashed border-gray-200">
              <div
                className="py-10 text-center"
                style={{ backgroundColor: (client['primaryColor'] as string) ?? '#2563EB' }}
              >
                {client['logoUrl'] ? (
                  <img src={client['logoUrl'] as string} alt="Logo" className="h-12 object-contain mx-auto mb-4 brightness-0 invert" />
                ) : (
                  <div className="text-white text-4xl mb-2">🚲</div>
                )}
                <h3 className="text-white font-bold text-xl">
                  {(client['headerTitle'] as string) || 'Titre du header'}
                </h3>
                <p className="text-white/80 text-sm mt-1">
                  {(client['headerSubtitle'] as string) || 'Sous-titre'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: Catalogue */}
        {activeTab === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">Vélos disponibles pour ce client</h3>
              <div className="text-sm text-gray-500">{clientBikes.length}/{allBikes.length} sélectionnés</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
              {allBikes.map((bike) => (
                <label key={bike.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${clientBikes.includes(bike.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                  <input
                    type="checkbox"
                    checked={clientBikes.includes(bike.id)}
                    onChange={(e) => setClientBikes(e.target.checked ? [...clientBikes, bike.id] : clientBikes.filter((id) => id !== bike.id))}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">{bike.name}</div>
                    <div className="text-xs text-gray-500">{bike.brand.name} · {bike.priceTTC.toLocaleString('fr-FR')} €</div>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => setClientBikes(allBikes.map((b) => b.id))} className="text-xs text-blue-600 hover:underline">Tout sélectionner</button>
              <span className="text-gray-300">·</span>
              <button onClick={() => setClientBikes([])} className="text-xs text-gray-500 hover:underline">Tout désélectionner</button>
            </div>
          </div>
        )}

        {/* Tab 2: Services */}
        {activeTab === 2 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 mb-4">Services disponibles pour ce client</h3>
            {allServices.map((service) => (
              <label key={service.id} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${clientServices.includes(service.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-100'}`}>
                <input
                  type="checkbox"
                  checked={clientServices.includes(service.id)}
                  onChange={(e) => setClientServices(e.target.checked ? [...clientServices, service.id] : clientServices.filter((id) => id !== service.id))}
                  className="w-4 h-4 accent-blue-600"
                />
                <div className="flex-1">
                  <div className="font-medium text-sm text-gray-900">{service.name}</div>
                </div>
                <span className="text-sm font-semibold text-gray-700">{service.priceTTC} €</span>
              </label>
            ))}
          </div>
        )}

        {/* Tab 3: Configuration calcul */}
        {activeTab === 3 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Paramètres du calculateur</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'leaseDurationMonths', label: 'Durée défaut (mois)', type: 'number' },
                { key: 'tvaRate', label: 'Taux TVA (%)', type: 'number' },
                { key: 'socialChargesRate', label: 'Charges sociales (%)', type: 'number' },
                { key: 'incomeTaxRate', label: "Taux d'imposition (%)", type: 'number' },
                { key: 'insuranceMonthlyRate', label: 'Assurance mensuelle (€)', type: 'number' },
                { key: 'defaultEmployerContribution', label: 'Participation employeur défaut (€)', type: 'number' },
                { key: 'maxEmployerContribution', label: 'Participation employeur max (€)', type: 'number' },
                { key: 'fmdMaxMonthly', label: 'FMD max mensuel (€)', type: 'number' },
                { key: 'residualValuePercent', label: 'Valeur résiduelle (%)', type: 'number' },
                { key: 'classicMaintenanceYearly', label: 'Entretien annuel classique (€)', type: 'number' },
              ].map(({ key, label }) => (
                <Field key={key} label={label}>
                  <input
                    type="number"
                    value={(calcConfig[key] as number) ?? ''}
                    onChange={(e) => setCalcConfig({ ...calcConfig, [key]: parseFloat(e.target.value) })}
                    className="input"
                    step="0.1"
                  />
                </Field>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Embed */}
        {activeTab === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Code d'intégration iframe</h3>
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 rounded-xl p-4 text-sm font-mono overflow-x-auto">
                  {iframeCode}
                </pre>
                <button
                  onClick={() => navigator.clipboard.writeText(iframeCode)}
                  className="absolute top-3 right-3 bg-gray-700 hover:bg-gray-600 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                >
                  <Code2 className="w-3 h-3" />
                  Copier
                </button>
              </div>
            </div>

            <Field label="Domaines autorisés (séparés par virgule)">
              <input
                type="text"
                value={((client['allowedDomains'] as string[]) ?? []).join(', ')}
                onChange={(e) => setClient({ ...client, allowedDomains: e.target.value.split(',').map((d) => d.trim()).filter(Boolean) })}
                className="input"
                placeholder="intranet.sncf.fr, sncf.fr"
              />
            </Field>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Aperçu iframe
              </h3>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-3">URL : {embedUrl}</p>
                <a
                  href={embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm hover:underline"
                >
                  Ouvrir en plein écran →
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: CRM */}
        {activeTab === 5 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">CRM & Notifications</h3>
            <Field label="Email de contact leads">
              <input type="email" value={(client['contactEmail'] as string) ?? ''} onChange={(e) => setClient({ ...client, contactEmail: e.target.value })} className="input" placeholder="contact@client.fr" />
            </Field>
            <Field label="URL Webhook (POST sur nouveau lead)">
              <input type="url" value={(client['webhookUrl'] as string) ?? ''} onChange={(e) => setClient({ ...client, webhookUrl: e.target.value })} className="input" placeholder="https://hooks.zapier.com/..." />
            </Field>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

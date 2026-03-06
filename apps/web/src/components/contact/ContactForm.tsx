import React, { useState } from 'react';
import { CheckCircle, Send, Loader2 } from 'lucide-react';
import { useClientStore } from '../../stores/clientStore';
import { useCalculatorStore } from '../../stores/calculatorStore';
import { useCalculator } from '../../hooks/useCalculator';
import { publicApi } from '../../lib/api-client';
import { formatCurrency } from '../../lib/formatters';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
}

export function ContactForm() {
  const { config } = useClientStore();
  const { bikePriceTTC, selectedBikeName, activeFinancingMethod } = useCalculatorStore();
  const result = useCalculator();

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    jobTitle: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!config?.showContactForm) return null;

  const compKey =
    activeFinancingMethod === 'salary_conversion' ? 'salaryConversion' : activeFinancingMethod;

  const employeeCostPerMonth = result
    ? activeFinancingMethod === 'salary_conversion'
      ? result.salaryConversion.employeeCostNet
      : activeFinancingMethod === 'ticket_resto'
      ? result.ticketResto.employeeCost
      : result.fmd.employeeCost
    : null;

  const savings = result?.comparison[compKey as keyof typeof result.comparison]?.savings ?? 0;

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.firstName || !form.lastName) return;

    setLoading(true);
    setError(null);

    try {
      await publicApi.createLead({
        clientId: config.id,
        email: form.email,
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone || undefined,
        jobTitle: form.jobTitle || undefined,
        selectedBikeName: selectedBikeName ?? undefined,
        selectedBikePrice: bikePriceTTC > 0 ? bikePriceTTC : undefined,
        financingMethod: activeFinancingMethod,
        monthlyEstimate: employeeCostPerMonth ?? undefined,
        totalSavings: savings > 0 ? savings : undefined,
        source: 'simulator',
      });
      setSubmitted(true);
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="contact-section" className="py-10">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Demande envoyée !</h2>
          <p className="text-gray-500">
            Votre responsable RSE va vous contacter pour finaliser votre dossier de leasing vélo.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-section" className="py-10">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Je suis intéressé(e)</h2>
        <p className="text-gray-500 mb-6">
          Partagez vos coordonnées et votre responsable RSE vous contactera pour monter votre dossier.
        </p>

        {/* Simulation summary */}
        {result && (
          <div
            className="rounded-xl p-4 mb-6 flex flex-col sm:flex-row gap-4 text-sm"
            style={{ backgroundColor: 'var(--color-primary)', opacity: 0.9 }}
          >
            <div className="text-white">
              <div className="font-semibold text-white/80 text-xs uppercase tracking-wide mb-1">
                Vélo sélectionné
              </div>
              <div className="font-bold">
                {selectedBikeName ?? 'Vélo personnalisé'} — {formatCurrency(bikePriceTTC)}
              </div>
            </div>
            {employeeCostPerMonth !== null && (
              <div className="text-white sm:border-l sm:border-white/20 sm:pl-4">
                <div className="font-semibold text-white/80 text-xs uppercase tracking-wide mb-1">
                  Votre coût estimé
                </div>
                <div className="font-bold">{formatCurrency(employeeCostPerMonth)}/mois</div>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Prénom <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={handleChange('firstName')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                placeholder="Marie"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={handleChange('lastName')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                placeholder="Dupont"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email professionnel <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={handleChange('email')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                placeholder="marie.dupont@entreprise.fr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={handleChange('phone')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                placeholder="06 12 34 56 78"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Poste / Intitulé de fonction</label>
              <input
                type="text"
                value={form.jobTitle}
                onChange={handleChange('jobTitle')}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
                placeholder="Ingénieur, Développeur, Chargé de projet..."
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-medium text-sm transition-opacity disabled:opacity-60"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            {loading ? 'Envoi en cours...' : 'Envoyer ma demande'}
          </button>

          <p className="text-xs text-gray-400 text-center">
            Vos données sont transmises uniquement à votre responsable RSE et à NaturaVélo.
          </p>
        </form>
      </div>
    </section>
  );
}

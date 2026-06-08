import { useState } from 'react';
import { Plus, Search, Download, Eye, CreditCard, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { versements as initialVersements } from '../data/mockData';

const statutColors: Record<string, string> = {
  en_attente: 'bg-yellow-100 text-yellow-700',
  recu: 'bg-green-100 text-green-700',
  en_retard: 'bg-red-100 text-red-700',
  contentieux: 'bg-purple-100 text-purple-700',
};
const statutLabels: Record<string, string> = {
  en_attente: 'En attente', recu: 'Reçu/Payé', en_retard: 'En retard', contentieux: 'Contentieux',
};

const formatEuro = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

export default function Versements() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('tous');
  const [filterStatut, setFilterStatut] = useState('tous');

  const filtered = initialVersements.filter(v => {
    const matchSearch = v.tiers.toLowerCase().includes(search.toLowerCase()) ||
      v.facture_ref.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'tous' || v.type === filterType;
    const matchStatut = filterStatut === 'tous' || v.statut === filterStatut;
    return matchSearch && matchType && matchStatut;
  });

  const totalEncaissements = filtered.filter(v => v.type === 'encaissement' && v.statut === 'recu').reduce((s, v) => s + v.montant, 0);
  const totalPaiements = filtered.filter(v => v.type === 'paiement' && v.statut === 'recu').reduce((s, v) => s + v.montant, 0);
  const enAttente = filtered.filter(v => v.statut === 'en_attente').reduce((s, v) => s + v.montant, 0);
  const enRetard = filtered.filter(v => v.statut === 'en_retard').reduce((s, v) => s + v.montant, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Versements & Suivi des paiements</h2>
          <p className="text-sm text-gray-500">{filtered.length} mouvement(s)</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Download className="w-4 h-4" /> Export expert-comptable
          </button>
          <button className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54]">
            <Plus className="w-4 h-4" /> Enregistrer versement
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <ArrowDownCircle className="w-4 h-4 text-green-600" />
            <p className="text-xs text-gray-500">Encaissés</p>
          </div>
          <p className="text-xl font-bold text-green-700">{formatEuro(totalEncaissements)}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <ArrowUpCircle className="w-4 h-4 text-red-500" />
            <p className="text-xs text-gray-500">Payés</p>
          </div>
          <p className="text-xl font-bold text-red-600">{formatEuro(totalPaiements)}</p>
        </div>
        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200 shadow-sm">
          <p className="text-xs text-gray-500 mb-2">En attente</p>
          <p className="text-xl font-bold text-yellow-700">{formatEuro(enAttente)}</p>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border border-red-200 shadow-sm">
          <p className="text-xs text-gray-500 mb-2">En retard</p>
          <p className="text-xl font-bold text-red-700">{formatEuro(enRetard)}</p>
        </div>
      </div>

      {/* Alerte relances */}
      {enRetard > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-red-800 text-sm">⚠️ Paiement(s) en retard détecté(s)</p>
            <p className="text-xs text-red-600 mt-0.5">Montant total: {formatEuro(enRetard)} — Relances automatiques disponibles</p>
          </div>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700">
            Envoyer relances
          </button>
        </div>
      )}

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par tiers, référence..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="tous">Tous types</option>
          <option value="encaissement">Encaissements</option>
          <option value="paiement">Paiements</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
          <option value="tous">Tous statuts</option>
          <option value="en_attente">En attente</option>
          <option value="recu">Reçu/Payé</option>
          <option value="en_retard">En retard</option>
          <option value="contentieux">Contentieux</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Type</th>
                <th className="text-left px-4 py-3 font-semibold">Tiers</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Référence</th>
                <th className="text-right px-4 py-3 font-semibold">Montant</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Date</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Mode</th>
                <th className="text-center px-4 py-3 font-semibold">Statut</th>
                <th className="text-center px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((v) => (
                <tr key={v.id} className={`text-sm hover:bg-gray-50 ${v.statut === 'en_retard' ? 'bg-red-50/30' : ''}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {v.type === 'encaissement' ? (
                        <ArrowDownCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowUpCircle className="w-4 h-4 text-red-500" />
                      )}
                      <span className={`text-xs font-medium ${v.type === 'encaissement' ? 'text-green-700' : 'text-red-600'}`}>
                        {v.type === 'encaissement' ? 'Encaissement' : 'Paiement'}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-800">{v.tiers}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs hidden md:table-cell">{v.facture_ref}</td>
                  <td className={`px-4 py-3 text-right font-bold ${v.type === 'encaissement' ? 'text-green-700' : 'text-red-600'}`}>
                    {v.type === 'encaissement' ? '+' : '-'}{formatEuro(v.montant)}
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{v.date}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden lg:table-cell">{v.mode}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statutColors[v.statut]}`}>
                      {statutLabels[v.statut]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Voir reçu">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#E89B1F] hover:bg-gray-100 rounded-lg" title="Télécharger PDF">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <CreditCard className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Aucun versement trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Plus, Search, Eye, Edit, Printer, FileText, X } from 'lucide-react';
import { factures as initialFactures } from '../data/mockData';

const statutColors: Record<string, string> = {
  brouillon: 'bg-gray-100 text-gray-600',
  envoyee: 'bg-blue-100 text-blue-700',
  signee: 'bg-purple-100 text-purple-700',
  payee: 'bg-green-100 text-green-700',
  en_retard: 'bg-red-100 text-red-700',
  avoir: 'bg-orange-100 text-orange-700',
};

const statutLabels: Record<string, string> = {
  brouillon: 'Brouillon', envoyee: 'Envoyée', signee: 'Signée',
  payee: 'Payée', en_retard: 'En retard', avoir: 'Avoir',
};

const typeLabels: Record<string, string> = {
  devis: 'Devis', facture: 'Facture', avoir: 'Avoir', bon_commande: 'Bon de commande',
};

const formatEuro = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

function NewFactureModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({ type: 'facture', client: '', chantier: '', montant_ht: '', tva: '20' });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#0A2241]">Nouveau document</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Type de document</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
              value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
              <option value="devis">Devis</option>
              <option value="facture">Facture</option>
              <option value="avoir">Avoir</option>
              <option value="bon_commande">Bon de commande</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Client / Fournisseur</label>
            <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
              placeholder="Nom du client" value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Chantier</label>
            <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
              placeholder="Nom du chantier" value={form.chantier} onChange={e => setForm({ ...form, chantier: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Montant HT (€)</label>
              <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
                placeholder="0.00" value={form.montant_ht} onChange={e => setForm({ ...form, montant_ht: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">TVA (%)</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
                value={form.tva} onChange={e => setForm({ ...form, tva: e.target.value })}>
                <option value="20">20%</option>
                <option value="10">10%</option>
                <option value="5.5">5.5%</option>
                <option value="0">Exonéré</option>
              </select>
            </div>
          </div>
          {form.montant_ht && (
            <div className="bg-gray-50 rounded-lg p-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Montant HT</span><span>{formatEuro(parseFloat(form.montant_ht))}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>TVA {form.tva}%</span><span>{formatEuro(parseFloat(form.montant_ht) * parseFloat(form.tva) / 100)}</span>
              </div>
              <div className="flex justify-between font-bold text-[#0A2241] mt-1 pt-1 border-t">
                <span>Total TTC</span><span>{formatEuro(parseFloat(form.montant_ht) * (1 + parseFloat(form.tva) / 100))}</span>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">Annuler</button>
          <button onClick={onClose} className="px-4 py-2 text-sm bg-[#E89B1F] text-white rounded-lg hover:bg-[#d4891a] font-medium">Créer en brouillon</button>
          <button onClick={onClose} className="px-4 py-2 text-sm bg-[#0A2241] text-white rounded-lg hover:bg-[#0d2d54] font-medium">Créer & Envoyer</button>
        </div>
      </div>
    </div>
  );
}

export default function Facturation() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('tous');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [showModal, setShowModal] = useState(false);

  const filtered = initialFactures.filter(f => {
    const matchSearch = f.client.toLowerCase().includes(search.toLowerCase()) ||
      f.numero.toLowerCase().includes(search.toLowerCase()) ||
      f.chantier.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'tous' || f.type === filterType;
    const matchStatut = filterStatut === 'tous' || f.statut === filterStatut;
    return matchSearch && matchType && matchStatut;
  });

  const totalHT = filtered.reduce((s, f) => s + f.montant_ht, 0);
  const totalTTC = filtered.reduce((s, f) => s + f.montant_ttc, 0);

  return (
    <div className="space-y-5">
      {showModal && <NewFactureModal onClose={() => setShowModal(false)} />}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Facturation & Devis</h2>
          <p className="text-sm text-gray-500">{filtered.length} document(s) — Total TTC: {formatEuro(totalTTC)}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54] transition-colors"
        >
          <Plus className="w-4 h-4" /> Nouveau document
        </button>
      </div>

      {/* Stats rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total HT', value: formatEuro(totalHT), color: 'text-[#0A2241]' },
          { label: 'Payées', value: formatEuro(filtered.filter(f => f.statut === 'payee').reduce((s, f) => s + f.montant_ttc, 0)), color: 'text-green-600' },
          { label: 'En attente', value: formatEuro(filtered.filter(f => ['envoyee', 'signee'].includes(f.statut)).reduce((s, f) => s + f.montant_ttc, 0)), color: 'text-blue-600' },
          { label: 'En retard', value: formatEuro(filtered.filter(f => f.statut === 'en_retard').reduce((s, f) => s + f.montant_ttc, 0)), color: 'text-red-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className={`text-lg font-bold mt-0.5 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-48 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
              placeholder="Rechercher par client, numéro, chantier..."
              value={search} onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="tous">Tous types</option>
            <option value="facture">Factures</option>
            <option value="devis">Devis</option>
            <option value="avoir">Avoirs</option>
            <option value="bon_commande">Bons de commande</option>
          </select>
          <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
            <option value="tous">Tous statuts</option>
            <option value="brouillon">Brouillon</option>
            <option value="envoyee">Envoyée</option>
            <option value="signee">Signée</option>
            <option value="payee">Payée</option>
            <option value="en_retard">En retard</option>
            <option value="avoir">Avoir</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Numéro</th>
                <th className="text-left px-4 py-3 font-semibold">Type</th>
                <th className="text-left px-4 py-3 font-semibold">Client</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Chantier</th>
                <th className="text-right px-4 py-3 font-semibold">Montant HT</th>
                <th className="text-right px-4 py-3 font-semibold hidden md:table-cell">TTC</th>
                <th className="text-center px-4 py-3 font-semibold">Statut</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Échéance</th>
                <th className="text-center px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((f) => (
                <tr key={f.id} className={`text-sm hover:bg-gray-50 transition-colors ${f.statut === 'en_retard' ? 'bg-red-50/30' : ''}`}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0A2241]">{f.numero}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{typeLabels[f.type]}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{f.client}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{f.chantier}</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-800">{formatEuro(f.montant_ht)}</td>
                  <td className="px-4 py-3 text-right text-gray-600 hidden md:table-cell">{formatEuro(f.montant_ttc)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statutColors[f.statut]}`}>
                      {statutLabels[f.statut]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 hidden lg:table-cell">{f.date_echeance}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Voir">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#E89B1F] hover:bg-gray-100 rounded-lg" title="Éditer">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Imprimer PDF">
                        <Printer className="w-3.5 h-3.5" />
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
            <FileText className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Aucun document trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}

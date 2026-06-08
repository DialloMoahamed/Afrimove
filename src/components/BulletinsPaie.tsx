import { useState } from 'react';
import { Plus, Search, Download, Eye, CheckCircle, Send, X, Users } from 'lucide-react';
import { bulletins as initialBulletins } from '../data/mockData';

const statutColors: Record<string, string> = {
  brouillon: 'bg-gray-100 text-gray-600',
  valide: 'bg-blue-100 text-blue-700',
  envoye: 'bg-green-100 text-green-700',
};
const statutLabels: Record<string, string> = {
  brouillon: 'Brouillon', valide: 'Validé', envoye: 'Envoyé',
};

const formatEuro = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

function BulletinModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [employe, setEmploye] = useState('');
  const [mois, setMois] = useState('2026-04');
  const [salaireBrut, setSalaireBrut] = useState('');

  const taux = 0.2;
  const brut = parseFloat(salaireBrut) || 0;
  const cotisations = brut * taux;
  const net = brut - cotisations;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#0A2241]">Générer un bulletin de paie</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Employé</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
                value={employe} onChange={e => setEmploye(e.target.value)}>
                <option value="">Sélectionner un employé</option>
                <option value="Moreau Lucas">Moreau Lucas</option>
                <option value="Petit Thomas">Petit Thomas</option>
                <option value="Simon Ahmed">Simon Ahmed</option>
                <option value="Garcia Carlos">Garcia Carlos</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Mois de paie</label>
              <input type="month" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
                value={mois} onChange={e => setMois(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Salaire brut (€)</label>
              <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
                placeholder="Ex: 2850" value={salaireBrut} onChange={e => setSalaireBrut(e.target.value)} />
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!employe || !salaireBrut}
              className="w-full bg-[#0A2241] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54] disabled:opacity-50"
            >
              Calculer le bulletin →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="bg-[#0A2241] rounded-lg p-4 text-white">
              <div className="text-sm font-semibold mb-3">{employe} — {mois}</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Salaire brut</span>
                  <span className="font-semibold">{formatEuro(brut)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Cotisations sociales (20%)</span>
                  <span className="text-red-300">- {formatEuro(cotisations)}</span>
                </div>
                <div className="border-t border-white/20 pt-2 flex justify-between">
                  <span className="font-bold">Salaire NET à payer</span>
                  <span className="font-bold text-[#E89B1F] text-lg">{formatEuro(net)}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
              Bulletin conforme à la convention collective nationale du bâtiment (CCNB). DSN mensuelle incluse.
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50">Modifier</button>
              <button onClick={onClose} className="flex-1 bg-[#E89B1F] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#d4891a]">Valider & Générer PDF</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BulletinsPaie() {
  const [search, setSearch] = useState('');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [filterMois, setFilterMois] = useState('tous');
  const [showModal, setShowModal] = useState(false);

  const filtered = initialBulletins.filter(b => {
    const matchSearch = b.employe_nom.toLowerCase().includes(search.toLowerCase()) ||
      b.chantier.toLowerCase().includes(search.toLowerCase());
    const matchStatut = filterStatut === 'tous' || b.statut === filterStatut;
    const matchMois = filterMois === 'tous' || b.mois === filterMois;
    return matchSearch && matchStatut && matchMois;
  });

  const totalNet = filtered.reduce((s, b) => s + b.salaire_net, 0);
  const totalBrut = filtered.reduce((s, b) => s + b.salaire_brut, 0);
  const totalCotisations = filtered.reduce((s, b) => s + b.cotisations, 0);

  return (
    <div className="space-y-5">
      {showModal && <BulletinModal onClose={() => setShowModal(false)} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Bulletins de salaire & RH</h2>
          <p className="text-sm text-gray-500">{filtered.length} bulletin(s) — Masse salariale nette: {formatEuro(totalNet)}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54]"
        >
          <Plus className="w-4 h-4" /> Générer bulletin
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Masse brute', value: formatEuro(totalBrut), color: 'text-[#0A2241]' },
          { label: 'Cotisations', value: formatEuro(totalCotisations), color: 'text-red-600' },
          { label: 'Masse nette', value: formatEuro(totalNet), color: 'text-green-600' },
          { label: 'En attente validation', value: `${filtered.filter(b => b.statut === 'brouillon').length}`, color: 'text-orange-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className={`text-lg font-bold mt-0.5 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par employé, chantier..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
          value={filterMois} onChange={e => setFilterMois(e.target.value)}>
          <option value="tous">Tous les mois</option>
          <option value="2026-04">Avril 2026</option>
          <option value="2026-03">Mars 2026</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
          value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
          <option value="tous">Tous statuts</option>
          <option value="brouillon">Brouillon</option>
          <option value="valide">Validé</option>
          <option value="envoye">Envoyé</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Employé</th>
                <th className="text-left px-4 py-3 font-semibold">Période</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Chantier</th>
                <th className="text-right px-4 py-3 font-semibold">Brut</th>
                <th className="text-right px-4 py-3 font-semibold hidden md:table-cell">Cotisations</th>
                <th className="text-right px-4 py-3 font-semibold">Net</th>
                <th className="text-center px-4 py-3 font-semibold">Statut</th>
                <th className="text-center px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((b) => (
                <tr key={b.id} className={`text-sm hover:bg-gray-50 ${b.statut === 'brouillon' ? 'bg-orange-50/30' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-800">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-[#0A2241] rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {b.employe_nom.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      {b.employe_nom}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{b.mois}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{b.chantier}</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatEuro(b.salaire_brut)}</td>
                  <td className="px-4 py-3 text-right text-red-600 text-xs hidden md:table-cell">- {formatEuro(b.cotisations)}</td>
                  <td className="px-4 py-3 text-right font-bold text-green-700">{formatEuro(b.salaire_net)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statutColors[b.statut]}`}>
                      {statutLabels[b.statut]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Voir">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-gray-100 rounded-lg" title="Valider">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#E89B1F] hover:bg-gray-100 rounded-lg" title="Envoyer">
                        <Send className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Télécharger PDF">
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
            <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Aucun bulletin trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}

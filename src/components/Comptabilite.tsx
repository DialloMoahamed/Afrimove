import { useState } from 'react';
import { Plus, Search, CheckCircle, Lock, Download, BookOpen } from 'lucide-react';
import { ecritures as initialEcritures } from '../data/mockData';

const statutColors: Record<string, string> = {
  saisie: 'bg-yellow-100 text-yellow-700',
  validee: 'bg-blue-100 text-blue-700',
  cloturee: 'bg-green-100 text-green-700',
};
const statutLabels: Record<string, string> = {
  saisie: 'Saisie', validee: 'Validée', cloturee: 'Clôturée',
};

const formatEuro = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

export default function Comptabilite() {
  const [search, setSearch] = useState('');
  const [filterSemaine, setFilterSemaine] = useState('tous');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [showNewEntry, setShowNewEntry] = useState(false);

  const filtered = initialEcritures.filter(e => {
    const matchSearch = e.libelle.toLowerCase().includes(search.toLowerCase()) || e.compte.includes(search);
    const matchSemaine = filterSemaine === 'tous' || e.semaine.toString() === filterSemaine;
    const matchStatut = filterStatut === 'tous' || e.statut === filterStatut;
    return matchSearch && matchSemaine && matchStatut;
  });

  const totalDebit = filtered.reduce((s, e) => s + e.debit, 0);
  const totalCredit = filtered.reduce((s, e) => s + e.credit, 0);
  const solde = totalDebit - totalCredit;

  const semaines = [...new Set(initialEcritures.map(e => e.semaine))].sort();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Comptabilité hebdomadaire</h2>
          <p className="text-sm text-gray-500">{filtered.length} écriture(s) — Solde: {formatEuro(solde)}</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Download className="w-4 h-4" /> Export
          </button>
          <button
            onClick={() => setShowNewEntry(!showNewEntry)}
            className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54]"
          >
            <Plus className="w-4 h-4" /> Nouvelle écriture
          </button>
        </div>
      </div>

      {/* Nouvelle écriture rapide */}
      {showNewEntry && (
        <div className="bg-[#0A2241]/5 border-2 border-[#0A2241]/20 rounded-xl p-5">
          <h3 className="font-semibold text-[#0A2241] mb-4 text-sm">Nouvelle écriture comptable</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" defaultValue="2026-04-28" />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Libellé</label>
              <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="Description de l'écriture..." />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">N° Compte</label>
              <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="411000" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Débit (€)</label>
              <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="0" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Crédit (€)</label>
              <input type="number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="0" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Semaine</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]">
                <option value="18">Semaine 18</option>
                <option value="17">Semaine 17</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={() => setShowNewEntry(false)} className="w-full bg-[#E89B1F] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#d4891a]">
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Totaux */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm text-center">
          <p className="text-xs text-gray-500">Total Débit</p>
          <p className="text-xl font-bold text-green-700 mt-1">{formatEuro(totalDebit)}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm text-center">
          <p className="text-xs text-gray-500">Total Crédit</p>
          <p className="text-xl font-bold text-red-600 mt-1">{formatEuro(totalCredit)}</p>
        </div>
        <div className={`rounded-lg p-4 border shadow-sm text-center ${solde >= 0 ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
          <p className="text-xs text-gray-500">Solde</p>
          <p className={`text-xl font-bold mt-1 ${solde >= 0 ? 'text-green-700' : 'text-red-700'}`}>{formatEuro(solde)}</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par libellé, compte..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterSemaine} onChange={e => setFilterSemaine(e.target.value)}>
          <option value="tous">Toutes semaines</option>
          {semaines.map(s => <option key={s} value={s.toString()}>Semaine {s}</option>)}
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
          <option value="tous">Tous statuts</option>
          <option value="saisie">Saisie</option>
          <option value="validee">Validée</option>
          <option value="cloturee">Clôturée</option>
        </select>
      </div>

      {/* Clôture hebdomadaire */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-amber-800 text-sm">Clôture Semaine 18 en attente</p>
          <p className="text-xs text-amber-600 mt-0.5">2 écritures à valider avant clôture par le responsable comptable</p>
        </div>
        <button className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700">
          <Lock className="w-4 h-4" /> Clôturer la semaine
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Date</th>
                <th className="text-left px-4 py-3 font-semibold">Libellé</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">N° Compte</th>
                <th className="text-center px-4 py-3 font-semibold hidden md:table-cell">Semaine</th>
                <th className="text-right px-4 py-3 font-semibold">Débit</th>
                <th className="text-right px-4 py-3 font-semibold">Crédit</th>
                <th className="text-center px-4 py-3 font-semibold">Statut</th>
                <th className="text-center px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((e) => (
                <tr key={e.id} className={`text-sm hover:bg-gray-50 ${e.statut === 'cloturee' ? 'opacity-70' : ''}`}>
                  <td className="px-4 py-3 text-gray-500 text-xs font-mono">{e.date}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{e.libelle}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs hidden md:table-cell">{e.compte}</td>
                  <td className="px-4 py-3 text-center text-gray-500 text-xs hidden md:table-cell">S{e.semaine}</td>
                  <td className="px-4 py-3 text-right font-semibold text-green-700">
                    {e.debit > 0 ? formatEuro(e.debit) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-red-600">
                    {e.credit > 0 ? formatEuro(e.credit) : '—'}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statutColors[e.statut]}`}>
                      {statutLabels[e.statut]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      {e.statut === 'saisie' && (
                        <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-gray-100 rounded-lg" title="Valider">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {e.statut === 'cloturee' && (
                        <Lock className="w-3.5 h-3.5 text-gray-300" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Aucune écriture trouvée</p>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Search, CheckCircle, XCircle, Download, Clock, Plus, X } from 'lucide-react';
import { pointages as initialPointages } from '../data/mockData';

const formatHours = (h: number) => `${h}h`;

function NewPointageModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-[#0A2241]">Nouveau pointage</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Employé</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]">
              <option>Moreau Lucas</option>
              <option>Petit Thomas</option>
              <option>Simon Ahmed</option>
              <option>Garcia Carlos</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Chantier</label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]">
              <option>Complexe Sportif</option>
              <option>Route Départementale RD45</option>
              <option>Rénovation Hôtel de Ville</option>
              <option>Lotissement Les Pins</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Date</label>
            <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" defaultValue="2026-04-28" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Heures normales</label>
              <input type="number" min="0" max="10" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="8" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Heures supp.</label>
              <input type="number" min="0" max="5" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]" placeholder="0" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="absence" className="rounded" />
            <label htmlFor="absence" className="text-sm text-gray-600">Absence</label>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 text-sm border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">Annuler</button>
          <button onClick={onClose} className="px-4 py-2 text-sm bg-[#0A2241] text-white rounded-lg hover:bg-[#0d2d54] font-medium">Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default function Pointage() {
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('tous');
  const [showModal, setShowModal] = useState(false);

  const filtered = initialPointages.filter(p => {
    const matchSearch = p.employe_nom.toLowerCase().includes(search.toLowerCase()) ||
      p.chantier.toLowerCase().includes(search.toLowerCase());
    const matchDate = filterDate === 'tous' || p.date === filterDate;
    return matchSearch && matchDate;
  });

  const totalHeuresNormales = filtered.reduce((s, p) => s + p.heures_normales, 0);
  const totalHeuresSup = filtered.reduce((s, p) => s + p.heures_sup, 0);
  const absences = filtered.filter(p => p.absence).length;
  const nonValides = filtered.filter(p => !p.valide).length;

  const dates = [...new Set(initialPointages.map(p => p.date))].sort().reverse();

  // Groupement par employé
  const employes = [...new Set(filtered.map(p => p.employe_nom))];

  return (
    <div className="space-y-5">
      {showModal && <NewPointageModal onClose={() => setShowModal(false)} />}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Pointage des employés</h2>
          <p className="text-sm text-gray-500">{filtered.length} entrée(s) — {totalHeuresNormales + totalHeuresSup}h total</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 border border-gray-300 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
            <Download className="w-4 h-4" /> Feuille PDF
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54]">
            <Plus className="w-4 h-4" /> Nouveau pointage
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
          <Clock className="w-5 h-5 text-[#0A2241] mx-auto mb-1" />
          <p className="text-2xl font-bold text-[#0A2241]">{totalHeuresNormales}</p>
          <p className="text-xs text-gray-500">Heures normales</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
          <Clock className="w-5 h-5 text-[#E89B1F] mx-auto mb-1" />
          <p className="text-2xl font-bold text-[#E89B1F]">{totalHeuresSup}</p>
          <p className="text-xs text-gray-500">Heures supplémentaires</p>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border border-red-100 shadow-sm text-center">
          <XCircle className="w-5 h-5 text-red-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-red-600">{absences}</p>
          <p className="text-xs text-gray-500">Absences</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-100 shadow-sm text-center">
          <CheckCircle className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-2xl font-bold text-orange-600">{nonValides}</p>
          <p className="text-xs text-gray-500">En attente validation</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par employé, chantier..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterDate} onChange={e => setFilterDate(e.target.value)}>
          <option value="tous">Toutes dates</option>
          {dates.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Vue par employé */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {employes.map(nom => {
          const entries = filtered.filter(p => p.employe_nom === nom);
          const heuresTotal = entries.reduce((s, p) => s + p.heures_normales + p.heures_sup, 0);
          const absCount = entries.filter(p => p.absence).length;
          return (
            <div key={nom} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-[#0A2241] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-[#E89B1F] rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {nom.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <span className="text-white font-semibold text-sm">{nom}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#E89B1F] font-bold text-sm">{heuresTotal}h</span>
                  {absCount > 0 && <span className="ml-2 text-red-400 text-xs">{absCount} abs.</span>}
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                {entries.map(p => (
                  <div key={p.id} className={`px-4 py-3 flex items-center justify-between text-sm ${p.absence ? 'bg-red-50/30' : ''}`}>
                    <div>
                      <p className="font-medium text-gray-700">{p.date}</p>
                      <p className="text-xs text-gray-400">{p.chantier}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {p.absence ? (
                        <span className="text-xs text-red-600 font-medium">Absent — {p.motif_absence}</span>
                      ) : (
                        <div className="text-right text-xs">
                          <p className="text-gray-700">{formatHours(p.heures_normales)} normales</p>
                          {p.heures_sup > 0 && <p className="text-[#E89B1F]">+{formatHours(p.heures_sup)} supp.</p>}
                        </div>
                      )}
                      {p.valide ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <button className="w-4 h-4 rounded-full border-2 border-orange-400 hover:bg-orange-100" title="Valider" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Table complète */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-[#0A2241] text-sm">Tableau de pointage complet</h3>
          <button className="flex items-center gap-1 text-xs text-[#E89B1F] hover:underline">
            <Download className="w-3.5 h-3.5" /> Récapitulatif mensuel
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Employé</th>
                <th className="text-left px-4 py-3 font-semibold">Chantier</th>
                <th className="text-left px-4 py-3 font-semibold">Date</th>
                <th className="text-center px-4 py-3 font-semibold">H. normales</th>
                <th className="text-center px-4 py-3 font-semibold">H. supp.</th>
                <th className="text-center px-4 py-3 font-semibold">Absence</th>
                <th className="text-center px-4 py-3 font-semibold">Validé</th>
                <th className="text-center px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => (
                <tr key={p.id} className={`text-sm hover:bg-gray-50 ${p.absence ? 'bg-red-50/20' : ''}`}>
                  <td className="px-4 py-3 font-medium text-gray-800">{p.employe_nom}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{p.chantier}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs font-mono">{p.date}</td>
                  <td className="px-4 py-3 text-center font-semibold">{p.absence ? '—' : `${p.heures_normales}h`}</td>
                  <td className="px-4 py-3 text-center text-[#E89B1F] font-semibold">{p.heures_sup > 0 ? `+${p.heures_sup}h` : '—'}</td>
                  <td className="px-4 py-3 text-center">
                    {p.absence ? (
                      <span className="text-xs text-red-600 font-medium">{p.motif_absence}</span>
                    ) : (
                      <span className="text-gray-300 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {p.valide ? (
                      <CheckCircle className="w-4 h-4 text-green-500 mx-auto" />
                    ) : (
                      <XCircle className="w-4 h-4 text-orange-400 mx-auto" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {!p.valide && (
                      <button className="text-xs bg-[#0A2241] text-white px-2 py-1 rounded-lg hover:bg-[#0d2d54]">Valider</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Search, Download, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { traces as initialTraces } from '../data/mockData';
import { TraceAction } from '../types';

const actionColors: Record<string, string> = {
  connexion: 'bg-blue-100 text-blue-700',
  creation: 'bg-green-100 text-green-700',
  modification: 'bg-yellow-100 text-yellow-700',
  suppression: 'bg-red-100 text-red-700',
  export: 'bg-purple-100 text-purple-700',
  impression: 'bg-gray-100 text-gray-700',
  envoi: 'bg-teal-100 text-teal-700',
};

const actionLabels: Record<string, string> = {
  connexion: 'Connexion', creation: 'Création', modification: 'Modification',
  suppression: 'Suppression', export: 'Export', impression: 'Impression', envoi: 'Envoi',
};

const roleLabels: Record<string, string> = {
  dirigeant: 'Dirigeant', comptable: 'Comptable', rh: 'RH',
  chef_chantier: 'Chef chantier', employe: 'Employé',
};

function TraceRow({ trace }: { trace: TraceAction }) {
  const isEchec = trace.resultat === 'echec';
  return (
    <tr className={`text-sm hover:bg-gray-50 ${isEchec ? 'bg-red-50/30' : ''}`}>
      <td className="px-4 py-3 font-mono text-xs text-gray-400">{trace.timestamp.replace('T', ' ')}</td>
      <td className="px-4 py-3">
        <div>
          <p className="font-medium text-gray-800 text-xs">{trace.utilisateur}</p>
          <p className="text-gray-400 text-xs">{roleLabels[trace.role]}</p>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${actionColors[trace.action]}`}>
          {actionLabels[trace.action]}
        </span>
      </td>
      <td className="px-4 py-3 text-gray-600 text-xs hidden md:table-cell">{trace.module}</td>
      <td className="px-4 py-3 text-gray-500 text-xs hidden lg:table-cell">{trace.objet}</td>
      <td className="px-4 py-3 text-gray-400 font-mono text-xs hidden xl:table-cell">{trace.ip}</td>
      <td className="px-4 py-3 text-center">
        {trace.resultat === 'succes' ? (
          <div className="flex items-center justify-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            <span className="text-xs text-green-600 hidden md:inline">Succès</span>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-1" title={trace.motif_echec}>
            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs text-red-600 hidden md:inline">Échec</span>
          </div>
        )}
      </td>
    </tr>
  );
}

export default function Tracabilite() {
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState('tous');
  const [filterResultat, setFilterResultat] = useState('tous');
  const [filterModule, setFilterModule] = useState('tous');

  const filtered = initialTraces.filter(t => {
    const matchSearch = t.utilisateur.toLowerCase().includes(search.toLowerCase()) ||
      t.objet.toLowerCase().includes(search.toLowerCase()) ||
      t.module.toLowerCase().includes(search.toLowerCase());
    const matchAction = filterAction === 'tous' || t.action === filterAction;
    const matchResultat = filterResultat === 'tous' || t.resultat === filterResultat;
    const matchModule = filterModule === 'tous' || t.module === filterModule;
    return matchSearch && matchAction && matchResultat && matchModule;
  });

  const modules = [...new Set(initialTraces.map(t => t.module))];
  const nbEchecs = filtered.filter(t => t.resultat === 'echec').length;
  const nbSucces = filtered.filter(t => t.resultat === 'succes').length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Journal de traçabilité</h2>
          <p className="text-sm text-gray-500">{filtered.length} action(s) enregistrée(s)</p>
        </div>
        <button className="flex items-center gap-2 border border-[#0A2241] text-[#0A2241] px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0A2241] hover:text-white transition-colors">
          <Download className="w-4 h-4" /> Export CSV du journal
        </button>
      </div>

      {/* Alerte immuabilité */}
      <div className="bg-[#0A2241]/5 border border-[#0A2241]/20 rounded-xl p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-[#0A2241] flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[#0A2241] text-sm">Journal d'audit immuable</p>
          <p className="text-xs text-gray-500 mt-0.5">Ce journal ne peut être ni modifié ni supprimé. Toute tentative de modification génère automatiquement une alerte. Seul l'export est autorisé. Fuseau horaire: Africa/Niamey (UTC+1)</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-100 shadow-sm">
          <p className="text-xs text-gray-500">Total actions</p>
          <p className="text-2xl font-bold text-[#0A2241] mt-1">{filtered.length}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border border-green-100 shadow-sm">
          <p className="text-xs text-gray-500">Succès</p>
          <p className="text-2xl font-bold text-green-700 mt-1">{nbSucces}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border border-red-100 shadow-sm">
          <p className="text-xs text-gray-500">Échecs</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{nbEchecs}</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 shadow-sm">
          <p className="text-xs text-gray-500">Exports effectués</p>
          <p className="text-2xl font-bold text-purple-700 mt-1">{filtered.filter(t => t.action === 'export').length}</p>
        </div>
      </div>

      {/* Alerte échecs */}
      {nbEchecs > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <div>
            <p className="font-semibold text-red-800 text-sm">{nbEchecs} tentative(s) échouée(s) détectée(s)</p>
            <p className="text-xs text-red-600">Vérifiez les tentatives de connexion échouées depuis des IP inconnues</p>
          </div>
        </div>
      )}

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par utilisateur, objet, module..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterAction} onChange={e => setFilterAction(e.target.value)}>
          <option value="tous">Toutes actions</option>
          <option value="connexion">Connexion</option>
          <option value="creation">Création</option>
          <option value="modification">Modification</option>
          <option value="suppression">Suppression</option>
          <option value="export">Export</option>
          <option value="impression">Impression</option>
          <option value="envoi">Envoi</option>
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterModule} onChange={e => setFilterModule(e.target.value)}>
          <option value="tous">Tous modules</option>
          {modules.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={filterResultat} onChange={e => setFilterResultat(e.target.value)}>
          <option value="tous">Tous résultats</option>
          <option value="succes">Succès</option>
          <option value="echec">Échec</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Horodatage</th>
                <th className="text-left px-4 py-3 font-semibold">Utilisateur</th>
                <th className="text-left px-4 py-3 font-semibold">Action</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Module</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Objet</th>
                <th className="text-left px-4 py-3 font-semibold hidden xl:table-cell">Adresse IP</th>
                <th className="text-center px-4 py-3 font-semibold">Résultat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((t) => <TraceRow key={t.id} trace={t} />)}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Shield className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Aucune action trouvée</p>
          </div>
        )}
      </div>
    </div>
  );
}

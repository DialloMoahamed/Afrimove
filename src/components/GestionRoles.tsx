import { useState } from 'react';
import { Search, Plus, Edit, Power, Shield, Eye, Check } from 'lucide-react';
import { users as initialUsers } from '../data/mockData';
import { UserRole } from '../types';

const roleColors: Record<UserRole, string> = {
  dirigeant: 'bg-[#0A2241] text-white',
  comptable: 'bg-[#E89B1F] text-white',
  rh: 'bg-purple-600 text-white',
  chef_chantier: 'bg-teal-600 text-white',
  employe: 'bg-gray-500 text-white',
};

const roleLabels: Record<UserRole, string> = {
  dirigeant: 'Dirigeant', comptable: 'Comptable', rh: 'RH',
  chef_chantier: 'Chef de chantier', employe: 'Employé',
};

const permissions: Record<UserRole, { module: string; acces: ('lecture' | 'ecriture' | 'admin' | 'none') }[]> = {
  dirigeant: [
    { module: 'Dashboard', acces: 'admin' },
    { module: 'Facturation', acces: 'admin' },
    { module: 'Bulletins de paie', acces: 'admin' },
    { module: 'Comptabilité', acces: 'admin' },
    { module: 'Versements', acces: 'admin' },
    { module: 'Pointage', acces: 'admin' },
    { module: 'Traçabilité', acces: 'admin' },
    { module: 'Gestion des rôles', acces: 'admin' },
  ],
  comptable: [
    { module: 'Dashboard', acces: 'lecture' },
    { module: 'Facturation', acces: 'ecriture' },
    { module: 'Bulletins de paie', acces: 'lecture' },
    { module: 'Comptabilité', acces: 'ecriture' },
    { module: 'Versements', acces: 'ecriture' },
    { module: 'Pointage', acces: 'lecture' },
    { module: 'Traçabilité', acces: 'lecture' },
    { module: 'Gestion des rôles', acces: 'none' },
  ],
  rh: [
    { module: 'Dashboard', acces: 'lecture' },
    { module: 'Facturation', acces: 'none' },
    { module: 'Bulletins de paie', acces: 'ecriture' },
    { module: 'Comptabilité', acces: 'none' },
    { module: 'Versements', acces: 'none' },
    { module: 'Pointage', acces: 'ecriture' },
    { module: 'Traçabilité', acces: 'lecture' },
    { module: 'Gestion des rôles', acces: 'none' },
  ],
  chef_chantier: [
    { module: 'Dashboard', acces: 'lecture' },
    { module: 'Facturation', acces: 'none' },
    { module: 'Bulletins de paie', acces: 'none' },
    { module: 'Comptabilité', acces: 'none' },
    { module: 'Versements', acces: 'none' },
    { module: 'Pointage', acces: 'ecriture' },
    { module: 'Traçabilité', acces: 'none' },
    { module: 'Gestion des rôles', acces: 'none' },
  ],
  employe: [
    { module: 'Dashboard', acces: 'none' },
    { module: 'Facturation', acces: 'none' },
    { module: 'Bulletins de paie', acces: 'lecture' },
    { module: 'Comptabilité', acces: 'none' },
    { module: 'Versements', acces: 'none' },
    { module: 'Pointage', acces: 'lecture' },
    { module: 'Traçabilité', acces: 'none' },
    { module: 'Gestion des rôles', acces: 'none' },
  ],
};

const accesColors = {
  admin: 'bg-[#0A2241] text-white',
  ecriture: 'bg-[#E89B1F] text-white',
  lecture: 'bg-blue-100 text-blue-700',
  none: 'bg-gray-100 text-gray-400',
};

const accesLabels = {
  admin: 'Admin', ecriture: 'Écriture', lecture: 'Lecture', none: 'Aucun',
};

export default function GestionRoles() {
  const [search, setSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole | 'tous'>('tous');
  const [selectedRoleMatrix, setSelectedRoleMatrix] = useState<UserRole>('dirigeant');
  const [users, setUsers] = useState(initialUsers);

  const filtered = users.filter(u => {
    const matchSearch = `${u.nom} ${u.prenom}`.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = selectedRole === 'tous' || u.role === selectedRole;
    return matchSearch && matchRole;
  });

  const toggleUserActif = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, actif: !u.actif } : u));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2241]">Gestion des rôles & accès</h2>
          <p className="text-sm text-gray-500">{users.length} utilisateur(s) — {users.filter(u => u.actif).length} actif(s)</p>
        </div>
        <button className="flex items-center gap-2 bg-[#0A2241] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0d2d54]">
          <Plus className="w-4 h-4" /> Nouvel utilisateur
        </button>
      </div>

      {/* Stats par rôle */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(Object.keys(roleLabels) as UserRole[]).map(role => {
          const count = users.filter(u => u.role === role).length;
          const actifs = users.filter(u => u.role === role && u.actif).length;
          return (
            <div key={role} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[role]} mb-2`}>
                {roleLabels[role]}
              </span>
              <p className="text-2xl font-bold text-[#0A2241]">{count}</p>
              <p className="text-xs text-gray-400">{actifs} actif(s)</p>
            </div>
          );
        })}
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241]"
            placeholder="Rechercher par nom, email..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none"
          value={selectedRole} onChange={e => setSelectedRole(e.target.value as UserRole | 'tous')}>
          <option value="tous">Tous les rôles</option>
          {(Object.keys(roleLabels) as UserRole[]).map(r => (
            <option key={r} value={r}>{roleLabels[r]}</option>
          ))}
        </select>
      </div>

      {/* Table utilisateurs */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#0A2241] text-white text-xs">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Utilisateur</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Email</th>
                <th className="text-left px-4 py-3 font-semibold">Rôle</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Dernière connexion</th>
                <th className="text-center px-4 py-3 font-semibold">Statut</th>
                <th className="text-center px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((u) => (
                <tr key={u.id} className={`text-sm hover:bg-gray-50 ${!u.actif ? 'opacity-60' : ''}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${roleColors[u.role]}`}>
                        {u.prenom[0]}{u.nom[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{u.prenom} {u.nom}</p>
                        <p className="text-xs text-gray-400 md:hidden">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[u.role]}`}>
                      {roleLabels[u.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs font-mono hidden lg:table-cell">
                    {u.derniere_connexion.replace('T', ' ').slice(0, 16)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${u.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {u.actif ? <><Check className="w-3 h-3" /> Actif</> : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-gray-400 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg" title="Voir profil">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-[#E89B1F] hover:bg-gray-100 rounded-lg" title="Modifier rôle">
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => toggleUserActif(u.id)}
                        className={`p-1.5 rounded-lg ${u.actif ? 'text-red-400 hover:text-red-600 hover:bg-red-50' : 'text-green-500 hover:text-green-700 hover:bg-green-50'}`}
                        title={u.actif ? 'Désactiver' : 'Activer'}
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Matrice des permissions */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0A2241]" />
              <h3 className="font-semibold text-[#0A2241] text-sm">Matrice des permissions par rôle</h3>
            </div>
            <div className="flex gap-2">
              {(Object.keys(roleLabels) as UserRole[]).map(r => (
                <button
                  key={r}
                  onClick={() => setSelectedRoleMatrix(r)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selectedRoleMatrix === r ? roleColors[r] : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  {roleLabels[r]}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {permissions[selectedRoleMatrix].map((perm) => (
              <div key={perm.module} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                <span className="text-xs font-medium text-gray-700">{perm.module}</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${accesColors[perm.acces]}`}>
                  {accesLabels[perm.acces]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
            {Object.entries(accesLabels).map(([key, label]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${accesColors[key as keyof typeof accesColors]}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

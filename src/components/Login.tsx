import { useState } from 'react';
import { Building2, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (user: { nom: string; prenom: string; role: UserRole }) => void;
}

const demoUsers: { label: string; user: { nom: string; prenom: string; role: UserRole }; email: string }[] = [
  { label: 'Dirigeant', email: 'jp.martin@btp-sarl.fr', user: { nom: 'Martin', prenom: 'Jean-Pierre', role: 'dirigeant' } },
  { label: 'Comptable', email: 'm.dubois@btp-sarl.fr', user: { nom: 'Dubois', prenom: 'Marie', role: 'comptable' } },
  { label: 'RH', email: 's.lefebvre@btp-sarl.fr', user: { nom: 'Lefebvre', prenom: 'Sophie', role: 'rh' } },
  { label: 'Chef chantier', email: 'p.bernard@btp-sarl.fr', user: { nom: 'Bernard', prenom: 'Paul', role: 'chef_chantier' } },
];

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('jp.martin@btp-sarl.fr');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const found = demoUsers.find(u => u.email === email);
      if (found) {
        onLogin(found.user);
      } else {
        onLogin(demoUsers[0].user);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2241] via-[#0d2d54] to-[#163b6b] flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#E89B1F]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#0A2241] p-8 text-center">
            <div className="w-16 h-16 bg-[#E89B1F] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">BTP Compta</h1>
            <p className="text-white/60 text-sm mt-1">Application de Gestion Comptable</p>
            <p className="text-[#E89B1F] text-xs mt-1 font-medium">PME BTP — 10 à 100 employés</p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Adresse email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241] focus:border-transparent"
                    placeholder="votre@email.fr"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mot de passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0A2241] focus:border-transparent"
                    placeholder="••••••••"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0A2241] text-white py-2.5 rounded-lg font-semibold hover:bg-[#0d2d54] transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : null}
                {loading ? 'Connexion en cours...' : 'Se connecter'}
              </button>
            </form>

            {/* Demo accès rapides */}
            <div className="mt-6">
              <p className="text-xs text-gray-400 text-center mb-3">— Accès démonstration rapide —</p>
              <div className="grid grid-cols-2 gap-2">
                {demoUsers.map((u) => (
                  <button
                    key={u.email}
                    onClick={() => { setEmail(u.email); setPassword('demo1234'); }}
                    className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-[#0A2241] hover:text-white hover:border-[#0A2241] transition-all"
                  >
                    {u.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">Cliquez sur un rôle puis "Se connecter"</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-white/30 text-xs mt-6">
          BTP Compta v2.0 — Avril 2026 — Confidentiel usage interne
        </p>
      </div>
    </div>
  );
}

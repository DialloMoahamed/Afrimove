import React from 'react';
import {
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle,
  FileText, Users, CreditCard, Clock, ArrowRight,
  Euro, BarChart3, Activity
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { kpi, caEvolution, repartitionCharges, chantiers, factures, pointages, bulletins } from '../data/mockData';

interface DashboardProps {
  onModuleChange: (module: string) => void;
}

function KPICard({ title, value, subtitle, icon: Icon, trend, color, alert }: {
  title: string; value: string; subtitle?: string; icon: React.ElementType;
  trend?: 'up' | 'down'; color: string; alert?: boolean;
}) {
  return (
    <div className={`bg-white rounded-xl p-5 border ${alert ? 'border-orange-200 bg-orange-50' : 'border-gray-100'} shadow-sm`}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend === 'up' ? '+12%' : '-5%'}
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-[#0A2241]">{value}</p>
        <p className="text-sm text-gray-500 mt-0.5">{title}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
}

function AlertItem({ text, type }: { text: string; type: 'warning' | 'error' | 'info' }) {
  const colors = {
    warning: 'bg-orange-50 border-orange-200 text-orange-700',
    error: 'bg-red-50 border-red-200 text-red-700',
    info: 'bg-blue-50 border-blue-200 text-blue-700',
  };
  const icons = {
    warning: <AlertTriangle className="w-4 h-4 flex-shrink-0" />,
    error: <AlertTriangle className="w-4 h-4 flex-shrink-0" />,
    info: <CheckCircle className="w-4 h-4 flex-shrink-0" />,
  };
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs ${colors[type]}`}>
      {icons[type]}
      <span>{text}</span>
    </div>
  );
}

const formatEuro = (v: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-3 shadow-lg text-xs">
        <p className="font-semibold text-gray-700 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {formatEuro(p.value)}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard({ onModuleChange }: DashboardProps) {
  const facturesEnRetard = factures.filter(f => f.statut === 'en_retard').length;
  const bulletinsAGenerer = bulletins.filter(b => b.statut === 'brouillon').length;
  const pointagesNonValides = pointages.filter(p => !p.valide).length;

  return (
    <div className="space-y-6">
      {/* Alertes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {facturesEnRetard > 0 && (
          <AlertItem type="error" text={`${facturesEnRetard} facture(s) en retard de paiement`} />
        )}
        {bulletinsAGenerer > 0 && (
          <AlertItem type="warning" text={`${bulletinsAGenerer} bulletin(s) de paie à valider`} />
        )}
        {pointagesNonValides > 0 && (
          <AlertItem type="warning" text={`${pointagesNonValides} feuille(s) de pointage non validée(s)`} />
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard title="Chiffre d'affaires" value={formatEuro(kpi.chiffre_affaires)} subtitle="YTD 2026" icon={TrendingUp} trend="up" color="bg-[#0A2241]" />
        <KPICard title="Marge brute" value={formatEuro(kpi.marge_brute)} subtitle="25% du CA" icon={BarChart3} trend="up" color="bg-[#E89B1F]" />
        <KPICard title="Trésorerie" value={formatEuro(kpi.tresorerie)} subtitle="Disponible" icon={Euro} trend="down" color="bg-emerald-600" />
        <KPICard title="Impayés" value={formatEuro(kpi.factures_impayees)} subtitle="À encaisser" icon={CreditCard} alert color="bg-red-500" />
        <KPICard title="Employés actifs" value={`${kpi.nb_employes}`} subtitle="PME BTP" icon={Users} color="bg-indigo-600" />
        <KPICard title="Chantiers actifs" value={`${kpi.chantiers_actifs}`} subtitle="En cours" icon={Activity} color="bg-teal-600" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CA Evolution */}
        <div className="lg:col-span-2 bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#0A2241] text-sm">Évolution du CA 2026</h3>
            <span className="text-xs text-gray-400">vs Budget</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={caEvolution}>
              <defs>
                <linearGradient id="caGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0A2241" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0A2241" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="budgetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#E89B1F" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#E89B1F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${v/1000}k€`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="ca" name="CA Réel" stroke="#0A2241" fill="url(#caGrad)" strokeWidth={2} dot={{ r: 4, fill: '#0A2241' }} />
              <Area type="monotone" dataKey="budget" name="Budget" stroke="#E89B1F" fill="url(#budgetGrad)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Répartition charges */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-[#0A2241] text-sm mb-4">Répartition des charges</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={repartitionCharges} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {repartitionCharges.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {repartitionCharges.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rentabilité chantiers */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#0A2241] text-sm">Rentabilité par chantier</h3>
          <button onClick={() => onModuleChange('facturation')} className="text-xs text-[#E89B1F] hover:underline flex items-center gap-1">
            Voir facturation <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-3">
          {chantiers.map((c, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-700 truncate">{c.nom}</span>
                  <div className="flex gap-4 text-xs ml-2">
                    <span className="text-gray-500">CA: <span className="font-semibold text-gray-800">{formatEuro(c.ca)}</span></span>
                    <span className="text-gray-500">Marge: <span className="font-semibold text-emerald-600">{formatEuro(c.marge)}</span></span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: `${c.avancement}%`, backgroundColor: c.avancement === 100 ? '#10b981' : '#0A2241' }}
                  />
                </div>
              </div>
              <span className={`text-xs font-semibold w-10 text-right ${c.avancement === 100 ? 'text-emerald-600' : 'text-[#0A2241]'}`}>
                {c.avancement}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Accès rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Nouvelle facture', module: 'facturation', icon: FileText, color: 'bg-[#0A2241] text-white' },
          { label: 'Générer bulletin', module: 'bulletins', icon: Users, color: 'bg-[#E89B1F] text-white' },
          { label: 'Saisir pointage', module: 'pointage', icon: Clock, color: 'bg-emerald-600 text-white' },
          { label: 'Journal audit', module: 'tracabilite', icon: Activity, color: 'bg-indigo-600 text-white' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.module}
              onClick={() => onModuleChange(item.module)}
              className={`${item.color} rounded-xl p-4 flex items-center gap-3 hover:opacity-90 transition-opacity shadow-sm`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

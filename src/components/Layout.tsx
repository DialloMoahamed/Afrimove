import React, { useState } from 'react';
import {
  LayoutDashboard, FileText, Users, BookOpen, CreditCard,
  Clock, Shield, Settings, ChevronLeft, ChevronRight,
  Bell, LogOut, Menu, X, Building2, ChevronDown
} from 'lucide-react';

interface LayoutProps {
  currentModule: string;
  onModuleChange: (module: string) => void;
  currentUser: { nom: string; prenom: string; role: string };
  children: React.ReactNode;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'facturation', label: 'Facturation & Devis', icon: FileText, badge: 2 },
  { id: 'bulletins', label: 'Bulletins de paie', icon: Users, badge: 1 },
  { id: 'comptabilite', label: 'Comptabilité', icon: BookOpen, badge: null },
  { id: 'versements', label: 'Versements', icon: CreditCard, badge: 3 },
  { id: 'pointage', label: 'Pointage', icon: Clock, badge: 1 },
  { id: 'tracabilite', label: 'Traçabilité', icon: Shield, badge: null },
  { id: 'roles', label: 'Gestion des rôles', icon: Settings, badge: null },
];

const roleLabels: Record<string, string> = {
  dirigeant: 'Dirigeant',
  comptable: 'Comptable',
  rh: 'RH',
  chef_chantier: 'Chef de chantier',
  employe: 'Employé',
};

export default function Layout({ currentModule, onModuleChange, currentUser, children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* Sidebar Desktop */}
      <aside
        className={`hidden md:flex flex-col bg-[#0A2241] transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} flex-shrink-0`}
      >
        {/* Logo */}
        <div className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${!sidebarOpen && 'justify-center'}`}>
          <div className="w-9 h-9 bg-[#E89B1F] rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <div>
              <p className="text-white font-bold text-sm leading-tight">BTP Compta</p>
              <p className="text-[#E89B1F] text-xs">PME BTP</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onModuleChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-150 relative group ${
                  isActive
                    ? 'bg-[#E89B1F] text-white font-semibold'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                } ${!sidebarOpen ? 'justify-center px-0' : ''}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="flex-1 text-left">{item.label}</span>}
                {sidebarOpen && item.badge && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
                {!sidebarOpen && item.badge && (
                  <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-16 bg-[#0A2241] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border border-white/20">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Toggle & User */}
        <div className="border-t border-white/10">
          {sidebarOpen && (
            <div className="px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#E89B1F] rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {currentUser.prenom[0]}{currentUser.nom[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-semibold truncate">{currentUser.prenom} {currentUser.nom}</p>
                <p className="text-white/50 text-xs">{roleLabels[currentUser.role]}</p>
              </div>
              <LogOut className="w-4 h-4 text-white/50 hover:text-white cursor-pointer" />
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center py-2 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-[#0A2241] flex flex-col">
            <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#E89B1F] rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">BTP Compta</p>
                  <p className="text-[#E89B1F] text-xs">PME BTP</p>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5 text-white/70" />
              </button>
            </div>
            <nav className="flex-1 py-4 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onModuleChange(item.id); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all ${
                      isActive ? 'bg-[#E89B1F] text-white font-semibold' : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 md:px-6 h-14 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-sm font-semibold text-[#0A2241]">
              {navItems.find(n => n.id === currentModule)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-500 hover:text-[#0A2241] hover:bg-gray-100 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-[#0A2241] rounded-full flex items-center justify-center text-white text-xs font-bold">
                {currentUser.prenom[0]}{currentUser.nom[0]}
              </div>
              <div className="hidden md:block text-right">
                <p className="text-xs font-semibold text-gray-800">{currentUser.prenom} {currentUser.nom}</p>
                <p className="text-xs text-gray-500">{roleLabels[currentUser.role]}</p>
              </div>
              <ChevronDown className="w-3 h-3 text-gray-400 hidden md:block" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

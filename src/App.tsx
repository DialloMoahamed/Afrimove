import { useState } from 'react';
import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Facturation from './components/Facturation';
import BulletinsPaie from './components/BulletinsPaie';
import Comptabilite from './components/Comptabilite';
import Versements from './components/Versements';
import Pointage from './components/Pointage';
import Tracabilite from './components/Tracabilite';
import GestionRoles from './components/GestionRoles';
import { UserRole } from './types';

interface CurrentUser {
  nom: string;
  prenom: string;
  role: UserRole;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [currentModule, setCurrentModule] = useState('dashboard');

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  const renderModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return <Dashboard onModuleChange={setCurrentModule} />;
      case 'facturation':
        return <Facturation />;
      case 'bulletins':
        return <BulletinsPaie />;
      case 'comptabilite':
        return <Comptabilite />;
      case 'versements':
        return <Versements />;
      case 'pointage':
        return <Pointage />;
      case 'tracabilite':
        return <Tracabilite />;
      case 'roles':
        return <GestionRoles />;
      default:
        return <Dashboard onModuleChange={setCurrentModule} />;
    }
  };

  return (
    <Layout
      currentModule={currentModule}
      onModuleChange={setCurrentModule}
      currentUser={currentUser}
    >
      {renderModule()}
    </Layout>
  );
}

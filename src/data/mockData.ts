import { User, Facture, BulletinPaie, EcritureComptable, Versement, Pointage, TraceAction, KPI } from '../types';

export const users: User[] = [
  { id: '1', nom: 'Martin', prenom: 'Jean-Pierre', email: 'jp.martin@btp-sarl.fr', role: 'dirigeant', actif: true, derniere_connexion: '2026-04-28T08:30:00' },
  { id: '2', nom: 'Dubois', prenom: 'Marie', email: 'm.dubois@btp-sarl.fr', role: 'comptable', actif: true, derniere_connexion: '2026-04-28T09:15:00' },
  { id: '3', nom: 'Lefebvre', prenom: 'Sophie', email: 's.lefebvre@btp-sarl.fr', role: 'rh', actif: true, derniere_connexion: '2026-04-27T14:00:00' },
  { id: '4', nom: 'Bernard', prenom: 'Paul', email: 'p.bernard@btp-sarl.fr', role: 'chef_chantier', actif: true, derniere_connexion: '2026-04-28T07:00:00' },
  { id: '5', nom: 'Moreau', prenom: 'Lucas', email: 'l.moreau@btp-sarl.fr', role: 'employe', actif: true, derniere_connexion: '2026-04-25T17:00:00' },
  { id: '6', nom: 'Petit', prenom: 'Thomas', email: 't.petit@btp-sarl.fr', role: 'employe', actif: true, derniere_connexion: '2026-04-26T16:30:00' },
  { id: '7', nom: 'Simon', prenom: 'Ahmed', email: 'a.simon@btp-sarl.fr', role: 'employe', actif: false, derniere_connexion: '2026-03-10T08:00:00' },
  { id: '8', nom: 'Garcia', prenom: 'Carlos', email: 'c.garcia@btp-sarl.fr', role: 'chef_chantier', actif: true, derniere_connexion: '2026-04-28T06:45:00' },
];

export const factures: Facture[] = [
  { id: '1', numero: 'FAC-2026-0045', client: 'Mairie de Lyon', montant_ht: 85000, tva: 17000, montant_ttc: 102000, date_emission: '2026-04-01', date_echeance: '2026-05-01', statut: 'envoyee', chantier: 'Rénovation Hôtel de Ville', type: 'facture' },
  { id: '2', numero: 'FAC-2026-0044', client: 'SCI Bellevue', montant_ht: 42000, tva: 8400, montant_ttc: 50400, date_emission: '2026-03-15', date_echeance: '2026-04-15', statut: 'en_retard', chantier: 'Construction Résidence', type: 'facture' },
  { id: '3', numero: 'DEV-2026-0023', client: 'Groupe Immobilier Sud', montant_ht: 125000, tva: 25000, montant_ttc: 150000, date_emission: '2026-04-10', date_echeance: '2026-04-25', statut: 'signee', chantier: 'Complexe Sportif', type: 'devis' },
  { id: '4', numero: 'FAC-2026-0043', client: 'Promoteur Delta', montant_ht: 67500, tva: 13500, montant_ttc: 81000, date_emission: '2026-03-01', date_echeance: '2026-04-01', statut: 'payee', chantier: 'Lotissement Les Pins', type: 'facture' },
  { id: '5', numero: 'AVO-2026-0005', client: 'SCI Bellevue', montant_ht: -5000, tva: -1000, montant_ttc: -6000, date_emission: '2026-04-05', date_echeance: '2026-04-20', statut: 'avoir', chantier: 'Construction Résidence', type: 'avoir' },
  { id: '6', numero: 'DEV-2026-0024', client: 'Commune de Caluire', montant_ht: 38000, tva: 7600, montant_ttc: 45600, date_emission: '2026-04-20', date_echeance: '2026-05-05', statut: 'brouillon', chantier: 'Voirie Communale', type: 'devis' },
  { id: '7', numero: 'BC-2026-0012', client: 'Fournisseur Matériaux Pro', montant_ht: 18500, tva: 3700, montant_ttc: 22200, date_emission: '2026-04-15', date_echeance: '2026-05-15', statut: 'envoyee', chantier: 'Complexe Sportif', type: 'bon_commande' },
  { id: '8', numero: 'FAC-2026-0046', client: 'Conseil Départemental', montant_ht: 210000, tva: 42000, montant_ttc: 252000, date_emission: '2026-04-25', date_echeance: '2026-05-25', statut: 'envoyee', chantier: 'Route Départementale RD45', type: 'facture' },
];

export const bulletins: BulletinPaie[] = [
  { id: '1', employe_id: '5', employe_nom: 'Moreau Lucas', mois: '2026-04', salaire_brut: 2850, cotisations: 570, salaire_net: 2280, statut: 'valide', chantier: 'Complexe Sportif' },
  { id: '2', employe_id: '6', employe_nom: 'Petit Thomas', mois: '2026-04', salaire_brut: 3100, cotisations: 620, salaire_net: 2480, statut: 'valide', chantier: 'Route Départementale RD45' },
  { id: '3', employe_id: '7', employe_nom: 'Simon Ahmed', mois: '2026-04', salaire_brut: 2600, cotisations: 520, salaire_net: 2080, statut: 'brouillon', chantier: 'Rénovation Hôtel de Ville' },
  { id: '4', employe_id: '8', employe_nom: 'Garcia Carlos', mois: '2026-04', salaire_brut: 3800, cotisations: 760, salaire_net: 3040, statut: 'envoye', chantier: 'Lotissement Les Pins' },
  { id: '5', employe_id: '5', employe_nom: 'Moreau Lucas', mois: '2026-03', salaire_brut: 2850, cotisations: 570, salaire_net: 2280, statut: 'envoye', chantier: 'Complexe Sportif' },
  { id: '6', employe_id: '6', employe_nom: 'Petit Thomas', mois: '2026-03', salaire_brut: 3100, cotisations: 620, salaire_net: 2480, statut: 'envoye', chantier: 'Construction Résidence' },
];

export const ecritures: EcritureComptable[] = [
  { id: '1', date: '2026-04-21', libelle: 'Règlement facture FAC-2026-0043', debit: 81000, credit: 0, compte: '411000', semaine: 17, statut: 'validee' },
  { id: '2', date: '2026-04-21', libelle: 'Achat matériaux chantier RD45', debit: 0, credit: 22500, compte: '601000', semaine: 17, statut: 'validee' },
  { id: '3', date: '2026-04-22', libelle: 'Charges sociales Avril', debit: 0, credit: 8500, compte: '431000', semaine: 17, statut: 'validee' },
  { id: '4', date: '2026-04-23', libelle: 'Remboursement frais chantier', debit: 0, credit: 1200, compte: '625000', semaine: 17, statut: 'validee' },
  { id: '5', date: '2026-04-28', libelle: 'Acompte client Mairie Lyon', debit: 30000, credit: 0, compte: '411000', semaine: 18, statut: 'saisie' },
  { id: '6', date: '2026-04-28', libelle: 'Loyer local commercial', debit: 0, credit: 3500, compte: '613000', semaine: 18, statut: 'saisie' },
  { id: '7', date: '2026-04-14', libelle: 'Virement salaires Mars', debit: 0, credit: 28400, compte: '421000', semaine: 16, statut: 'cloturee' },
  { id: '8', date: '2026-04-14', libelle: 'Recette chantier Bellevue', debit: 50400, credit: 0, compte: '411000', semaine: 16, statut: 'cloturee' },
];

export const versements: Versement[] = [
  { id: '1', type: 'encaissement', tiers: 'Mairie de Lyon', montant: 30000, date: '2026-04-28', facture_ref: 'FAC-2026-0045', statut: 'recu', mode: 'Virement' },
  { id: '2', type: 'encaissement', tiers: 'SCI Bellevue', montant: 50400, date: '2026-04-10', facture_ref: 'FAC-2026-0044', statut: 'en_retard', mode: 'Chèque' },
  { id: '3', type: 'paiement', tiers: 'Matériaux Pro', montant: 22200, date: '2026-05-15', facture_ref: 'BC-2026-0012', statut: 'en_attente', mode: 'Virement' },
  { id: '4', type: 'encaissement', tiers: 'Promoteur Delta', montant: 81000, date: '2026-04-02', facture_ref: 'FAC-2026-0043', statut: 'recu', mode: 'Virement' },
  { id: '5', type: 'paiement', tiers: 'Fournisseur Béton', montant: 15600, date: '2026-04-20', facture_ref: 'BC-2026-0010', statut: 'recu', mode: 'Virement' },
  { id: '6', type: 'encaissement', tiers: 'Groupe Immobilier Sud', montant: 75000, date: '2026-03-20', facture_ref: 'DEV-2026-0023', statut: 'recu', mode: 'Virement' },
  { id: '7', type: 'encaissement', tiers: 'Conseil Départemental', montant: 252000, date: '2026-05-25', facture_ref: 'FAC-2026-0046', statut: 'en_attente', mode: 'Virement' },
];

export const pointages: Pointage[] = [
  { id: '1', employe_id: '5', employe_nom: 'Moreau Lucas', chantier: 'Complexe Sportif', date: '2026-04-28', heures_normales: 8, heures_sup: 0, absence: false, valide: true },
  { id: '2', employe_id: '6', employe_nom: 'Petit Thomas', chantier: 'Route Départementale RD45', date: '2026-04-28', heures_normales: 8, heures_sup: 2, absence: false, valide: true },
  { id: '3', employe_id: '7', employe_nom: 'Simon Ahmed', chantier: 'Rénovation Hôtel de Ville', date: '2026-04-28', heures_normales: 0, heures_sup: 0, absence: true, motif_absence: 'Maladie', valide: false },
  { id: '4', employe_id: '8', employe_nom: 'Garcia Carlos', chantier: 'Lotissement Les Pins', date: '2026-04-28', heures_normales: 8, heures_sup: 1, absence: false, valide: true },
  { id: '5', employe_id: '5', employe_nom: 'Moreau Lucas', chantier: 'Complexe Sportif', date: '2026-04-27', heures_normales: 8, heures_sup: 0, absence: false, valide: true },
  { id: '6', employe_id: '6', employe_nom: 'Petit Thomas', chantier: 'Route Départementale RD45', date: '2026-04-27', heures_normales: 8, heures_sup: 0, absence: false, valide: true },
  { id: '7', employe_id: '7', employe_nom: 'Simon Ahmed', chantier: 'Rénovation Hôtel de Ville', date: '2026-04-27', heures_normales: 7, heures_sup: 0, absence: false, valide: true },
  { id: '8', employe_id: '8', employe_nom: 'Garcia Carlos', chantier: 'Lotissement Les Pins', date: '2026-04-27', heures_normales: 8, heures_sup: 3, absence: false, valide: false },
];

export const traces: TraceAction[] = [
  { id: '1', timestamp: '2026-04-28T09:15:32', utilisateur: 'Dubois Marie', role: 'comptable', action: 'creation', module: 'Facturation', objet: 'Facture #FAC-2026-0046', ip: '192.168.1.12', resultat: 'succes' },
  { id: '2', timestamp: '2026-04-28T09:02:10', utilisateur: 'Martin Jean-Pierre', role: 'dirigeant', action: 'connexion', module: 'Authentification', objet: 'Session #S-2026-1542', ip: '192.168.1.5', resultat: 'succes' },
  { id: '3', timestamp: '2026-04-28T08:45:00', utilisateur: 'Bernard Paul', role: 'chef_chantier', action: 'modification', module: 'Pointage', objet: 'Pointage Garcia Carlos - 28/04', ip: '10.0.0.8', resultat: 'succes' },
  { id: '4', timestamp: '2026-04-28T08:30:15', utilisateur: 'Martin Jean-Pierre', role: 'dirigeant', action: 'export', module: 'Dashboard', objet: 'Rapport mensuel Avril 2026', ip: '192.168.1.5', resultat: 'succes' },
  { id: '5', timestamp: '2026-04-27T17:22:44', utilisateur: 'Lefebvre Sophie', role: 'rh', action: 'creation', module: 'Bulletins de paie', objet: 'Bulletin Moreau Lucas - Avril 2026', ip: '192.168.1.20', resultat: 'succes' },
  { id: '6', timestamp: '2026-04-27T16:58:00', utilisateur: 'Inconnu', role: 'employe', action: 'connexion', module: 'Authentification', objet: 'Tentative #T-2026-0089', ip: '87.45.12.3', resultat: 'echec', motif_echec: 'Mot de passe incorrect' },
  { id: '7', timestamp: '2026-04-27T14:30:10', utilisateur: 'Dubois Marie', role: 'comptable', action: 'modification', module: 'Comptabilité', objet: 'Écriture #ECR-2026-0128', ip: '192.168.1.12', resultat: 'succes' },
  { id: '8', timestamp: '2026-04-27T11:15:22', utilisateur: 'Lefebvre Sophie', role: 'rh', action: 'export', module: 'Bulletins de paie', objet: 'Export DSN Avril 2026', ip: '192.168.1.20', resultat: 'succes' },
  { id: '9', timestamp: '2026-04-26T10:00:00', utilisateur: 'Garcia Carlos', role: 'chef_chantier', action: 'creation', module: 'Pointage', objet: 'Feuille semaine 17', ip: '10.0.0.9', resultat: 'succes' },
  { id: '10', timestamp: '2026-04-25T09:30:00', utilisateur: 'Dubois Marie', role: 'comptable', action: 'suppression', module: 'Facturation', objet: 'Brouillon DEV-2026-0022', ip: '192.168.1.12', resultat: 'succes' },
];

export const kpi: KPI = {
  chiffre_affaires: 567000,
  marge_brute: 142000,
  tresorerie: 89500,
  factures_impayees: 156400,
  nb_employes: 7,
  chantiers_actifs: 5,
};

export const caEvolution = [
  { mois: 'Jan', ca: 42000, budget: 50000 },
  { mois: 'Fév', ca: 58000, budget: 55000 },
  { mois: 'Mar', ca: 71000, budget: 65000 },
  { mois: 'Avr', ca: 95000, budget: 80000 },
  { mois: 'Mai', ca: 0, budget: 90000 },
  { mois: 'Jun', ca: 0, budget: 95000 },
];

export const repartitionCharges = [
  { name: 'Main d\'œuvre', value: 45, color: '#0A2241' },
  { name: 'Matériaux', value: 30, color: '#E89B1F' },
  { name: 'Sous-traitance', value: 15, color: '#1E4D8C' },
  { name: 'Frais généraux', value: 10, color: '#6B7280' },
];

export const chantiers = [
  { nom: 'Rénovation Hôtel de Ville', ca: 102000, marge: 28000, avancement: 65 },
  { nom: 'Construction Résidence', ca: 50400, marge: 12000, avancement: 40 },
  { nom: 'Complexe Sportif', ca: 150000, marge: 42000, avancement: 30 },
  { nom: 'Lotissement Les Pins', ca: 81000, marge: 22000, avancement: 100 },
  { nom: 'Route Départementale RD45', ca: 252000, marge: 58000, avancement: 15 },
];

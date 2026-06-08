export type UserRole = 'dirigeant' | 'comptable' | 'rh' | 'chef_chantier' | 'employe';

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: UserRole;
  actif: boolean;
  derniere_connexion: string;
}

export interface Facture {
  id: string;
  numero: string;
  client: string;
  montant_ht: number;
  tva: number;
  montant_ttc: number;
  date_emission: string;
  date_echeance: string;
  statut: 'brouillon' | 'envoyee' | 'signee' | 'payee' | 'en_retard' | 'avoir';
  chantier: string;
  type: 'devis' | 'facture' | 'avoir' | 'bon_commande';
}

export interface BulletinPaie {
  id: string;
  employe_id: string;
  employe_nom: string;
  mois: string;
  salaire_brut: number;
  cotisations: number;
  salaire_net: number;
  statut: 'brouillon' | 'valide' | 'envoye';
  chantier: string;
}

export interface EcritureComptable {
  id: string;
  date: string;
  libelle: string;
  debit: number;
  credit: number;
  compte: string;
  semaine: number;
  statut: 'saisie' | 'validee' | 'cloturee';
}

export interface Versement {
  id: string;
  type: 'encaissement' | 'paiement';
  tiers: string;
  montant: number;
  date: string;
  facture_ref: string;
  statut: 'en_attente' | 'recu' | 'en_retard' | 'contentieux';
  mode: string;
}

export interface Pointage {
  id: string;
  employe_id: string;
  employe_nom: string;
  chantier: string;
  date: string;
  heures_normales: number;
  heures_sup: number;
  absence: boolean;
  motif_absence?: string;
  valide: boolean;
}

export interface TraceAction {
  id: string;
  timestamp: string;
  utilisateur: string;
  role: UserRole;
  action: 'connexion' | 'creation' | 'modification' | 'suppression' | 'export' | 'impression' | 'envoi';
  module: string;
  objet: string;
  ip: string;
  resultat: 'succes' | 'echec';
  motif_echec?: string;
}

export interface KPI {
  chiffre_affaires: number;
  marge_brute: number;
  tresorerie: number;
  factures_impayees: number;
  nb_employes: number;
  chantiers_actifs: number;
}

// Données d'exemple pour tester l'application
// À utiliser pour la démonstration

export const sampleMedicalProfile = {
  // Informations personnelles
  prenom: 'Marie-Nissi',
  nom: 'Traoré',
  dateNaissance: '1995-03-15',
  age: 31,
  sexe: 'Femme',
  telephone: '+33 6 12 34 56 78',
  email: 'marie.traore@email.com',
  adresse: '25 Avenue des Champs-Élysées, 75008 Paris',
  
  // Informations médicales
  groupeSanguin: 'A+',
  poids: 65,
  taille: 168,
  
  // Drépanocytose
  drepanocytose: {
    active: true,
    type: 'SS (Homozygote)',
    dateDebut: '1995-03-15',
    notes: 'Crises vaso-occlusives fréquentes, nécessite hydratation régulière'
  },
  
  // Anémie
  anemie: {
    active: true,
    type: 'Ferriprive',
    tauxHemoglobine: '10.5 g/dL',
    dateDepistage: '2025-01-15',
    notes: 'Supplémentation en fer recommandée'
  },
  
  // Diabète
  diabete: {
    active: false,
    type: '',
    dateDebut: '',
    notes: ''
  },
  
  // Épilepsie
  epilepsie: {
    active: false,
    type: '',
    dateDebut: '',
    notes: ''
  },
  
  // Maladie cardiaque
  maladieCardiaque: {
    active: false,
    type: '',
    dateDebut: '',
    notes: ''
  },
  
  // Traitements en cours
  traitementEnCours: [
    'Hydroxyurée 500mg - 2x/jour (drépanocytose)',
    'Acide folique 5mg - 1x/jour',
    'Fer 100mg - 1x/jour (anémie)',
    'Paracétamol 1g - si douleur'
  ],
  
  // Allergies
  allergies: [
    'Pénicilline',
    'Arachides',
    'Latex'
  ],
  
  // Contacts d'urgence
  contactsUrgence: [
    { 
      nom: 'Amadou Traoré', 
      telephone: '+33 6 45 67 89 01', 
      relation: 'Conjoint' 
    },
    { 
      nom: 'Fatima Traoré', 
      telephone: '+33 6 78 90 12 34', 
      relation: 'Mère' 
    },
    { 
      nom: 'Dr. Diallo Mariam', 
      telephone: '+33 1 42 86 52 30', 
      relation: 'Médecin traitant' 
    }
  ],
  
  // Médecin traitant
  medecinTraitant: {
    nom: 'Dr. Mariam Diallo',
    specialite: 'Hématologie',
    telephone: '+33 1 42 86 52 30',
    adresse: '15 Avenue de la République, 75011 Paris'
  }
};

export const sampleSymptoms = [
  {
    id: 1,
    date: '2026-01-25T09:30:00',
    type: 'Crise drépanocytaire',
    severite: 8,
    douleur: 'Jambes et dos',
    duree: '3 heures',
    notes: 'Crise vaso-occlusive, hydratation et antalgiques pris'
  },
  {
    id: 2,
    date: '2026-01-22T14:00:00',
    type: 'Fatigue',
    severite: 6,
    douleur: 'Aucune',
    duree: 'Toute la journée',
    notes: 'Fatigue intense, essoufflement au moindre effort'
  },
  {
    id: 3,
    date: '2026-01-18T16:30:00',
    type: 'Céphalées',
    severite: 5,
    douleur: 'Tête (front)',
    duree: '2 heures',
    notes: 'Maux de tête probablement liés à l\'anémie'
  },
  {
    id: 4,
    date: '2026-01-15T11:00:00',
    type: 'Essoufflement',
    severite: 7,
    douleur: 'Poitrine',
    duree: '30 minutes',
    notes: 'Essoufflement après montée d\'escaliers'
  }
];

export const sampleReminders = [
  {
    id: 1,
    title: 'Hydroxyurée matin',
    type: 'medication',
    dateTime: '2026-01-29T08:00:00',
    repeat: 'daily',
    notes: '500mg - 1 comprimé le matin',
    completed: false,
    createdAt: '2026-01-01T10:00:00'
  },
  {
    id: 2,
    title: 'Hydroxyurée soir',
    type: 'medication',
    dateTime: '2026-01-29T20:00:00',
    repeat: 'daily',
    notes: '500mg - 1 comprimé le soir',
    completed: false,
    createdAt: '2026-01-01T10:00:00'
  },
  {
    id: 3,
    title: 'Acide folique',
    type: 'medication',
    dateTime: '2026-01-29T08:30:00',
    repeat: 'daily',
    notes: '5mg - 1x par jour',
    completed: true,
    createdAt: '2026-01-01T10:00:00'
  },
  {
    id: 4,
    title: 'Rendez-vous hématologue',
    type: 'appointment',
    dateTime: '2026-02-05T14:30:00',
    repeat: 'none',
    notes: 'Bilan annuel - Dr. Diallo, Hôpital Tenon',
    completed: false,
    createdAt: '2026-01-05T12:00:00'
  },
  {
    id: 5,
    title: 'Prise de sang',
    type: 'test',
    dateTime: '2026-02-01T08:00:00',
    repeat: 'monthly',
    notes: 'À jeun - NFS et bilan martial',
    completed: false,
    createdAt: '2026-01-08T15:00:00'
  },
  {
    id: 6,
    title: 'Hydratation',
    type: 'reminder',
    dateTime: '2026-01-29T12:00:00',
    repeat: 'daily',
    notes: 'Boire au moins 2L d\'eau par jour',
    completed: false,
    createdAt: '2026-01-10T09:00:00'
  }
];

export const sampleCrisisHistory = [
  {
    id: 1,
    date: '2026-01-20T15:30:00',
    type: 'Crise vaso-occlusive',
    severity: 'Sévère',
    duration: '4 heures',
    location: 'Domicile',
    symptoms: 'Douleurs intenses jambes et dos, fièvre 38.2°C',
    intervention: 'Hydratation, Paracétamol 1g, hospitalisation évitée',
    notes: 'Déclenchée par déshydratation et stress'
  },
  {
    id: 2,
    date: '2026-01-10T09:15:00',
    type: 'Crise vaso-occlusive',
    severity: 'Modérée',
    duration: '2 heures',
    location: 'Travail',
    symptoms: 'Douleurs thoraciques, essoufflement',
    intervention: 'Repos, hydratation, antalgiques',
    notes: 'Retour domicile anticipé'
  },
  {
    id: 3,
    date: '2025-12-28T22:00:00',
    type: 'Crise vaso-occlusive',
    severity: 'Sévère',
    duration: '6 heures',
    location: 'Urgences - Hôpital Tenon',
    symptoms: 'Douleurs abdominales intenses, vomissements',
    intervention: 'Hospitalisation 24h, morphine IV, réhydratation',
    notes: 'Episode de syndrome thoracique aigu'
  },
  {
    id: 4,
    date: '2025-12-05T14:00:00',
    type: 'Fatigue sévère',
    severity: 'Modérée',
    duration: '3 jours',
    location: 'Domicile',
    symptoms: 'Fatigue extrême, pâleur, essoufflement',
    intervention: 'Repos, supplémentation fer augmentée',
    notes: 'Taux hémoglobine à 9.2 g/dL'
  }
];

// Utilisateurs de démonstration
export const sampleUsers = [
  {
    id: 1,
    email: 'marie.traore@email.com',
    password: 'Demo123!', // Ne jamais stocker en clair en production
    role: 'patient',
    profile: sampleMedicalProfile
  },
  {
    id: 2,
    email: 'amadou.traore@email.com',
    password: 'Demo123!',
    role: 'proche',
    linkedPatient: 'marie.traore@email.com'
  },
  {
    id: 3,
    email: 'dr.diallo@hopital.fr',
    password: 'Demo123!',
    role: 'professionnel',
    specialite: 'Hématologie'
  }
];

// Fonction pour charger les données d'exemple
export const loadSampleData = () => {
  localStorage.setItem('medicalProfile', JSON.stringify(sampleMedicalProfile));
  localStorage.setItem('symptoms', JSON.stringify(sampleSymptoms));
  localStorage.setItem('reminders', JSON.stringify(sampleReminders));
  localStorage.setItem('crisisHistory', JSON.stringify(sampleCrisisHistory));
  localStorage.setItem('users', JSON.stringify(sampleUsers));
  
  // Créer un utilisateur connecté par défaut
  const currentUser = {
    email: 'marie.traore@email.com',
    role: 'patient',
    nom: 'Traoré',
    prenom: 'Marie-Nissi'
  };
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  
  console.log('✅ Données d\'exemple chargées avec succès !');
  console.log('👤 Utilisateur: marie.traore@email.com');
  console.log('🔑 Mot de passe: Demo123!');
  console.log('🔄 Rechargez la page pour voir les données.');
  
  return true;
};

// Fonction pour effacer toutes les données
export const clearAllData = () => {
  localStorage.removeItem('medicalProfile');
  localStorage.removeItem('symptoms');
  localStorage.removeItem('reminders');
  localStorage.removeItem('crisisHistory');
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
  
  console.log('🗑️ Toutes les données ont été effacées.');
  console.log('🔄 Rechargez la page pour recommencer.');
  
  return true;
};

// Exposer les fonctions globalement pour la console
if (typeof window !== 'undefined') {
  window.loadSampleData = loadSampleData;
  window.clearAllData = clearAllData;
  console.log('💡 Tapez loadSampleData() dans la console pour charger les données de démo');
  console.log('💡 Tapez clearAllData() pour effacer toutes les données');
}

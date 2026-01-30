import { createContext, useContext, useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';

const MedicalContext = createContext();

export const useMedical = () => {
  const context = useContext(MedicalContext);
  if (!context) {
    throw new Error('useMedical doit être utilisé dans un MedicalProvider');
  }
  return context;
};

export const MedicalProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Profil médical du patient
  const [medicalProfile, setMedicalProfile] = useState(() => {
    const saved = localStorage.getItem('medicalProfile');
    return saved ? JSON.parse(saved) : {
      // Informations personnelles
      prenom: '',
      nom: '',
      dateNaissance: '',
      age: '',
      sexe: '',
      telephone: '',
      email: '',
      adresse: '',
      
      // Informations médicales
      groupeSanguin: '',
      poids: '',
      taille: '',
      
      // Drépanocytose
      drepanocytose: {
        active: false,
        type: '',
        dateDebut: '',
        notes: ''
      },
      
      // Anémie
      anemie: {
        active: false,
        type: '',
        tauxHemoglobine: '',
        dateDepistage: '',
        notes: ''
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
      
      // Traitement en cours
      traitementEnCours: [],
      
      // Allergies
      allergies: [],
      
      // Contacts d'urgence
      contactsUrgence: [
        { nom: '', telephone: '', relation: '' }
      ],
      
      // Médecin traitant
      medecinTraitant: {
        nom: '',
        specialite: '',
        telephone: '',
        adresse: ''
      }
    };
  });

  // Historique des symptômes
  const [symptoms, setSymptoms] = useState(() => {
    const saved = localStorage.getItem('symptoms');
    return saved ? JSON.parse(saved) : [];
  });

  // Rappels
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('reminders');
    return saved ? JSON.parse(saved) : [];
  });

  // Historique des crises/malaises
  const [crisisHistory, setCrisisHistory] = useState(() => {
    const saved = localStorage.getItem('crisisHistory');
    return saved ? JSON.parse(saved) : [];
  });

  // Marquer le chargement comme terminé après l'initialisation
  useEffect(() => {
    setIsLoading(false);
  }, []);

  // Sauvegarder automatiquement dans localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('medicalProfile', JSON.stringify(medicalProfile));
    }
  }, [medicalProfile, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('symptoms', JSON.stringify(symptoms));
    }
  }, [symptoms, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('reminders', JSON.stringify(reminders));
    }
  }, [reminders, isLoading]);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('crisisHistory', JSON.stringify(crisisHistory));
    }
  }, [crisisHistory, isLoading]);

  // Fonctions pour gérer les symptômes
  const addSymptom = (symptom) => {
    const newSymptom = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...symptom
    };
    setSymptoms([...symptoms, newSymptom]);
  };

  const deleteSymptom = (id) => {
    setSymptoms(symptoms.filter(s => s.id !== id));
  };

  // Fonctions pour gérer les rappels
  const addReminder = (reminder) => {
    const newReminder = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...reminder
    };
    setReminders([...reminders, newReminder]);
  };

  const updateReminder = (id, updates) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, ...updates } : r
    ));
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const markReminderComplete = (id) => {
    updateReminder(id, { completed: true, completedAt: new Date().toISOString() });
  };

  // Fonctions pour gérer les crises
  const addCrisis = (crisis) => {
    const newCrisis = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...crisis
    };
    setCrisisHistory([...crisisHistory, newCrisis]);
  };

  const deleteCrisis = (id) => {
    setCrisisHistory(crisisHistory.filter(c => c.id !== id));
  };

  // Fonction pour mettre à jour le profil médical
  const updateMedicalProfile = (updates) => {
    setMedicalProfile({ ...medicalProfile, ...updates });
  };

  // Fonction pour obtenir les maladies actives
  const getActiveDiseases = () => {
    const diseases = [];
    if (medicalProfile.drepanocytose?.active) diseases.push('Drépanocytose');
    if (medicalProfile.anemie?.active) diseases.push('Anémie');
    if (medicalProfile.diabete?.active) diseases.push('Diabète');
    if (medicalProfile.epilepsie?.active) diseases.push('Épilepsie');
    if (medicalProfile.maladieCardiaque?.active) diseases.push('Maladie cardiaque');
    return diseases;
  };

  const value = {
    isLoading,
    medicalProfile,
    updateMedicalProfile,
    symptoms,
    addSymptom,
    deleteSymptom,
    reminders,
    addReminder,
    updateReminder,
    deleteReminder,
    markReminderComplete,
    crisisHistory,
    addCrisis,
    deleteCrisis,
    getActiveDiseases
  };

  return (
    <MedicalContext.Provider value={value}>
      {isLoading ? <LoadingSpinner message="Chargement de vos données médicales..." /> : children}
    </MedicalContext.Provider>
  );
};

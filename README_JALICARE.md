# 🏥 Jali Care - Dossier Médical d'Urgence

Application web médicale pour transmettre rapidement les informations concernant le patient en cas d'urgence. Jali Care permet de gérer plusieurs maladies graves et de faciliter l'intervention des secours.

## 🎯 Fonctionnalités principales

### 1. 🚨 Mode Urgence
- **Bouton "Urgence"** accessible depuis l'accueil
- **Fiche médicale simplifiée** avec toutes les informations essentielles
- **QR Code** à scanner par les urgences pour accès rapide
- **Accès sans mot de passe** pour intervention rapide

### 2. 👤 Profil Médical d'Urgence
- Informations personnelles (nom, groupe sanguin, date de naissance)
- **Maladies gérées** :
  - Anémie (type, taux d'hémoglobine)
  - Diabète (type 1, 2, gestationnel)
  - Épilepsie
  - Asthme
  - Maladies cardiaques
- Traitement en cours
- **Allergies** (affichage prioritaire)
- Contacts d'urgence
- Médecin traitant

### 3. 📊 Suivi des Symptômes
- **4 symptômes principaux** :
  - Fatigue
  - Étourdissements
  - Essoufflement
  - Palpitations
- Échelle d'intensité (0-10)
- **Graphiques interactifs** (Recharts) pour visualiser l'évolution
- Historique complet avec notes

### 4. ⏰ Rappels Médicaux
- Rappel prise de médicaments
- Rappel rendez-vous médicaux
- Rappel examens et analyses
- Système de répétition (quotidien, hebdomadaire, mensuel)
- Notifications visuelles

### 5. 📝 Historique des Crises
- Enregistrement des malaises, crises, chutes
- Classification par sévérité (léger, modéré, sévère)
- Contexte et circonstances
- Symptômes ressentis
- Intervention et traitement effectués
- **Statistiques** visuelles

### 6. 📄 Export & Partage
- **Export PDF** du profil médical complet
- Partage rapide avec médecin/hôpital
- Document formaté et professionnel
- Données confidentielles sécurisées

## 🚀 Installation

```bash
# Cloner le projet
cd jali-care

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Builder pour production
npm run build
```

## 🛠️ Technologies utilisées

- **React** 19.2.0 - Interface utilisateur
- **Vite** - Build tool ultra-rapide
- **React Router** - Navigation
- **Recharts** - Graphiques interactifs
- **jsPDF** - Export PDF
- **qrcode.react** - Génération QR codes
- **date-fns** - Gestion des dates
- **Firebase** - Backend (optionnel)

## 📱 Structure du projet

```
src/
├── components/       # Composants réutilisables
├── pages/           # Pages de l'application
│   ├── Home.jsx
│   ├── EmergencyMode.jsx
│   ├── MedicalProfile.jsx
│   ├── SymptomTracker.jsx
│   ├── Reminders.jsx
│   ├── CrisisHistory.jsx
│   └── ExportPDF.jsx
├── context/         # État global
│   └── MedicalContext.jsx
├── utils/           # Fonctions utilitaires
└── App.jsx          # Composant principal
```

## 💾 Stockage des données

Les données sont stockées **localement** dans le navigateur (localStorage) pour garantir :
- ✅ Confidentialité maximale
- ✅ Accès hors ligne
- ✅ Rapidité d'accès
- ✅ Aucune dépendance serveur

## 🔒 Sécurité & Confidentialité

- Données stockées uniquement sur l'appareil de l'utilisateur
- Pas de transmission vers des serveurs tiers
- Export PDF sécurisé
- Mode urgence accessible sans authentification (pour intervention rapide)

## 📲 Déclinaison Mobile

L'application est **responsive** et fonctionne sur :
- 📱 Smartphones (iOS & Android)
- 💻 Tablettes
- 🖥️ Ordinateurs

Pour une app mobile native, possibilité d'utiliser :
- **React Native** (recommandé)
- **Capacitor** ou **Cordova**

## ⚠️ Avertissement

Cette application ne remplace pas un avis médical professionnel. Elle est conçue comme un outil d'aide à la communication des informations médicales en cas d'urgence.

## 🤝 Contribution

Pour améliorer l'application :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/amelioration`)
3. Commit les changements (`git commit -m 'Ajout fonctionnalité'`)
4. Push (`git push origin feature/amelioration`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍⚕️ Support

Pour toute question ou suggestion :
- Créer une issue sur GitHub
- Contacter l'équipe de développement

---

**Jali Care** - Votre santé, notre priorité 🏥

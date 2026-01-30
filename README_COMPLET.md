# 🏥 Jali Care - Dossier Médical d'Urgence

## 📋 Vue d'ensemble

**Jali Care** est une application web progressive (PWA) conçue pour gérer et partager rapidement vos informations médicales essentielles en situation d'urgence. L'application permet aux patients de stocker leurs données médicales critiques et de les rendre accessibles instantanément aux professionnels de santé et aux proches en cas d'urgence.

---

## ✨ Fonctionnalités principales

### 1️⃣ **Gestion du profil patient**
- ✅ Création de compte sécurisé (patient, proche, professionnel de santé)
- ✅ Saisie et modification des informations personnelles
- ✅ Mise à jour des données en temps réel
- ✅ Suppression facile des contacts, allergies et traitements

### 2️⃣ **Dossier médical essentiel**
- ✅ Enregistrement des maladies graves/chroniques (anémie, diabète, épilepsie, etc.)
- ✅ Gestion des allergies médicamenteuses et alimentaires
- ✅ Suivi des traitements en cours avec posologie
- ✅ Groupe sanguin et antécédents médicaux
- ✅ Organisation optimisée pour lecture rapide en urgence

### 3️⃣ **Mode Urgence** 🚨
- ✅ Accès ultra-rapide aux informations vitales
- ✅ Affichage prioritaire des données critiques
- ✅ Interface simplifiée pour professionnels de santé
- ✅ Bouton d'urgence visible sur toutes les pages

### 4️⃣ **Bouton d'alerte d'urgence**
- ✅ Activation manuelle en un clic
- ✅ Envoi immédiat de SMS/appels aux contacts d'urgence
- ✅ Message personnalisé avec conditions médicales
- ✅ Partage via Web Share API (mobile)

### 5️⃣ **Notification automatique des proches**
- ✅ Enregistrement de plusieurs contacts d'urgence
- ✅ SMS automatique via API native du téléphone
- ✅ Proposition d'appel téléphonique direct
- ✅ Transmission des informations médicales critiques

### 6️⃣ **QR Code d'accès médical**
- ✅ Génération d'un QR code unique par profil
- ✅ Scan par professionnels de santé en urgence
- ✅ Page publique en mode lecture seule
- ✅ Accès sécurisé aux données sans login

### 7️⃣ **Gestion des rendez-vous**
- ✅ Liste de médecins spécialisés (cardiologie, hématologie, oncologie, etc.)
- ✅ Filtrage par spécialité médicale
- ✅ Réservation de créneaux horaires
- ✅ Calendrier intégré

### 8️⃣ **Suivi des symptômes**
- ✅ Enregistrement quotidien des symptômes
- ✅ Graphiques d'évolution (via Recharts)
- ✅ Notes et contexte détaillé
- ✅ Export des données

### 9️⃣ **Rappels médicaux**
- ✅ Gestion des rendez-vous médicaux
- ✅ Rappels de prises de médicaments
- ✅ Notifications de suivi
- ✅ Historique des rappels complétés

### 🔟 **Export PDF**
- ✅ Génération de dossier médical complet
- ✅ Format imprimable professionnel
- ✅ Inclusion de toutes les données critiques
- ✅ Partage facile avec médecins

---

## 🚀 Installation et démarrage

### Prérequis
- **Node.js** (v18 ou supérieur)
- **npm** ou **yarn**

### Installation

```bash
# Cloner le dépôt
git clone <url-du-repo>
cd jali-care

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build de production

```bash
# Créer le build optimisé
npm run build

# Prévisualiser le build
npm run preview
```

---

## 🆘 Guide d'utilisation en urgence

### Pour le patient

#### **Activation du bouton d'urgence**

1. **Accès rapide** : Cliquez sur le bouton 🚨 rouge en haut à droite ou sur le bouton flottant
2. **Page Mode Urgence** : Vos informations vitales s'affichent immédiatement
3. **Alerte automatique** : Cliquez sur "ENVOYER L'ALERTE D'URGENCE"
   - Un SMS sera envoyé à tous vos contacts d'urgence
   - Le message contient vos conditions médicales actuelles
   - Un appel téléphonique au premier contact vous sera proposé

#### **Configuration des contacts d'urgence**

1. Aller dans **Profil médical** (via navigation)
2. Défiler jusqu'à la section **Contacts d'urgence**
3. Remplir les informations :
   - Nom du contact
   - Numéro de téléphone (format international recommandé : +33...)
   - Relation (conjoint, parent, ami, etc.)
4. Cliquer sur **+ Ajouter un contact** pour ajouter d'autres contacts
5. **Enregistrer** le profil

💡 **Conseil** : Ajoutez au moins 2-3 contacts d'urgence pour plus de sécurité.

#### **Affichage du QR Code**

1. Accéder au **Mode Urgence** (🚨)
2. Défiler jusqu'à la section **QR Code d'urgence**
3. Cliquer sur **Afficher le QR Code**
4. Le QR code unique apparaît avec l'URL associée

✅ **Utilisation** : En cas d'urgence, les secours peuvent scanner ce QR code pour accéder instantanément à vos informations médicales.

---

### Pour les professionnels de santé

#### **Scanner le QR Code**

1. **Scanner** le QR code du patient avec votre smartphone/tablette
2. **Accès automatique** à la page publique sécurisée
3. **Consultation en mode lecture seule** :
   - Identité du patient
   - Groupe sanguin (affiché en grand)
   - Conditions médicales actives avec détails
   - **ALLERGIES** (section critique mise en évidence)
   - Traitement en cours
   - Contacts d'urgence (appel direct)
   - Médecin traitant

#### **Navigation dans le profil public**

- ✅ Toutes les informations sont en **mode lecture seule**
- ✅ Les sections critiques sont **visuellement prioritaires**
- ✅ Les **allergies** clignotent pour attirer l'attention
- ✅ **Appel direct** des contacts via boutons téléphone
- ✅ **Timestamp** de consultation pour traçabilité

---

## 🔐 Sécurité et confidentialité

### Données stockées localement
- Les données sont stockées dans le **localStorage** du navigateur
- Aucune transmission automatique vers un serveur externe
- **Mode hors ligne** : l'application fonctionne sans connexion Internet

### Authentification (en développement)
- Système de **login/signup** intégré
- Hash des mots de passe (à implémenter avec bcrypt)
- Rôles différenciés : patient, proche, professionnel
- **Firebase Authentication** prévue pour version finale

### Protection des données
- Accès QR code : **lecture seule**
- Pas de modification possible via la page publique
- Note de confidentialité médicale sur chaque page publique
- Conformité RGPD à venir

---

## 🧑‍⚕️ Spécialités médicales disponibles

L'application inclut des médecins spécialisés dans :

- **Cardiologie** : maladies cardiaques
- **Hématologie** : drépanocytose, anémie, troubles sanguins
- **Oncologie** : cancer, traitements oncologiques
- **Dermatologie** : problèmes de peau
- **Neurologie** : épilepsie, troubles neurologiques

---

## 📱 Technologies utilisées

- **React 19** : Framework frontend
- **React Router DOM** : Navigation
- **Vite** : Build tool ultra-rapide
- **Recharts** : Graphiques de symptômes
- **qrcode.react** : Génération de QR codes
- **jsPDF** : Export PDF
- **date-fns** : Gestion des dates
- **Firebase** (prévu) : Authentication et backend
- **LocalStorage** : Stockage local des données

---

## 📂 Structure du projet

```
jali-care/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── Navigation.jsx   # Navigation bottom bar
│   │   ├── WelcomeModal.jsx # Modal de bienvenue
│   │   ├── Toast.jsx        # Notifications
│   │   └── LoadingSpinner.jsx
│   ├── pages/               # Pages de l'application
│   │   ├── Home.jsx         # Accueil avec médecins
│   │   ├── EmergencyMode.jsx # Mode urgence
│   │   ├── EmergencyPublic.jsx # Vue publique QR code
│   │   ├── MedicalProfile.jsx # Profil médical
│   │   ├── SymptomTracker.jsx # Suivi symptômes
│   │   ├── Reminders.jsx    # Rappels
│   │   ├── Appointment.jsx  # Réservation RDV
│   │   ├── ExportPDF.jsx    # Export PDF
│   │   ├── Login.jsx        # Connexion
│   │   └── Signup.jsx       # Inscription
│   ├── context/
│   │   └── MedicalContext.jsx # State management
│   ├── utils/
│   │   └── sampleData.js    # Données de démonstration
│   ├── App.jsx              # Point d'entrée
│   └── main.jsx
├── public/                  # Assets statiques
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Développement futur

### Roadmap

- [ ] **Authentification Firebase** complète
- [ ] **Chiffrement end-to-end** des données médicales
- [ ] **Notifications Push** pour rappels
- [ ] **Synchronisation cloud** multi-appareils
- [ ] **Partage sécurisé** avec médecins via lien temporaire
- [ ] **Historique des modifications** du profil
- [ ] **Mode offline** complet avec Service Worker
- [ ] **Application mobile native** (React Native)
- [ ] **Intégration calendriers** (Google Calendar, iCal)
- [ ] **Export FHIR** (standard interopérabilité santé)

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

## 📞 Support

Pour toute question ou problème :

- **Email** : support@jalicare.com (à configurer)
- **Issues GitHub** : Ouvrir une issue sur le dépôt
- **Documentation** : Consulter ce README

---

## ⚠️ Avertissement médical

**Jali Care** est un outil d'aide à la gestion des informations médicales personnelles. Il ne remplace en aucun cas :
- Une consultation médicale professionnelle
- Un diagnostic médical
- Un traitement médical prescrit par un professionnel

En cas d'urgence vitale, **appelez immédiatement les secours** (15, 112, ou votre numéro d'urgence local).

---

## 🙏 Remerciements

Merci à tous les professionnels de santé et patients qui ont contribué aux retours sur cette application.

---

**Développé avec ❤️ pour sauver des vies**

*Version 1.0.0 - Janvier 2026*

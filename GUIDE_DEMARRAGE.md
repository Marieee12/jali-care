# 🚀 Guide de démarrage rapide - Jali Care

## ✅ Installation terminée !

Votre application médicale **Jali Care** est prête à être utilisée.

## 🌐 Accéder à l'application

L'application tourne sur : **http://localhost:5174/**

## 📋 Fonctionnalités disponibles

### 1. 🏠 Page d'accueil
- Vue d'ensemble du profil médical
- Bouton d'urgence bien visible
- Accès rapide à toutes les fonctionnalités

### 2. 🚨 Mode Urgence (`/urgence`)
- Affichage de toutes les informations critiques
- QR Code pour les secours
- Contacts d'urgence
- Allergies en évidence

### 3. 👤 Profil Médical (`/profil`)
- Remplir vos informations personnelles
- Déclarer vos maladies (anémie, diabète, épilepsie, asthme, cardiaque)
- Ajouter traitements et allergies
- Enregistrer contacts d'urgence

### 4. 📊 Suivi Symptômes (`/symptomes`)
- Enregistrer vos symptômes quotidiens
- Visualiser l'évolution en graphiques
- Consulter l'historique

### 5. ⏰ Rappels (`/rappels`)
- Créer des rappels de médicaments
- Planifier rendez-vous médicaux
- Gérer les répétitions

### 6. 📝 Historique (`/historique`)
- Documenter les crises et malaises
- Statistiques visuelles
- Suivi détaillé

### 7. 📄 Export (`/export`)
- Télécharger votre dossier en PDF
- Partager avec médecins

## 🧪 Tester avec des données d'exemple

Pour tester rapidement l'application :

1. Ouvrez la console du navigateur (F12)
2. Copiez-collez ce code :

```javascript
// Charger les données d'exemple
import { loadSampleData } from './src/utils/sampleData.js';
loadSampleData();
```

Ou directement dans la console :

```javascript
// Données d'exemple manuelles
localStorage.setItem('medicalProfile', JSON.stringify({
  nom: 'Doe',
  prenom: 'John',
  dateNaissance: '1985-03-15',
  groupeSanguin: 'A+',
  anemie: { active: true, type: 'Ferriprive', tauxHemoglobine: '10 g/dL' },
  allergies: ['Pénicilline'],
  contactsUrgence: [{ nom: 'Jane Doe', telephone: '0612345678', relation: 'Épouse' }]
}));
location.reload();
```

## 🎨 Personnalisation

### Couleurs (dans `App.css`)
- `--primary` : Couleur principale (bleu)
- `--emergency` : Couleur urgence (rouge)
- `--secondary` : Couleur secondaire (vert)

### Logo
Remplacez le fichier dans `public/` ou modifiez le titre dans `index.html`

## 📱 Version mobile

L'application est **responsive** et fonctionne sur mobile :
- Ouvrez `http://localhost:5174/` sur votre smartphone
- Ajoutez à l'écran d'accueil pour un accès rapide

## 🔧 Commandes utiles

```bash
# Lancer l'application
npm run dev

# Builder pour production
npm run build

# Prévisualiser la version de production
npm run preview

# Vérifier les erreurs
npm run lint
```

## 💡 Conseils d'utilisation

1. **Remplissez d'abord votre profil** (`/profil`)
2. **Testez le mode urgence** pour vérifier les infos
3. **Enregistrez régulièrement vos symptômes**
4. **Configurez vos rappels** de traitement
5. **Exportez votre PDF** et conservez-le

## 🆘 En cas d'urgence réelle

1. Cliquez sur le bouton rouge **"MODE URGENCE"**
2. Montrez l'écran aux secours
3. Ils peuvent scanner le QR Code si disponible
4. Toutes les infos critiques sont visibles

## 📞 Contacts d'urgence France

- SAMU : **15**
- Pompiers : **18**
- Numéro d'urgence européen : **112**

## 🔐 Vos données

- **Stockées localement** sur votre appareil
- **Aucun serveur** : confidentialité totale
- **Sauvegardez régulièrement** via export PDF

## 🐛 Problèmes connus

Si l'application ne se lance pas :
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📚 Documentation technique

Structure du projet :
```
src/
├── pages/          → Pages de l'application
├── context/        → Gestion d'état (MedicalContext)
├── utils/          → Fonctions utilitaires
├── App.jsx         → Composant principal
└── App.css         → Styles globaux
```

## ✨ Prochaines améliorations possibles

- [ ] Notifications push pour rappels
- [ ] Synchronisation cloud (Firebase)
- [ ] Mode hors-ligne amélioré
- [ ] Support multi-langues
- [ ] Reconnaissance vocale
- [ ] Partage sécurisé par lien
- [ ] Version mobile native (React Native)

## 📧 Support

Pour toute question :
- GitHub Issues
- Documentation complète dans `README_JALICARE.md`

---

**Bon développement ! 🏥💙**

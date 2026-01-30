# 📱 Jali Care - Commandes Rapides Mobile

## 🚀 Démarrage Rapide

### Développement Web
```bash
npm run dev
```
Ouvre l'app en mode web sur http://localhost:5173

---

## 📱 Développement Mobile

### Build et Synchronisation
```bash
npm run build:mobile
```
✅ Build l'app web + Synchronise avec Android/iOS

### Ouvrir les IDEs
```bash
# Android Studio
npm run open:android

# Xcode (iOS - nécessite macOS et espace disque)
npm run open:ios
```

### Build et Run Direct
```bash
# Android
npm run run:android

# iOS
npm run run:ios
```

---

## 🔧 Commandes Utiles

### Synchronisation Manuelle
```bash
npx cap sync
```
Copie le build web vers les platforms natives

### Copie Uniquement
```bash
npx cap copy
```
Copie sans mise à jour des plugins

### Mise à Jour des Plugins
```bash
npx cap update
```
Met à jour tous les plugins Capacitor

---

## 🐛 Résolution de Problèmes

### Nettoyer et Rebuild
```bash
# Nettoyer node_modules
rm -rf node_modules package-lock.json
npm install

# Rebuild complet
npm run build:mobile
```

### Nettoyer Gradle (Android)
```bash
cd android
./gradlew clean
cd ..
npm run build:mobile
```

### Libérer Espace Disque (pour iOS)
```bash
# Cache npm
npm cache clean --force

# Cache Gradle
rm -rf ~/.gradle/caches/

# Xcode (si installé)
rm -rf ~/Library/Developer/Xcode/DerivedData/
rm -rf ~/Library/Developer/Xcode/Archives/
```

---

## 📦 Build Production

### Android APK (Test)
```bash
npm run build:mobile
npx cap open android
```
Puis dans Android Studio :
**Build > Build Bundle(s) / APK(s) > Build APK(s)**

### Android AAB (Play Store)
```bash
npm run build:mobile
npx cap open android
```
Puis dans Android Studio :
**Build > Generate Signed Bundle / APK**

### iOS (App Store)
```bash
npm run build:mobile
npx cap open ios
```
Puis dans Xcode :
**Product > Archive**

---

## 🎯 Workflow Recommandé

### 1. Développement
```bash
# Développer en mode web (plus rapide)
npm run dev
```

### 2. Test Mobile Périodique
```bash
# Tester sur émulateur/device
npm run build:mobile
npm run open:android
```

### 3. Before Commit
```bash
# Vérifier que tout compile
npm run build:mobile
```

---

## 📊 Vérifier l'État

### Voir les Plugins Installés
```bash
npx cap ls
```

### Voir les Platforms
```bash
npx cap ls
```

### Voir la Config
```bash
cat capacitor.config.json
```

---

## 🔐 Permissions

### Vérifier les Permissions Android
```bash
cat android/app/src/main/AndroidManifest.xml | grep permission
```

### Vérifier les Permissions iOS
```bash
cat ios/App/App/Info.plist | grep -A1 "Usage"
```

---

## 📱 Test sur Appareil Réel

### Android via USB
```bash
# 1. Activer mode développeur sur le téléphone
# 2. Activer débogage USB
# 3. Connecter en USB
# 4. Autoriser le débogage sur le téléphone

npm run run:android
```

### Android via WiFi (ADB Wireless)
```bash
# Sur le téléphone : Paramètres > Options développeur > Débogage sans fil
adb pair <IP:PORT>  # Code affiché sur le téléphone
adb connect <IP:PORT>
npm run run:android
```

### iOS via USB (macOS + Xcode)
```bash
# 1. Connecter l'iPhone
# 2. Faire confiance à l'ordinateur
# 3. Dans Xcode, sélectionner votre iPhone

npm run run:ios
```

---

## 📋 Checklist Avant Publication

- [ ] `npm run build:mobile` sans erreurs
- [ ] Testé sur émulateur Android
- [ ] Testé sur appareil Android réel
- [ ] Testé sur simulateur iOS (si disponible)
- [ ] Testé sur iPhone réel (si disponible)
- [ ] Notifications natives fonctionnent
- [ ] Partage natif fonctionne
- [ ] Feedback haptique OK
- [ ] Toutes les pages se chargent correctement
- [ ] Icônes et splash screen configurés
- [ ] Version mise à jour dans `package.json`

---

## 🆘 Aide

### Voir les Logs

**Android (via ADB)**
```bash
adb logcat | grep -i capacitor
```

**Android (via Chrome)**
1. Connecter le device
2. Ouvrir Chrome
3. Aller sur `chrome://inspect`
4. Cliquer sur "inspect" sous votre app

**iOS (via Safari - macOS)**
1. Safari > Develop > [Votre iPhone] > [App Name]

---

## 📚 Documentation Complète

Pour plus de détails, consultez :
- `README_MOBILE.md` - Vue d'ensemble et setup
- `GUIDE_APPLICATION_MOBILE.md` - Guide complet et intégration

---

**Bonne développement ! 🚀**

# 📱 Guide Application Mobile - Jali Care

## ✅ Configuration Capacitor Complétée

Votre application web Jali Care est maintenant prête à être déployée comme **application mobile native** sur Android et iOS !

### 📦 Ce qui a été installé

#### Packages Capacitor
- `@capacitor/core` - Core Capacitor
- `@capacitor/cli` - CLI pour gérer les platforms
- `@capacitor/android` - Platform Android
- `@capacitor/ios` - Platform iOS (à installer quand espace disque libéré)

#### Plugins Natifs
- `@capacitor/local-notifications` - Notifications locales
- `@capacitor/share` - Partage natif
- `@capacitor/app` - Lifecycle et infos app
- `@capacitor/haptics` - Vibrations/feedback haptique
- `@capacitor/status-bar` - Gestion barre de statut

### 🗂️ Structure du Projet

```
jali-care/
├── android/                    # ✅ Project Android (créé)
├── ios/                        # ⚠️  À créer (manque d'espace disque)
├── dist/                       # Build web (source pour mobile)
├── capacitor.config.json       # Configuration Capacitor
├── src/
│   └── hooks/
│       ├── useNativeNotifications.js  # 🆕 Hook notifications
│       └── useNativeFeatures.js       # 🆕 Hook fonctionnalités natives
└── ...
```

---

## 🚀 Comment Utiliser l'App Mobile

### 1️⃣ Build Web → Synchronisation Mobile

Chaque fois que vous modifiez le code, vous devez rebuilder et synchroniser :

```bash
# Build l'app web
npm run build

# Synchronise avec les platforms mobiles
npx cap sync
```

**Raccourci complet :**
```bash
npm run build && npx cap sync
```

---

### 2️⃣ Ouvrir et Tester sur Android

#### Ouvrir Android Studio
```bash
npx cap open android
```

Cela ouvre Android Studio avec votre projet. Ensuite :
1. Attendez que Gradle sync se termine
2. Sélectionnez un émulateur ou connectez un appareil physique
3. Cliquez sur le bouton **Run** (▶️)

#### Tester sur un appareil physique
1. Activez le **mode développeur** sur votre téléphone Android
2. Activez le **débogage USB**
3. Connectez le téléphone en USB
4. Dans Android Studio, sélectionnez votre appareil
5. Lancez l'app

---

### 3️⃣ Ouvrir et Tester sur iOS (macOS uniquement)

⚠️ **Problème actuel** : Manque d'espace disque (330Mo restants).

**Actions à faire :**
1. Libérer au moins 2-3 GB :
   ```bash
   # Nettoyer cache npm
   npm cache clean --force
   
   # Nettoyer Gradle (si Android Studio installé)
   rm -rf ~/.gradle/caches/
   
   # Nettoyer archives Xcode (si installé)
   rm -rf ~/Library/Developer/Xcode/Archives/
   
   # Nettoyer DerivedData Xcode
   rm -rf ~/Library/Developer/Xcode/DerivedData/
   ```

2. Puis ajouter iOS :
   ```bash
   npx cap add ios
   ```

3. Ouvrir Xcode :
   ```bash
   npx cap open ios
   ```

4. Dans Xcode :
   - Sélectionnez votre équipe de développement (Apple Developer)
   - Sélectionnez un simulateur iOS ou un appareil physique
   - Cliquez sur **Run** (▶️)

---

## 🔧 Intégration des Fonctionnalités Natives

### 📬 Notifications Locales

Utilisez le hook `useNativeNotifications` dans vos composants :

```javascript
import { useNativeNotifications } from '../hooks/useNativeNotifications';

function Reminders() {
  const { 
    scheduleNotification, 
    cancelNotification,
    isNative 
  } = useNativeNotifications();

  const handleAddReminder = async (reminder) => {
    // Planifie la notification native
    const scheduled = await scheduleNotification(reminder);
    
    if (scheduled) {
      console.log('✅ Notification planifiée');
    } else {
      console.log('⚠️ Fallback web (pas de notif native)');
    }
  };

  return (
    <div>
      {isNative && <p>Mode natif activé 📱</p>}
      {/* ... */}
    </div>
  );
}
```

### 📤 Partage Natif

Utilisez le hook `useNativeFeatures` :

```javascript
import { useNativeFeatures } from '../hooks/useNativeFeatures';

function EmergencyMode() {
  const { share, triggerEmergencyHaptic } = useNativeFeatures();

  const handleShare = async () => {
    await share({
      title: 'Urgence Médicale',
      text: 'Profil médical d\'urgence',
      url: window.location.href
    });
  };

  const handleEmergency = async () => {
    // Vibration d'urgence
    await triggerEmergencyHaptic();
    // ... reste du code
  };

  return <button onClick={handleShare}>Partager</button>;
}
```

### 📞 Appels et SMS

Les liens `tel:` et `sms:` fonctionnent automatiquement :

```javascript
import { useNativeFeatures } from '../hooks/useNativeFeatures';

function EmergencyContacts({ contact }) {
  const { openUrl, triggerHaptic } = useNativeFeatures();

  const handleCall = () => {
    triggerHaptic(); // Feedback tactile
    openUrl(`tel:${contact.phone}`);
  };

  const handleSMS = () => {
    triggerHaptic();
    openUrl(`sms:${contact.phone}?body=Urgence médicale`);
  };

  return (
    <>
      <button onClick={handleCall}>📞 Appeler</button>
      <button onClick={handleSMS}>💬 SMS</button>
    </>
  );
}
```

---

## 🎨 Configuration Visuelle

### Icône et Splash Screen

Créez vos assets dans `public/` :
- `icon.png` - 1024x1024px
- `splash.png` - 2732x2732px

Puis générez automatiquement :
```bash
npm install @capacitor/assets --save-dev
npx capacitor-assets generate
```

Ou configurez manuellement dans `capacitor.config.json` (déjà fait) :
```json
{
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 2000,
      "backgroundColor": "#ec4899",
      "showSpinner": false
    }
  }
}
```

### Barre de Statut

Dans `App.jsx`, ajoutez :
```javascript
import { useEffect } from 'react';
import { useNativeFeatures } from './hooks/useNativeFeatures';

function App() {
  const { setStatusBarColor, setStatusBarStyle } = useNativeFeatures();

  useEffect(() => {
    setStatusBarColor('#ec4899'); // Rose Jali Care
    setStatusBarStyle(false); // Light content
  }, []);

  return <div>...</div>;
}
```

---

## 📋 Workflow de Développement

### Développement Quotidien

1. **Développez en mode web** (plus rapide) :
   ```bash
   npm run dev
   ```

2. **Testez les fonctionnalités natives** périodiquement :
   ```bash
   npm run build && npx cap sync
   npx cap open android
   ```

3. **Commit et push** :
   ```bash
   git add .
   git commit -m "feat: ajout notifications natives"
   git push
   ```

### Avant une Release

1. **Build production** :
   ```bash
   npm run build
   ```

2. **Synchronisez** :
   ```bash
   npx cap sync
   ```

3. **Testez sur appareils réels** (Android + iOS)

4. **Générez les APK/AAB ou IPA** :
   - Android : Build > Generate Signed Bundle/APK dans Android Studio
   - iOS : Product > Archive dans Xcode

---

## 🔐 Permissions Natives

### Android (`android/app/src/main/AndroidManifest.xml`)

Les permissions sont automatiquement ajoutées par les plugins, mais vérifiez :
```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.CALL_PHONE" />
```

### iOS (`ios/App/App/Info.plist`)

Ajoutez les descriptions pour App Store :
```xml
<key>NSCameraUsageDescription</key>
<string>Pour scanner les QR codes médicaux</string>
<key>NSUserNotificationsUsageDescription</key>
<string>Pour les rappels de médicaments et rendez-vous</string>
```

---

## 🐛 Débogage

### Logs Android
```bash
# Console Android
npx cap run android

# Ou dans Android Studio : View > Tool Windows > Logcat
```

### Logs iOS
```bash
# Console iOS
npx cap run ios

# Ou dans Xcode : View > Debug Area > Show Debug Area
```

### Logs Web (Chrome DevTools)
Sur Android, connectez le device et allez sur `chrome://inspect`

---

## 📦 Build Production

### Android (APK pour tests)
1. Ouvrir Android Studio
2. Build > Build Bundle(s) / APK(s) > Build APK(s)
3. Fichier dans `android/app/build/outputs/apk/debug/app-debug.apk`

### Android (AAB pour Play Store)
1. Créer un keystore :
   ```bash
   keytool -genkey -v -keystore jali-care.keystore -alias jalicare -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Configurer `android/app/build.gradle`
3. Build > Generate Signed Bundle
4. Upload sur Google Play Console

### iOS (pour App Store)
1. Xcode > Product > Archive
2. Distribute App > App Store Connect
3. Upload et soumettez via App Store Connect

---

## ⚠️ Problèmes Connus

### 1. Espace Disque Insuffisant
**Problème** : iOS platform pas créée (330Mo restants)
**Solution** : Voir section "Ouvrir et Tester sur iOS" ci-dessus

### 2. Gradle Download Failed
**Problème** : "No space left on device" lors du sync Gradle
**Solution** : Libérer espace, ou sync manuellement dans Android Studio

### 3. Page Rappels ne s'affiche pas
**Vérifier** :
- Le fichier `src/pages/Reminders.jsx` existe
- Le composant est importé dans les routes
- Il n'y a pas d'erreurs dans la console

---

## 🎯 Prochaines Étapes

- [ ] Libérer espace disque pour iOS
- [ ] Tester notifications locales sur appareil réel
- [ ] Configurer icônes et splash screen
- [ ] Tester partage natif avec QR code
- [ ] Ajouter feedback haptique sur bouton urgence
- [ ] Build APK de test
- [ ] Tester sur plusieurs appareils Android
- [ ] Préparer assets pour stores (screenshots, description)

---

## 📚 Resources

- [Documentation Capacitor](https://capacitorjs.com/docs)
- [Local Notifications Plugin](https://capacitorjs.com/docs/apis/local-notifications)
- [Share Plugin](https://capacitorjs.com/docs/apis/share)
- [Capacitor Assets Generator](https://github.com/ionic-team/capacitor-assets)

---

**Besoin d'aide ?** Contactez l'équipe de développement Jali Care 💙

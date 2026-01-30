# 🚀 Guide de déploiement - Jali Care

## Options de déploiement

### 1. 🌐 Vercel (Recommandé - Gratuit)

Le plus simple et rapide pour déployer une app React + Vite.

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer
vercel
```

Configuration automatique :
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework: Vite

URL : `https://jali-care.vercel.app`

### 2. 📦 Netlify (Gratuit)

Excellente alternative avec CI/CD intégré.

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer
netlify deploy --prod
```

Ou via interface web :
1. Aller sur https://netlify.com
2. "Import from Git"
3. Sélectionner votre repo
4. Build: `npm run build`
5. Publish: `dist`

### 3. 🔥 Firebase Hosting

Parfait si vous utilisez déjà Firebase.

```bash
# Installer Firebase CLI
npm install -g firebase-tools

# Se connecter
firebase login

# Initialiser
firebase init hosting

# Configuration :
# - Public directory: dist
# - Single-page app: Yes
# - Builds: No (Vite s'en charge)

# Builder
npm run build

# Déployer
firebase deploy
```

### 4. 📱 GitHub Pages

Gratuit avec GitHub.

```bash
# Installer gh-pages
npm install --save-dev gh-pages

# Ajouter dans package.json
{
  "homepage": "https://username.github.io/jali-care",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

# Déployer
npm run deploy
```

### 5. 🐳 Docker

Pour hébergement personnalisé.

```dockerfile
# Dockerfile
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Builder l'image
docker build -t jali-care .

# Lancer
docker run -p 80:80 jali-care
```

## 📱 Progressive Web App (PWA)

Pour transformer en PWA :

```bash
# Installer le plugin Vite PWA
npm install -D vite-plugin-pwa
```

```javascript
// vite.config.js
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Jali Care',
        short_name: 'JaliCare',
        description: 'Dossier médical d\'urgence',
        theme_color: '#2563eb',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

## 📲 App Mobile Native

### React Native (Recommandé)

```bash
# Installer React Native CLI
npx create-expo-app jali-care-mobile

# Ou avec React Native CLI
npx react-native init JaliCareMobile
```

Réutiliser la logique :
- `src/context/MedicalContext.jsx` → Identique
- `src/utils/` → Identique
- Adapter les composants UI pour React Native

### Capacitor

```bash
# Installer Capacitor
npm install @capacitor/core @capacitor/cli
npx cap init

# Ajouter les plateformes
npx cap add android
npx cap add ios

# Builder
npm run build

# Copier les assets
npx cap copy

# Ouvrir dans IDE natif
npx cap open android
npx cap open ios
```

## 🔐 Variables d'environnement

Créer `.env` pour la production :

```env
VITE_APP_NAME=Jali Care
VITE_APP_VERSION=1.0.0
VITE_EMERGENCY_NUMBER=15
VITE_FIREBASE_API_KEY=your_key_here
```

## ⚡ Optimisations production

### 1. Build optimisé

```bash
npm run build

# Vérifier la taille
npm run preview
```

### 2. Compression

Dans `vite.config.js` :

```javascript
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
```

### 3. CDN pour assets

Utiliser un CDN pour les images statiques.

## 🔒 Sécurité

### Headers de sécurité

Pour Netlify, créer `netlify.toml` :

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "no-referrer"
```

## 📊 Analytics (Optionnel)

### Google Analytics

```bash
npm install react-ga4
```

```javascript
// src/utils/analytics.js
import ReactGA from 'react-ga4';

export const initGA = () => {
  ReactGA.initialize('G-XXXXXXXXXX');
};

export const logPageView = () => {
  ReactGA.send({ hitType: "pageview", page: window.location.pathname });
};
```

## 🧪 Tests avant déploiement

```bash
# Build local
npm run build

# Tester le build
npm run preview

# Vérifier les erreurs
npm run lint

# Tester sur mobile (avec ngrok)
npx ngrok http 5174
```

## ✅ Checklist déploiement

- [ ] Tests en local OK
- [ ] Build sans erreurs
- [ ] Images optimisées
- [ ] Variables d'env configurées
- [ ] Analytics configuré (si souhaité)
- [ ] PWA manifest configuré
- [ ] Headers sécurité en place
- [ ] Domaine personnalisé configuré
- [ ] SSL/HTTPS activé
- [ ] Backup des données créé

## 🌍 Domaine personnalisé

### Acheter un domaine
- Namecheap, Gandi, OVH, etc.
- Ex : `jalicare.fr`

### Configuration DNS
Pointer vers votre hébergeur :
- Vercel : Ajouter domaine dans dashboard
- Netlify : Ajouter domaine dans settings
- Firebase : `firebase hosting:sites:create`

## 📱 App Stores

### Google Play Store
1. Créer compte développeur ($25 une fois)
2. Builder avec Capacitor/React Native
3. Créer listing
4. Soumettre pour review

### Apple App Store
1. Créer compte développeur ($99/an)
2. Builder avec Xcode
3. Créer listing dans App Store Connect
4. Soumettre pour review

## 🎯 Monitoring

### Sentry (Erreurs)
```bash
npm install @sentry/react
```

### Uptime monitoring
- UptimeRobot (gratuit)
- Pingdom
- StatusCake

## 💡 Conseils

1. **Commencer simple** : Déployer sur Vercel/Netlify d'abord
2. **Tester mobile** : Vérifier responsive
3. **PWA** : Installer sur mobile pour tester
4. **Backup** : Exporter les données régulièrement
5. **Version** : Utiliser semantic versioning

---

**Bonne chance pour le déploiement ! 🚀**

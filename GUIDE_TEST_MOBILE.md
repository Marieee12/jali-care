# 📱 Guide de Test Mobile - Jali Care

## 🚀 Démarrage Rapide

### 1. Lancer l'application
```bash
npm run dev
```
L'app sera accessible sur `http://localhost:5174`

## 🔧 Tester avec Chrome DevTools

### Méthode 1: Mode Responsive
1. Ouvrir Chrome et accéder à `http://localhost:5174`
2. Appuyez sur **F12** (ou Cmd+Option+I sur Mac)
3. Cliquez sur l'icône **📱 Toggle device toolbar** (Ctrl+Shift+M / Cmd+Shift+M)
4. Choisir un appareil:
   - **iPhone SE** (375 x 667) - Petit écran
   - **iPhone 12 Pro** (390 x 844) - Standard
   - **iPhone 14 Pro Max** (428 x 926) - Grand écran
   - **Pixel 5** (393 x 851) - Android
   - **iPad Mini** (768 x 1024) - Tablette

### Méthode 2: Taille personnalisée
1. Dans la barre DevTools, sélectionner **"Responsive"**
2. Entrer dimensions manuellement:
   - **320px** - Très petit (iPhone 5/SE anciens)
   - **375px** - iPhone standard
   - **414px** - iPhone Plus
   - **768px** - Tablette

### Méthode 3: Rotation
- Cliquer sur l'icône **🔄** pour alterner portrait/paysage

## ✅ Checklist de Test

### Navigation
- [ ] La bottom navigation s'affiche uniquement sur mobile (<768px)
- [ ] Les icônes sont cliquables facilement (44px minimum)
- [ ] L'état actif est clairement visible
- [ ] La navigation disparaît sur desktop

### Page d'accueil (Home)
- [ ] Header avec avatar et notification visibles
- [ ] Barre de recherche responsive
- [ ] Carte rendez-vous s'affiche bien
- [ ] Grille docteurs: 2 colonnes sur petit mobile
- [ ] Bouton urgence flottant accessible
- [ ] Filtres spécialités scrollent horizontalement

### Page d'urgence (Emergency)
- [ ] Banner rouge bien dimensionné
- [ ] Groupe sanguin en gros
- [ ] Boutons appel/SMS pleine largeur
- [ ] QR code visible et scannable
- [ ] Contacts en liste (1 colonne)

### Profil médical (Medical Profile)
- [ ] Formulaires en colonne unique
- [ ] Champs suffisamment grands (44px+)
- [ ] Boutons delete en pleine largeur
- [ ] Pas de zoom automatique lors du focus input

### Connexion/Inscription (Auth)
- [ ] Formulaire centré et responsive
- [ ] Inputs ne déclenchent pas de zoom iOS (16px font)
- [ ] Bouton submit pleine largeur
- [ ] Messages d'erreur bien visibles

### Rendez-vous (Appointment)
- [ ] Grille horaires: 2-3 colonnes selon taille
- [ ] Slots facilement cliquables
- [ ] Formulaire en colonne
- [ ] Bouton confirmer visible

### Symptômes (Symptoms)
- [ ] Formulaire d'ajout accessible
- [ ] Liste symptômes en colonne
- [ ] Dates et sélecteurs fonctionnent bien

### Rappels (Reminders)
- [ ] Actions en colonne
- [ ] Boutons pleine largeur
- [ ] Formulaire optimisé

## 🎯 Tests de Touch Targets

### Objectif: Vérifier que tous les éléments cliquables font au minimum 44x44px

1. Activer DevTools → **Settings** (⚙️) → **Show rulers**
2. Mesurer visuellement:
   - Boutons navigation: ≥44px
   - Liens: ≥44px height
   - Inputs: ≥44px height
   - Boutons urgence: ≥48px

### Zones critiques à tester:
- ✅ Bouton urgence flottant
- ✅ Items bottom navigation
- ✅ Boutons d'action (sauvegarder, supprimer, etc.)
- ✅ Liens "Voir tout"
- ✅ Créneaux horaires rendez-vous

## 📐 Tests de Breakpoints

### Breakpoint 768px (Tablet → Mobile)
1. Redimensionner à **769px** de largeur
   - Bottom nav invisible ✅
   - Grille docteurs: 3+ colonnes ✅
   
2. Redimensionner à **768px**
   - Bottom nav visible ✅
   - Grille docteurs: 2 colonnes ✅
   - Boutons pleine largeur ✅

### Breakpoint 480px (Mobile → Petit Mobile)
1. Redimensionner à **481px**
   - Layout mobile standard ✅
   
2. Redimensionner à **480px**
   - Textes plus petits ✅
   - Padding réduit ✅
   - Boutons urgence légèrement ajustés ✅

## 🔍 Tests spécifiques iOS

### Simulation Safari iOS dans DevTools
1. Mode device → Choisir iPhone
2. Ouvrir **Console** → Taper:
```javascript
navigator.userAgent
```
3. Vérifier viewport:
```javascript
window.innerWidth
window.innerHeight
```

### Points à vérifier (iOS specific):
- [ ] Pas de zoom sur focus input (font-size ≥16px)
- [ ] Theme color dans barre d'adresse
- [ ] Safe area respectée (encoches iPhone X+)
- [ ] Pas de highlight bleu au tap
- [ ] Boutons natifs iOS stylés correctement

### Simuler encoche iPhone X+
```css
/* Vérifier dans DevTools que ça s'applique */
padding-bottom: env(safe-area-inset-bottom);
```

## 📱 Test sur Appareil Réel

### Option 1: Tunnel local (ngrok)
```bash
# Installer ngrok (si pas déjà fait)
npm install -g ngrok

# Dans un terminal, démarrer l'app
npm run dev

# Dans un autre terminal, créer tunnel
ngrok http 5174
```
Ouvrir l'URL ngrok sur votre téléphone.

### Option 2: Réseau local
1. Trouver votre IP locale:
   ```bash
   # Mac/Linux
   ifconfig | grep inet
   
   # Windows
   ipconfig
   ```
2. Sur votre téléphone (même WiFi), ouvrir:
   ```
   http://[VOTRE_IP]:5174
   ```
   Exemple: `http://192.168.1.100:5174`

### Option 3: Vite network mode
```bash
npm run dev -- --host
```
Vite affichera une URL réseau accessible depuis votre mobile.

## ✨ Tests d'Interaction

### Gestures & Touch
- [ ] **Tap**: Tous les boutons répondent au premier tap
- [ ] **Scroll**: Fluide sur toutes les pages
- [ ] **Swipe**: Cards docteurs swipables (si implémenté)
- [ ] **Pinch zoom**: Désactivé sur formulaires
- [ ] **Long press**: Pas d'effets indésirables

### Performance
- [ ] Animations fluides (60fps)
- [ ] Pas de lag au scroll
- [ ] Transitions smooth
- [ ] Chargement rapide

### Layout
- [ ] Pas de débordement horizontal
- [ ] Textes lisibles sans zoom
- [ ] Images bien dimensionnées
- [ ] Espacement harmonieux

## 🐛 Problèmes Courants

### Zoom automatique sur iOS
**Symptôme**: L'écran zoome quand on clique dans un input
**Solution**: Vérifier que `font-size ≥ 16px`

### Bottom nav cachée par barre système
**Symptôme**: Navigation partiellement masquée
**Solution**: Ajouter `env(safe-area-inset-bottom)`

### Highlight bleu au tap
**Symptôme**: Flash bleu lors du tap sur iOS
**Solution**: `-webkit-tap-highlight-color: transparent;`

### Texte trop petit
**Symptôme**: Difficile à lire sans zoomer
**Solution**: Augmenter `font-size` dans media query

### Boutons trop petits
**Symptôme**: Difficile de cliquer
**Solution**: Augmenter `min-height` à 44-48px

## 📊 Outils de Test Avancés

### Lighthouse Mobile Audit
1. DevTools → **Lighthouse** tab
2. Sélectionner **Mobile**
3. Cocher **Performance** et **Accessibility**
4. **Generate report**

Objectifs:
- Performance: >90
- Accessibility: >90
- Best Practices: >90

### Test de contraste (Accessibilité)
1. DevTools → **Elements**
2. Sélectionner un texte
3. **Computed** → Vérifier contraste WCAG
4. Objectif: ≥4.5:1 (texte normal), ≥3:1 (gros texte)

### Test de Touch Targets
Extension Chrome: **"Web Vitals"**
- Affiche violations de touch targets
- Mesure performance
- Indique problèmes d'accessibilité

## 🎨 Tests Visuels

### Screenshots à différentes tailles
```javascript
// Dans la console DevTools
// Prendre screenshot de toute la page
Ctrl+Shift+P → "Capture full size screenshot"
```

### Comparer avec designs
1. Ouvrir design de référence
2. Placer côte à côte avec app
3. Vérifier espacements, tailles, couleurs

## ✅ Validation Finale

### Checklist complète
- [ ] Toutes les pages testées sur 3 tailles min (320, 375, 768)
- [ ] Touch targets ≥44px partout
- [ ] Font-size inputs ≥16px
- [ ] Bottom nav fonctionne
- [ ] Bouton urgence accessible
- [ ] Formulaires utilisables
- [ ] Pas de zoom automatique
- [ ] Safe areas respectées
- [ ] Performance fluide
- [ ] Accessible selon WCAG

## 📞 Support

En cas de problème:
1. Vérifier console DevTools (erreurs JS)
2. Inspecter éléments (styles appliqués)
3. Tester sur autre appareil/navigateur
4. Revenir à ce guide

---

**Bon test ! 🚀**

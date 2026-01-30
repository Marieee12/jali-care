# 🍔 Menu Burger - Guide d'utilisation

## Vue d'ensemble

Le menu burger est un menu latéral responsive qui s'affiche automatiquement sur mobile et tablette (écrans ≤ 768px). Il offre une navigation complète et intuitive pour accéder à toutes les fonctionnalités de Jali Care.

## Fonctionnalités

### ✅ Activation automatique
- **Desktop (> 768px)** : Navigation horizontale classique
- **Mobile/Tablette (≤ 768px)** : Bouton burger visible + menu latéral

### 🎨 Design
- **Animation fluide** : Ouverture/fermeture avec transition douce
- **Overlay transparent** : Fond flouté avec backdrop-filter
- **Icône animée** : Transformation burger → X
- **Thème cohérent** : Suit la charte graphique de l'application

### 👤 Informations utilisateur
Le menu affiche :
- Avatar avec initiales
- Nom complet
- Rôle (Patient, Proche, Professionnel)

### 📱 Navigation complète
Le menu contient tous les liens :
1. 🏠 **Accueil** - Dashboard principal
2. 👤 **Profil Médical** - Gestion des données médicales
3. 🚨 **Mode Urgence** - Activation d'urgence (badge rouge)
4. 📊 **Suivi Symptômes** - Tracker de symptômes
5. ⏰ **Rappels** - Rappels médicaments
6. 📅 **Rendez-vous** - Gestion RDV
7. 📋 **Historique Crises** - Historique des crises
8. 📄 **Export PDF** - Export des données

### 🔐 Authentification
- **Connecté** : Bouton "Déconnexion" rouge en bas
- **Non connecté** : Liens "Connexion" et "Inscription"

## Interactions

### Ouverture
- **Clic** sur le bouton burger (3 barres horizontales)
- Le menu glisse depuis la droite
- Le fond s'assombrit avec un overlay

### Fermeture
- **Clic** sur le bouton X (burger transformé)
- **Clic** sur l'overlay (fond sombre)
- **Navigation** vers une page (fermeture auto)
- **Déconnexion**

### Scroll
- Le scroll de la page est bloqué quand le menu est ouvert
- Le menu est scrollable si le contenu dépasse la hauteur

## Optimisations mobiles

### Touch targets
- Tous les boutons : **≥ 44px** de hauteur minimum
- Zone de tap agrandie pour faciliter l'interaction

### Responsive
```css
@media (max-width: 768px)
  - Bouton burger visible
  - Navigation horizontale cachée
  - Menu latéral 320px de large (max 85vw)

@media (max-width: 480px)
  - Menu pleine largeur (100vw)
  - Espacements réduits
  - Icônes et textes ajustés
```

### Safe areas
- Padding automatique pour les encoches d'écran
- Support de `env(safe-area-inset-bottom)`

## États visuels

### Liens normaux
- Border gauche transparente
- Fond transparent
- Couleur texte primaire

### Lien actif (page courante)
- Border gauche bleue (`var(--primary)`)
- Fond bleu clair avec gradient
- Couleur texte bleue

### Lien urgence
- Border gauche rouge
- Fond rouge clair
- Mise en évidence particulière

### Hover
- Border gauche colorée
- Fond clair
- Transition fluide

## Code technique

### Composant
```jsx
<BurgerMenu />
```

### Intégration dans App.jsx
```jsx
<nav className="main-nav">
  <div className="nav-brand">...</div>
  <BurgerMenu />
  <div className="nav-links">...</div>
</nav>
```

### Classes CSS importantes
- `.burger-button` - Bouton burger
- `.burger-menu` - Menu latéral
- `.burger-overlay` - Fond overlay
- `.burger-link` - Liens de navigation
- `.burger-link.active` - Lien actif
- `body.burger-open` - Bloque le scroll

## Animations

### Bouton burger → X
```css
1. Barre du haut : rotate(45deg) + translateY
2. Barre du milieu : opacity(0)
3. Barre du bas : rotate(-45deg) + translateY
```

### Menu
```css
Transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1)
right: -100% → right: 0
```

### Overlay
```css
Animation: fadeIn 0.3s
opacity: 0 → opacity: 1
```

## Accessibilité

✅ **ARIA labels** : `aria-label="Menu"`
✅ **Focus visible** : Outline sur focus clavier
✅ **Touch targets** : Minimum 44x44px
✅ **Contraste** : WCAG AA compliant
✅ **Navigation clavier** : Tab, Enter, Escape

## Performance

- **CSS transitions** : GPU accelerated
- **Backdrop filter** : Optimisé avec `-webkit-`
- **Transform** : Utilise translateY pour performance
- **Will-change** : Implicite via transform

## Support navigateurs

✅ Chrome/Edge 90+
✅ Safari 14+
✅ Firefox 88+
✅ iOS Safari 14+
✅ Android Chrome 90+

## Personnalisation

### Couleurs
Modifiez les variables CSS dans `:root` :
```css
--primary: #5B7FFF
--danger: #FF6B6B
--bg-card: #FFFFFF
```

### Largeur
Ajustez dans `BurgerMenu.css` :
```css
.burger-menu {
  width: 320px; /* Modifier ici */
  max-width: 85vw;
}
```

### Position
Par défaut à droite, changez dans :
```css
.burger-menu {
  right: -100%; /* ou left: -100% */
}
```

## Dépannage

### Le menu ne s'affiche pas
- Vérifier que l'écran est ≤ 768px
- Vérifier l'import de `BurgerMenu.css`
- Vérifier le z-index (devrait être 1999)

### Le scroll n'est pas bloqué
- Vérifier que `body.burger-open` a `overflow: hidden`
- Vérifier les effets useEffect dans le composant

### L'overlay ne fonctionne pas
- Vérifier le z-index de `.burger-overlay` (1998)
- Vérifier la fonction `onClick={closeMenu}`

### Animations saccadées
- Ajouter `will-change: transform` si nécessaire
- Vérifier les transitions CSS
- Réduire le nombre d'éléments si trop complexe

## Évolutions futures

🔮 **Suggestions d'améliorations** :
- Gestes swipe pour ouvrir/fermer
- Animations d'entrée des liens (stagger)
- Badge de notifications sur les liens
- Mode sombre/clair toggle dans le menu
- Raccourcis clavier (Cmd+M pour ouvrir)
- Recherche intégrée dans le menu
- Menu contextuel par rôle utilisateur

---

**Créé le** : 28 janvier 2026  
**Version** : 1.0.0  
**Auteur** : Jali Care Team

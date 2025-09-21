# ⚡ App Électricien

Une application mobile React Native/Expo complète pour les électriciens professionnels, conforme aux normes RGIE (Règlement Général sur les Installations Électriques) belges.

## 📱 Fonctionnalités

### 🧮 **Calculateur Électrique**

- Calcul automatique de l'intensité (monophasé/triphasé)
- Recommandation du calibre de disjoncteur
- Calcul de la section de câble adaptée
- Type de courbe de protection (B, C, D)
- Support formules : `I = P/U` (mono) et `I = P/(U×√3)` (tri)

### ✅ **Checklist Conformité RGIE**

- 25+ points de contrôle essentiels
- Sections organisées (circuits, protections, terre, etc.)
- Interface intuitive avec switches
- Conforme aux dernières normes RGIE

### 📖 **Guide RGIE**

- 30 règles RGIE importantes
- Recherche et navigation facile
- Informations techniques précises
- Mise à jour selon réglementation belge

### 🏠 **Navigation Intuitive**

- Interface moderne et professionnelle
- Navigation entre écrans fluide
- Design adapté aux électriciens

## 🚀 Installation

### Prérequis

- Node.js 16+
- npm ou yarn
- Expo CLI
- Android Studio (pour émulateur Android)
- Xcode (pour émulateur iOS - macOS uniquement)

### Étapes d'installation

1. **Cloner le projet**

```bash
git clone <url-du-repo>
cd app-electricien
```

2. **Installer les dépendances**

```bash
npm install
```

3. **Démarrer l'application**

```bash
npm start
```

4. **Tester sur appareil**

- Scanner le QR code avec l'app **Expo Go**
- Ou appuyer sur `a` pour Android / `i` pour iOS

## 🔧 Technologies Utilisées

- **React Native** - Framework mobile cross-platform
- **Expo** - Plateforme de développement et déploiement
- **React Navigation** - Navigation entre écrans
- **@react-native-picker/picker** - Sélecteur de valeurs
- **React Hooks** - Gestion d'état moderne

## 📂 Structure du Projet

```
app-electricien/
├── screens/           # Écrans de l'application
│   ├── Accueil.js    # Écran principal
│   ├── Calculateur.js # Calculateur électrique
│   ├── Checklist.js  # Checklist RGIE
│   └── RgieGuide.js  # Guide des règles
├── data/
│   └── rgie.json     # Base de données des règles RGIE
├── assets/           # Images et icônes
│   ├── icon.png      # Icône de l'app
│   ├── splash.png    # Écran de démarrage
│   └── ...
├── App.js           # Point d'entrée principal
├── app.json         # Configuration Expo
└── package.json     # Dépendances et scripts
```

## 📊 Calculs Supportés

### Formules Électriques

- **Monophasé** : `I = P / U`
- **Triphasé** : `I = P / (U × √3)`

### Calibres de Disjoncteurs

- 6A, 10A, 16A, 20A, 25A, 32A, 40A, 50A, 63A+

### Sections de Câbles

- 1,5 mm² (éclairage)
- 2,5 mm² (prises standard)
- 4 mm², 6 mm², 10 mm², 16 mm² (circuits spécialisés)

## 🛡️ Conformité RGIE

L'application respecte les dernières normes RGIE belges :

- **Circuits électriques** (sections minimales)
- **Protections** (différentiel 30mA, disjoncteurs)
- **Mise à la terre** (résistance ≤ 30Ω)
- **Salle de bain** (volumes de sécurité)
- **Installations extérieures** (indices IP)
- **Hauteurs réglementaires**

## 🎨 Interface

- **Design moderne** avec couleurs professionnelles
- **Navigation intuitive** adaptée aux électriciens
- **Responsive** sur tous types d'appareils
- **Icônes** explicites avec émojis techniques

## 🔄 Scripts Disponibles

```bash
# Démarrer en mode développement
npm start

# Démarrer pour Android
npm run android

# Démarrer pour iOS
npm run ios

# Démarrer pour web
npm run web

# Build de production
expo build
```

## 📋 Checklist d'Installation

- [ ] Node.js installé
- [ ] Dépendances npm installées
- [ ] Expo CLI configuré
- [ ] Application démarrée sans erreur
- [ ] QR code scannable
- [ ] Navigation fonctionnelle
- [ ] Calculateur opérationnel
- [ ] Checklist interactive

## 🐛 Résolution de Problèmes

### Erreur Picker

Si vous rencontrez l'erreur "Picker has been removed", installez :

```bash
npm install @react-native-picker/picker@2.7.5
```

### Problème Android SDK

Configurez les variables d'environnement :

```bash
export ANDROID_HOME="/path/to/android/sdk"
export PATH="$PATH:$ANDROID_HOME/platform-tools"
```

### Connexion smartphone impossible

Utilisez le mode tunnel :

```bash
npm start -- --tunnel
```

## 🔒 Sécurité

- Aucune donnée sensible stockée
- Calculs effectués en local
- Pas de connexion réseau requise
- Code source transparent

## 📈 Roadmap

- [ ] Calculateur de chute de tension
- [ ] Base de données matériel électrique
- [ ] Export des checklists en PDF
- [ ] Mode hors ligne complet
- [ ] Calculateur photovoltaïque
- [ ] Intégration caméra pour QR codes matériel

## 🤝 Contribution

Les contributions sont les bienvenues !

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou problème :

- Ouvrir une **issue** sur GitHub
- Consulter la documentation RGIE officielle
- Vérifier les prérequis d'installation

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## ⚡ Développé par

Application créée pour faciliter le travail des électriciens professionnels en Belgique, en respectant scrupuleusement les normes RGIE en vigueur.

---

**⚠️ Avertissement :** Cette application est un outil d'aide à la décision. Toujours faire valider les calculs par un électricien qualifié et respecter la réglementation locale en vigueur.

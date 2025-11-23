# QR Code Generator & Scanner

Application web complète permettant de générer et scanner des QR codes avec une interface moderne et intuitive.

## 📋 Description

Cette application offre deux fonctionnalités principales :
- **Générateur de QR Code** : Créez des QR codes personnalisables à partir d'URL ou de texte
- **Scanner de QR Code** : Décodez le contenu de QR codes à partir d'images

## ✨ Fonctionnalités

### Générateur de QR Code
- Génération de QR codes à partir d'URL ou de texte
- Personnalisation de la taille (200x200 à 500x500 pixels)
- Personnalisation des couleurs (QR Code et arrière-plan)
- Copie du QR Code généré dans le presse-papiers
- Génération avec la touche Entrée

### Scanner de QR Code
- Upload de fichier image
- Glisser-déposer (drag & drop)
- Collage d'image depuis le presse-papiers (Ctrl+V)
- Prévisualisation de l'image scannée
- Affichage du contenu décodé

## 🚀 Installation

1. Clonez le repository :
```bash
git clone https://github.com/borges-aymeric/CalculatorQrCode.git
```

2. Ouvrez le fichier `index.html` dans votre navigateur web

Aucune installation supplémentaire n'est requise, l'application fonctionne directement dans le navigateur.

## 💻 Technologies utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles et design moderne
- **JavaScript (Vanilla)** : Logique de l'application
- **jsQR** : Bibliothèque pour le décodage de QR codes
- **QR Server API** : API externe pour la génération de QR codes

## 📖 Utilisation

### Générer un QR Code

1. Cliquez sur l'onglet **"Générateur"**
2. Entrez une URL ou un texte dans le champ prévu
3. Choisissez la taille du QR Code
4. Personnalisez les couleurs si souhaité
5. Cliquez sur **"Générer QR Code !"** ou appuyez sur **Entrée**
6. Utilisez le bouton de copie pour copier l'image dans le presse-papiers

### Scanner un QR Code

1. Cliquez sur l'onglet **"Scanner"**
2. Importez une image contenant un QR Code via :
   - Clic sur la zone d'upload
   - Glisser-déposer de l'image
   - Collage avec Ctrl+V
3. Le contenu du QR Code s'affichera automatiquement dans le champ texte

## 📁 Structure du projet

```
CalculatorQrCode/
│
├── index.html      # Structure HTML de l'application
├── style.css       # Styles et design
├── script.js       # Logique JavaScript
└── README.md       # Documentation du projet
```

## 🎨 Caractéristiques

- Interface utilisateur moderne et responsive
- Design épuré avec la police Poppins
- Navigation par onglets intuitive
- Feedback visuel lors des actions
- Code JavaScript simple et lisible pour les débutants

## 👤 Auteur

**Aymeric Borges**

- GitHub: [@borges-aymeric](https://github.com/borges-aymeric)

## 📝 Licence

Ce projet est libre d'utilisation.

## 🔮 Améliorations futures possibles

- Export du QR Code en différents formats (PNG, SVG, PDF)
- Historique des QR codes générés
- Partage direct du QR Code
- Scanner en temps réel avec la caméra
- Plus d'options de personnalisation (logo au centre, etc.)

---

⭐ N'hésitez pas à contribuer ou à signaler des bugs !
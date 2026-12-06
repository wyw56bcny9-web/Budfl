# Budfl — Mon Budget

Application de suivi de budget personnel pour mobile (PWA, 100 % hors ligne).

## Fonctionnalités

- Revenus, dépenses et solde par mois, avec navigation mois par mois
- Budgets mensuels par catégorie avec barres de progression et alertes (orange à 80 %, rouge si dépassé)
- Répartition des dépenses par catégorie
- Transactions groupées par jour, avec notes et suppression
- Export / import des données en JSON
- Données stockées localement sur le téléphone (localStorage), rien n'est envoyé en ligne

## Installation sur le téléphone

1. Héberger le dossier (ex. GitHub Pages : Settings → Pages → branche `main`), ou ouvrir `index.html` directement dans le navigateur.
2. Ouvrir l'URL sur le téléphone.
3. « Ajouter à l'écran d'accueil » (Safari : Partager → Sur l'écran d'accueil ; Chrome : menu ⋮ → Installer l'application).

L'application fonctionne ensuite sans connexion internet.

## Fichiers

- `index.html` — l'application complète (HTML/CSS/JS)
- `manifest.json` — manifeste PWA (installation sur l'écran d'accueil)
- `sw.js` — service worker (mode hors ligne)
- `icons/` — icônes de l'application

## Historique des modifications

Voir [CHANGELOG.md](CHANGELOG.md) pour la description détaillée de chaque version (design, fonctionnalités, corrections).

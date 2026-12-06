# Historique des modifications

Toutes les évolutions notables de l'application sont documentées dans ce fichier.

## [1.2] — Refonte visuelle « Clarity » (design VMware historique)

### Modifié
- **Palette** : adoption des couleurs du design system Clarity (VMware, avant Broadcom) —
  bleu primaire `#0072a3`, danger `#c21d17`, succès `#3c8500`, avertissement `#cc8600`.
- **Entête** : fond bleu-gris sombre (`#1b2a32`) façon client vSphere, avec liseré bleu de 3 px ;
  boutons de navigation à contour ; cartes de synthèse (Revenus / Dépenses / Solde) avec liseré supérieur bleu.
- **Cartes** : bordures fines `1px #cccccc`, coins quasi droits (rayon 4 px), ombres discrètes —
  style « produit d'entreprise » net.
- **Budgets** : présentation type alertes Clarity — chaque carte porte une barre latérale colorée
  selon l'état (vert en dessous de 80 %, ambre entre 80 % et 100 %, rouge au-delà).
- **Titres de section** : petites capitales espacées, gris, sans emoji (plus sobres).
  Les emojis sont conservés dans les listes de transactions et les sélecteurs de catégorie.
- **Contrôles** : boutons rectangulaires bleu Clarity, sélecteur Dépense/Revenu en couleurs pleines
  (rouge/vert), champs avec halo de focus bleu, chiffres alignés en colonne (`tabular-nums`).
- **Police** : « Clarity City » déclarée en tête de pile, avec repli sur les polices système
  (Segoe UI / SF Pro) pour rester 100 % hors ligne sans dépendance externe.

## [1.1] — Icônes SVG et service worker v2

### Modifié
- Icônes PWA remplacées par un unique fichier vectoriel `icons/icon.svg` (masquable, tout format).
- Références mises à jour dans `manifest.json` et `index.html`.
- Cache du service worker passé à `mon-budget-v2` pour invalider l'ancienne version chez les
  utilisateurs déjà installés.

## [1.0] — Version initiale

### Ajouté
- Suivi mensuel des revenus, dépenses et solde, avec navigation mois par mois.
- Budgets mensuels par catégorie avec barres de progression et seuils d'alerte
  (ambre à 80 %, rouge en cas de dépassement).
- Répartition des dépenses par catégorie (barres horizontales colorées).
- Liste des transactions groupées par jour, avec note facultative et suppression.
- Catégories de dépenses (Alimentation, Logement, Transport, Loisirs, Santé, Shopping,
  Restaurants, Abonnements, Éducation, Autre) et de revenus (Salaire, Freelance,
  Remboursement, Cadeau, Autre revenu).
- Export et import des données au format JSON (sauvegarde / restauration).
- Stockage 100 % local sur l'appareil (localStorage) — aucune donnée n'est envoyée en ligne.
- Installation sur l'écran d'accueil : `manifest.json`, `sw.js` (mode hors ligne), icône.

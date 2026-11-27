# ConfEvents – Application Angular

Projet Angular : une page d'accueil qui affiche une liste de conférences.

![Page Home](captures/home.jpg)

## Fonctionnalités

- **Composant Home** appelé dans le composant racine (`app-root`)
- **Liste statique de conférences** avec, pour chacune : image, titre, date, adresse et nombre de places disponibles
- Badge **« Complet »** et bouton « Réserver » désactivé lorsqu'il n'y a plus de places
- **Header** (barre de navigation) et **Footer** réalisés avec Bootstrap
- Mise en page responsive : 1, 2 ou 3 colonnes selon la taille de l'écran

## Technologies

- Angular 21
- Bootstrap 5.3

## Structure

```
src/app/
├── models/conference.ts     # interface Conference
├── pages/home/              # composant Home (liste des conférences)
└── shared/
    ├── header/              # barre de navigation
    └── footer/              # pied de page
```

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200/

## Tests

```bash
npm test
```

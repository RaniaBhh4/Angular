# ConfEvents – Application Angular

Projet Angular : une page d'accueil qui affiche une liste de conférences et leurs organisateurs.

![Page Home – conférences](captures/home.jpg)

![Page Home – organisateurs](captures/organisateurs.jpg)

## Fonctionnalités

### Rendu 1 – Conférences

- **Composant Home** appelé dans le composant racine (`app-root`)
- **Liste statique de conférences** avec, pour chacune : image, titre, date, adresse et nombre de places disponibles
- Badge **« Complet »** et bouton « Réserver » désactivé lorsqu'il n'y a plus de places
- **Header** (barre de navigation) et **Footer** réalisés avec Bootstrap
- Mise en page responsive : 1, 2 ou 3 colonnes selon la taille de l'écran

### Rendu 2 – Organisateurs

- **Classe `Organizer`** : `id`, `name`, `email`, `picture`, `university`
- **Composant `OrganizerList`** : affiche les organisateurs en cards (photo, nom, email, université)
- Champ **`organizers: Organizer[]`** ajouté à la classe `Conference`
- Sous chaque conférence : **« Organisée par : »** suivi des noms (`@for` imbriqué), ou **« Aucun organisateur »** (bloc `@empty`)
- Bonus : nombre d'organisateurs dans le titre (« Organisateurs (4) ») et email cliquable (`mailto:`)

## Technologies

- Angular 21
- Bootstrap 5.3

## Structure

```
src/app/
├── models/
│   ├── conference.ts        # classe Conference
│   └── organizer.ts         # classe Organizer
├── data/organizers.ts       # liste des organisateurs
├── components/
│   └── organizer-list/      # composant OrganizerList (cards des organisateurs)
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

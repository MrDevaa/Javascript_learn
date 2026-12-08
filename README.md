# Poo_javascript

- Ce projet a pour objectif d'approfondir mes connaissances sur Javascript en programmation objet orienté .

Lien du video : https://www.youtube.com/watch?v=-22uczx3Tb4&ab_channel=Grafikart.fr

## Fichiers d'origine

- `index.html` : héritage par prototypes avec `Object.create` (animal → poney → roger) et fonctions constructeur
- `POO.html` : squelette parent → enfant → petits-enfants

## Parcours d'apprentissage (`cours/`)

Chaque dossier contient :

- `lecon.js` : la leçon, expliquée en commentaires, à lancer et à lire
- `exercice.js` : un exercice à compléter, qui se vérifie tout seul (✅ / ❌)
- `solution.js` : la correction, à ouvrir seulement après avoir essayé

```bash
node cours/01-variables-types/lecon.js
node cours/01-variables-types/exercice.js
```

| #  | Dossier                   | Contenu                                                    |
|----|---------------------------|------------------------------------------------------------|
| 00 | `00-introduction`         | Ce qu'est JS, la console, comment travailler               |
| 01 | `01-variables-types`      | let/const, types, valeur vs référence, opérateurs          |
| 02 | `02-conditions-boucles`   | if, switch, for, while, for...of, for...in                 |
| 03 | `03-fonctions`            | Fonctions, fléchées, portée, closures                      |
| 04 | `04-tableaux-objets`      | map/filter/reduce, objets, déstructuration, spread, JSON   |
| 05 | `05-dom-evenements`       | DOM et événements (ouvrir `index.html` dans le navigateur) |
| 06 | `06-asynchrone`           | Callbacks, promesses, async/await, fetch                   |
| 07 | `07-erreurs-modules`      | try/catch, erreurs personnalisées, import/export (`.mjs`)  |
| 08 | `08-poo-objets-this`      | **POO 1** : objets, méthodes, `this`, bind/call/apply      |
| 09 | `09-poo-prototypes`       | **POO 2** : prototypes, `Object.create` (ton index.html)   |
| 10 | `10-poo-constructeurs`    | **POO 3** : fonctions constructeur, `new`, `.prototype`    |
| 11 | `11-poo-classes`          | **POO 4** : `class`, getters/setters, `#privé`, `static`   |
| 12 | `12-poo-heritage`         | **POO 5** : `extends`, `super`, polymorphisme, abstraction |
| 13 | `13-poo-principes`        | **POO 6** : 4 piliers, composition, mixins, SOLID          |
| 14 | `14-projet-final`         | Médiathèque complète en POO (`node cours/14-projet-final/main.mjs`) |

Prérequis : [Node.js](https://nodejs.org) installé (`node --version`).

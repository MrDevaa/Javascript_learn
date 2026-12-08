// =====================================================================
// LEÇON 00 — Introduction à JavaScript
// Lancer : node cours/00-introduction/lecon.js
// =====================================================================

/*
  QU'EST-CE QUE JAVASCRIPT ?
  - Langage créé en 1995 pour rendre les pages web interactives.
  - Aujourd'hui partout : navigateur (front), serveur (Node.js), mobile, bureau.
  - Typage DYNAMIQUE : une variable peut contenir un nombre puis un texte.
  - Multi-paradigme : procédural, fonctionnel ET orienté objet (POO).
  - Sa POO repose sur les PROTOTYPES (c'est le sujet de ton index.html !).
  - "ECMAScript" = nom officiel de la norme. ES6 (2015) = grosse mise à jour
    (let, const, fonctions fléchées, class, modules, promesses...).

  DEUX FAÇONS D'EXÉCUTER DU JS :
  1) Dans le navigateur : <script> dans un .html, puis F12 → Console.
  2) Dans le terminal avec Node.js :  node mon-fichier.js
     → C'est ce qu'on fait avec tous les fichiers de ce cours.

  COMMENT TRAVAILLER CHAQUE LEÇON :
  1. Lis et lance lecon.js
  2. Modifie les exemples pour voir ce qui change
  3. Fais exercice.js puis lance-le : il te dit ✅ ou ❌
  4. Seulement ensuite, compare avec solution.js
*/

// --- Les commentaires -------------------------------------------------
// commentaire sur une ligne
/* commentaire
   sur plusieurs lignes */

// --- La console : afficher des choses ---------------------------------
console.log("Bonjour depuis Node.js !");
console.log("On peut afficher plusieurs valeurs :", 42, true);
console.warn("Ceci est un avertissement");
console.error("Ceci est une erreur (affichée en rouge dans le navigateur)");

// Afficher un tableau d'objets proprement
console.table([
  { nom: "Ana", age: 25 },
  { nom: "Léo", age: 30 },
]);

// --- Les instructions ---------------------------------------------------
// Une instruction se termine par un point-virgule ;
// (facultatif dans beaucoup de cas, mais conseillé pour débuter)
console.log(2 + 3);

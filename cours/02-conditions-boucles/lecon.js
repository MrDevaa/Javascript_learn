// =====================================================================
// LEÇON 02 — Conditions et boucles
// Lancer : node cours/02-conditions-boucles/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. if / else if / else
// ---------------------------------------------------------------------
const note = 14;

if (note >= 16) {
  console.log("1. Très bien");
} else if (note >= 12) {
  console.log("1. Bien");          // ← affiché
} else if (note >= 10) {
  console.log("1. Passable");
} else {
  console.log("1. Insuffisant");
}

// ---------------------------------------------------------------------
// 2. switch : comparer UNE valeur à plusieurs cas
// ---------------------------------------------------------------------
const jour = "samedi";
switch (jour) {
  case "samedi":
  case "dimanche":
    console.log("2. Week-end !");
    break;               // ⚠️ sans break, on continue dans le cas suivant
  case "mercredi":
    console.log("2. Milieu de semaine");
    break;
  default:
    console.log("2. Jour de semaine");
}

// ---------------------------------------------------------------------
// 3. Ternaire : condition ? siVrai : siFaux
// ---------------------------------------------------------------------
const age = 20;
console.log("3.", age >= 18 ? "accès autorisé" : "accès refusé");

// ---------------------------------------------------------------------
// 4. Boucle for : quand on connaît le nombre de tours
// ---------------------------------------------------------------------
//   départ ; condition ; après chaque tour
for (let i = 0; i < 3; i++) {
  console.log(`4. Tour n°${i}`);
}

// ---------------------------------------------------------------------
// 5. while : tant que la condition est vraie
// ---------------------------------------------------------------------
let vies = 3;
while (vies > 0) {
  console.log(`5. Il reste ${vies} vie(s)`);
  vies--;
}

// do...while : exécuté AU MOINS une fois
let n = 10;
do {
  console.log("5. do...while exécuté une fois avec n =", n);
} while (n < 5);

// ---------------------------------------------------------------------
// 6. for...of : parcourir les VALEURS (tableaux, chaînes)
// ---------------------------------------------------------------------
const fruits = ["pomme", "banane", "kiwi"];
for (const fruit of fruits) {
  console.log("6.", fruit);
}

// ---------------------------------------------------------------------
// 7. for...in : parcourir les CLÉS d'un objet
// ---------------------------------------------------------------------
const voiture = { marque: "Peugeot", annee: 2020 };
for (const cle in voiture) {
  console.log(`7. ${cle} → ${voiture[cle]}`);
}
// ⚠️ for...in parcourt aussi les propriétés HÉRITÉES du prototype (leçon 09).
//    Pour seulement les propriétés propres : Object.keys(obj)

// ---------------------------------------------------------------------
// 8. break (sortir) et continue (sauter un tour)
// ---------------------------------------------------------------------
const resultat = [];
for (let i = 0; i < 10; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  resultat.push(i);
}
console.log("8.", resultat); // [0, 1, 3, 4]

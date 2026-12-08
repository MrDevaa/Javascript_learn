// =====================================================================
// LEÇON 04 — Tableaux et objets
// Lancer : node cours/04-tableaux-objets/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. TABLEAUX : listes ordonnées, index à partir de 0
// ---------------------------------------------------------------------
const fruits = ["pomme", "banane", "kiwi"];
console.log("1.", fruits[0], fruits.length, fruits.at(-1)); // pomme 3 kiwi

fruits.push("mangue");     // ajoute à la fin
fruits.unshift("fraise");  // ajoute au début
console.log("1. après ajouts :", fruits);
fruits.pop();              // retire le dernier
fruits.shift();            // retire le premier
fruits.splice(1, 1);       // retire 1 élément à l'index 1
console.log("1. après retraits :", fruits);

// Chercher
const nombres = [5, 12, 8, 130, 44];
console.log("1.", nombres.includes(8), nombres.indexOf(130));
console.log("1. find :", nombres.find(n => n > 10));      // 12
console.log("1. some :", nombres.some(n => n > 100));     // true
console.log("1. every :", nombres.every(n => n > 0));     // true

// ---------------------------------------------------------------------
// 2. map / filter / reduce : LES 3 INCONTOURNABLES
//    (ne modifient pas le tableau d'origine)
// ---------------------------------------------------------------------
const prix = [10, 20, 30];
const prixTTC = prix.map(p => p * 1.2);                // transformer
const chers = prix.filter(p => p >= 20);               // garder
const total = prix.reduce((acc, p) => acc + p, 0);     // réduire à 1 valeur
console.log("2.", prixTTC, chers, total);

const totalChersTTC = prix
  .filter(p => p >= 20)
  .map(p => p * 1.2)
  .reduce((acc, p) => acc + p, 0);
console.log("2. enchaîné :", totalChersTTC);

console.log("2. sort :", [3, 1, 2].sort((a, b) => a - b)); // ⚠️ sort modifie le tableau
console.log("2. join :", ["a", "b"].join(" - "));
fruits.forEach((f, i) => console.log("2. forEach", i, f));

// ---------------------------------------------------------------------
// 3. OBJETS : propriétés clé/valeur → brique de base de la POO
// ---------------------------------------------------------------------
const personne = {
  nom: "Ana",
  age: 25,
  "ville natale": "Lyon",
  adresse: { rue: "1 rue de la Paix", cp: "69000" },
  saluer() {                                 // méthode (syntaxe courte)
    return `Bonjour, je suis ${this.nom}`;
  },
};

console.log("3.", personne.nom, personne["ville natale"]);
const cle = "age";
console.log("3. clé dynamique :", personne[cle]);

personne.age = 26;          // modifier
personne.metier = "dev";    // ajouter
delete personne.metier;     // supprimer
console.log("3.", personne.saluer(), "| 'nom' in personne :", "nom" in personne);

console.log("3. keys :", Object.keys(personne));
for (const [k, v] of Object.entries(personne)) {
  if (typeof v !== "function") console.log("3. entry :", k, "=", v);
}

// Raccourcis ES6
const nom = "Léo";
const age = 30;
const user = { nom, age };            // = { nom: nom, age: age }
const champ = "email";
const obj = { [champ]: "a@b.fr" };    // clé calculée
console.log("3.", user, obj);

// ---------------------------------------------------------------------
// 4. DÉSTRUCTURATION
// ---------------------------------------------------------------------
const { nom: prenom, adresse: { cp }, ville = "Paris" } = personne;
console.log("4.", prenom, cp, ville);

const [premier, deuxieme, ...reste] = [1, 2, 3, 4, 5];
console.log("4.", premier, deuxieme, reste);

let a = 1, b = 2;
[a, b] = [b, a];                      // échange
console.log("4. échange :", a, b);

// ---------------------------------------------------------------------
// 5. SPREAD ... : copier / fusionner
// ---------------------------------------------------------------------
const t2 = [...prix, 40];
const base = { couleur: "blanc", taille: "M" };
const perso = { ...base, taille: "L" };
console.log("5.", t2, perso);

// ⚠️ copie SUPERFICIELLE : les objets imbriqués restent partagés
const copie = { ...personne };
copie.adresse.cp = "75000";
console.log("5. superficielle → personne.adresse.cp =", personne.adresse.cp); // 75000 !
const copieProfonde = structuredClone({ a: { b: 1 } }); // copie profonde

// ---------------------------------------------------------------------
// 6. JSON : format texte d'échange de données
// ---------------------------------------------------------------------
const json = JSON.stringify({ nom: "Ana", age: 25 });
console.log("6.", json, JSON.parse(json));

// =====================================================================
// LEÇON 03 — Fonctions, portée et closures
// Lancer : node cours/03-fonctions/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. LES 3 FAÇONS D'ÉCRIRE UNE FONCTION
// ---------------------------------------------------------------------
// a) Déclaration
function addition(a, b) {
  return a + b;
}

// b) Expression (fonction rangée dans une variable)
const soustraction = function (a, b) {
  return a - b;
};

// c) Fonction fléchée (ES6)
const multiplication = (a, b) => a * b;   // return implicite
const carre = x => x * x;                 // 1 paramètre : pas besoin de ()
const creerUser = nom => ({ nom });       // renvoyer un objet : entourer de ()

console.log("1.", addition(2, 3), soustraction(5, 2), multiplication(4, 3), carre(5), creerUser("Ana"));

// Dans ton index.html :  crier : function(){ return this.cri; }
// → une fonction rangée dans un objet s'appelle une MÉTHODE.

// Hoisting : les DÉCLARATIONS sont utilisables avant d'être écrites
console.log("1. hoisting :", bonjour());
function bonjour() { return "salut"; }

// ---------------------------------------------------------------------
// 2. PARAMÈTRES
// ---------------------------------------------------------------------
function saluer(nom = "inconnu") {          // valeur par défaut
  return `Bonjour ${nom}`;
}
console.log("2.", saluer(), "|", saluer("Léo"));

function somme(...nombres) {                // paramètres "rest" → tableau
  let total = 0;
  for (const n of nombres) total += n;
  return total;
}
console.log("2. somme =", somme(1, 2, 3, 4));

function decrireCompte({ titulaire, solde = 0 }) { // objet + déstructuration
  return `${titulaire} : ${solde} €`;
}
console.log("2.", decrireCompte({ titulaire: "Ana", solde: 100 }));

// ---------------------------------------------------------------------
// 3. LA PORTÉE (scope) : où une variable est-elle visible ?
// ---------------------------------------------------------------------
const globale = "globale";
function maFonction() {
  const locale = "locale";
  if (true) {
    const bloc = "bloc";
    console.log("3.", globale, locale, bloc); // ✅ tout est visible ici
  }
  // console.log(bloc);  // ❌ ReferenceError : bloc n'existe que dans le if
}
maFonction();
// console.log(locale);  // ❌ ReferenceError

// ---------------------------------------------------------------------
// 4. LES CLOSURES : une fonction se SOUVIENT de son environnement
// ---------------------------------------------------------------------
function creerCompteur() {
  let compte = 0;            // variable PRIVÉE : inaccessible de l'extérieur
  return function () {
    compte++;
    return compte;
  };
}
const compteur = creerCompteur();
console.log("4.", compteur(), compteur(), compteur()); // 1 2 3
// → Base de l'ENCAPSULATION en POO (données privées).

// IIFE : fonction exécutée immédiatement (utilisée dans ton polyfill Object.create)
const monModule = (function () {
  const secret = "caché";
  return { lireSecret: () => secret };
})();
console.log("4. IIFE :", monModule.lireSecret());

// ---------------------------------------------------------------------
// 5. FONCTIONS D'ORDRE SUPÉRIEUR : une fonction est une VALEUR
// ---------------------------------------------------------------------
function executerNFois(n, action) {    // reçoit une fonction (callback)
  for (let i = 0; i < n; i++) action(i);
}
executerNFois(2, i => console.log("5. Hop", i));

const multiplierPar = n => x => x * n; // renvoie une fonction
const doubler = multiplierPar(2);
console.log("5. doubler(5) =", doubler(5));

// ---------------------------------------------------------------------
// 6. FLÉCHÉES ET this (aperçu, détaillé en leçon 08)
// ---------------------------------------------------------------------
const chien = {
  cri: "Wouf",
  crier: function () { return this.cri; }, // ✅ "Wouf"
  crierFleche: () => this?.cri,            // ❌ undefined : pas de this propre
};
console.log("6.", chien.crier(), "|", chien.crierFleche());
// → Pour une méthode d'objet, utilise une fonction classique.

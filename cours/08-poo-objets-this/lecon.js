// =====================================================================
// LEÇON 08 — POO (1/6) : objets, méthodes et `this`
// Lancer : node cours/08-poo-objets-this/lecon.js
// =====================================================================

/*
  LA PROGRAMMATION ORIENTÉE OBJET (POO)
  On organise le code en OBJETS qui regroupent :
    - des DONNÉES      → propriétés  (nom, cri, solde...)
    - des COMPORTEMENTS → méthodes   (crier(), deposer()...)

  LES 4 PILIERS (détaillés en leçon 13)
    Encapsulation : cacher les détails internes
    Abstraction   : exposer seulement l'essentiel
    Héritage      : un objet récupère les capacités d'un autre
    Polymorphisme : une même méthode, des comportements différents

  PARTICULARITÉ DE JAVASCRIPT
    Java/C# : POO basée sur des CLASSES.
    JavaScript : POO basée sur des PROTOTYPES (un objet hérite d'un autre objet).
    Le mot-clé "class" existe (ES6) mais c'est une syntaxe AU-DESSUS des prototypes.
    → C'est pour ça que ton index.html commence par Object.create !

  PLAN DE LA PARTIE POO
    08 Objets et this   09 Prototypes (ton index.html)   10 Constructeurs + new
    11 Classes          12 Héritage / polymorphisme      13 Piliers + composition
*/

// ---------------------------------------------------------------------
// 1. SANS POO vs AVEC POO
// ---------------------------------------------------------------------
// Sans POO : données et fonctions éparpillées
const nomChat = "Croquette";
const criChat = "Miaou";
function faireCrier(cri) { return cri; }
console.log("1. sans POO :", nomChat, faireCrier(criChat));

// Avec POO : l'objet regroupe ses données ET ce qu'il sait faire
const chat = {
  nom: "Croquette",
  cri: "Miaou",
  crier() { return `${this.nom} dit ${this.cri}`; },
};
console.log("1. avec POO :", chat.crier());

// ---------------------------------------------------------------------
// 2. UN OBJET AVEC ÉTAT + MÉTHODES CHAÎNABLES
// ---------------------------------------------------------------------
const compte = {
  titulaire: "Ana",
  solde: 100,
  deposer(montant) {
    this.solde += montant;
    return this;               // renvoyer this permet d'enchaîner
  },
  retirer(montant) {
    this.solde -= montant;
    return this;
  },
  afficher() {
    console.log(`2. ${this.titulaire} : ${this.solde} €`);
    return this;
  },
};
compte.deposer(50).retirer(30).afficher(); // Ana : 120 €

// ---------------------------------------------------------------------
// 3. FONCTION "USINE" (factory) : fabriquer plusieurs objets
// ---------------------------------------------------------------------
function creerCompte(titulaire, solde = 0) {
  return {
    titulaire,
    solde,
    deposer(montant) { this.solde += montant; },
  };
}
const c1 = creerCompte("Ana", 100);
const c2 = creerCompte("Léo");
c2.deposer(20);
console.log("3.", c1.solde, c2.solde);
// ⚠️ Limite : chaque objet a SA PROPRE COPIE de deposer → gaspillage mémoire
console.log("3. même méthode partagée ?", c1.deposer === c2.deposer); // false
// → Les PROTOTYPES (leçon 09) règlent ce problème.

// ---------------------------------------------------------------------
// 4. `this` : L'OBJET QUI APPELLE LA MÉTHODE
//    Règle : regarde ce qu'il y a À GAUCHE DU POINT au moment de l'appel
// ---------------------------------------------------------------------
const animal = {
  cri: "???",
  crier() { return this.cri; },
};
const chien = { cri: "Wouf", crier: animal.crier }; // MÊME fonction

console.log("4.", animal.crier()); // ??? → this = animal
console.log("4.", chien.crier());  // Wouf → this = chien
// → C'est pourquoi poney.crier() et chat.crier() de ton index.html
//   peuvent renvoyer des cris différents avec la même méthode.

/*
  LES RÈGLES DE this
  objet.methode()            → this = objet
  fonction() toute seule     → this = undefined (mode strict) / objet global
  new Fonction()             → this = le nouvel objet (leçon 10)
  fn.call(obj) / apply / bind → this = obj (choisi explicitement)
  fonction fléchée           → this de l'endroit où elle est ÉCRITE
*/

// ---------------------------------------------------------------------
// 5. LE PIÈGE : PERDRE this
// ---------------------------------------------------------------------
const joueur = {
  nom: "Ana",
  presenter() { return `Je suis ${this?.nom}`; },
};
const f = joueur.presenter;    // on détache la méthode
console.log("5. perdu :", f()); // "Je suis undefined" → rien à gauche du point

// Solution 1 : bind → nouvelle fonction avec this FIXÉ
const g = joueur.presenter.bind(joueur);
console.log("5. bind :", g());

// Solution 2 : call / apply → appel immédiat avec this choisi
function presentation(ville, pays) {
  return `${this.nom} vit à ${ville} (${pays})`;
}
console.log("5. call :", presentation.call(joueur, "Lyon", "France"));
console.log("5. apply :", presentation.apply(joueur, ["Nice", "France"]));

// Solution 3 : fonction fléchée DANS une méthode → garde le this de la méthode
const minuteur = {
  secondes: 0,
  demarrer() {
    const id = setInterval(() => {
      this.secondes++;           // ✅ this = minuteur
      if (this.secondes === 3) {
        clearInterval(id);
        console.log("5. fléchée : minuteur à", this.secondes, "secondes");
      }
    }, 10);
  },
};
minuteur.demarrer();
// 💡 Mémo : méthode d'objet → function classique ;
//           callback À L'INTÉRIEUR d'une méthode → fléchée.

// ---------------------------------------------------------------------
// 6. GETTERS / SETTERS : des propriétés "calculées"
// ---------------------------------------------------------------------
const personne = {
  prenom: "Ana",
  nom: "Durand",
  get nomComplet() {                       // lu comme une propriété
    return `${this.prenom} ${this.nom}`;
  },
  set nomComplet(valeur) {                 // écrit comme une propriété
    [this.prenom, this.nom] = valeur.split(" ");
  },
};
console.log("6.", personne.nomComplet);    // pas de parenthèses !
personne.nomComplet = "Léo Martin";
console.log("6.", personne.prenom, "/", personne.nom);

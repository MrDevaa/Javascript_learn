// =====================================================================
// LEÇON 09 — POO (2/6) : les prototypes et Object.create
// C'est le cœur de ton index.html et de ton POO.html !
// Lancer : node cours/09-poo-prototypes/lecon.js
// =====================================================================

/*
  Chaque objet JS a un lien caché vers un autre objet : SON PROTOTYPE.
  Quand on LIT une propriété :
    1. JS cherche dans l'objet lui-même
    2. sinon dans son prototype
    3. sinon dans le prototype du prototype...
    4. jusqu'à Object.prototype, puis null → undefined
  C'est la CHAÎNE DE PROTOTYPES (prototype chain).
*/

// ---------------------------------------------------------------------
// 1. TON CODE (index.html), en version moderne
// ---------------------------------------------------------------------
const animal = {
  cri: "???",
  crier: function () {
    return this.cri;
  },
  fourure: {
    couleur: "blanc",
    longueur: "court",
  },
};

// poney = nouvel objet VIDE dont le prototype est animal
const poney = Object.create(animal);
poney.marcher = function () { return "Cataclop"; };

const chat = Object.create(animal);
chat.marcher = function () { return "ronron"; };

// roger hérite de poney, qui hérite de animal
const roger = Object.create(poney);
roger.nom = "Gold Roger";

/*
  roger ──▶ poney ──▶ animal ──────────────▶ Object.prototype ──▶ null
  { nom }   { marcher } { cri, crier, fourure }  { toString, hasOwnProperty... }
*/

console.log("1.", roger.nom);        // trouvé dans roger
console.log("1.", roger.marcher());  // pas dans roger → trouvé dans poney
console.log("1.", roger.crier());    // pas dans roger/poney → trouvé dans animal (this = roger)
console.log("1.", typeof roger.toString); // trouvé dans Object.prototype
console.log("1.", roger.voler);      // introuvable → undefined

// ---------------------------------------------------------------------
// 2. MASQUER une propriété héritée
//    LIRE remonte la chaîne. ÉCRIRE crée la propriété SUR l'objet lui-même.
// ---------------------------------------------------------------------
chat.cri = "Miaou";                  // crée "cri" directement sur chat
console.log("2.", chat.crier());     // Miaou (trouvé d'abord sur chat)
console.log("2.", poney.crier());    // ??? (animal n'a pas changé)
// → Déjà du POLYMORPHISME : même méthode, résultat différent selon l'objet.

// Le lien est VIVANT : modifier le parent change tous les enfants
animal.cri = "...";
console.log("2.", poney.crier(), roger.crier(), chat.crier()); // ... ... Miaou
animal.cri = "???";

// ---------------------------------------------------------------------
// 3. ⚠️ LE PIÈGE DES OBJETS PARTAGÉS (ton "fourure" !)
// ---------------------------------------------------------------------
poney.fourure.couleur = "rose";       // on LIT fourure (sur animal) puis on le MODIFIE
console.log("3. chat.fourure.couleur =", chat.fourure.couleur); // rose 😱
// Il n'existe qu'UN SEUL objet fourure, partagé par tous les descendants.

// ✅ Solution : chaque objet doit avoir SA PROPRE copie des données modifiables
animal.fourure.couleur = "blanc";
poney.fourure = { couleur: "rose", longueur: "court" };
console.log("3. après correction :", poney.fourure.couleur, chat.fourure.couleur);

// RÈGLE : sur un prototype → les MÉTHODES (partagées).
//         sur chaque objet → les DONNÉES propres (surtout objets/tableaux).
//         C'est exactement le rôle des constructeurs (leçon 10).

// ---------------------------------------------------------------------
// 4. INSPECTER la chaîne
// ---------------------------------------------------------------------
console.log("4.", Object.getPrototypeOf(roger) === poney);  // true
console.log("4.", animal.isPrototypeOf(roger));             // true
console.log("4.", Object.hasOwn(roger, "nom"));             // true  : propre
console.log("4.", Object.hasOwn(roger, "crier"));           // false : héritée
console.log("4.", "crier" in roger);                        // true  : in regarde toute la chaîne
console.log("4. keys :", Object.keys(roger));               // seulement les propres
const toutes = [];
for (const cle in roger) toutes.push(cle);
console.log("4. for...in :", toutes);                       // propres + héritées !
// obj.__proto__ : ancienne façon, préfère Object.getPrototypeOf

// ---------------------------------------------------------------------
// 5. Les tableaux et fonctions utilisent AUSSI des prototypes
// ---------------------------------------------------------------------
const tab = [1, 2];
console.log("5.", Object.getPrototypeOf(tab) === Array.prototype); // true
console.log("5.", Object.hasOwn(tab, "map"));  // false → map vient de Array.prototype

// Objet SANS prototype (dictionnaire "pur")
const dico = Object.create(null);
console.log("5. dico.toString :", dico.toString); // undefined

// ---------------------------------------------------------------------
// 6. LE POLYFILL de ton index.html (avec la correction 0 → O)
// ---------------------------------------------------------------------
const monObjectCreate = (function () {
  function F() {}                 // constructeur vide caché dans la closure
  return function (O) {
    if (arguments.length !== 1) {
      throw new Error("Object.create implementation only accepts one parameter");
    }
    F.prototype = O;              // ⚠️ ton fichier avait "= 0" (zéro) → corrigé
    return new F();               // objet vide dont le prototype est O
  };
})();
const lapin = monObjectCreate(animal);
console.log("6. polyfill :", lapin.crier(), Object.getPrototypeOf(lapin) === animal);
// new F() crée un objet dont le prototype est F.prototype → lien avec la leçon 10

// ---------------------------------------------------------------------
// 7. TON POO.html complété
// ---------------------------------------------------------------------
const parent = {
  nom: "parent",
  saluer() { return `Bonjour, je suis ${this.nom}`; },
};
const enfant = Object.create(parent);
enfant.nom = "enfant";
enfant.marcher = function () { return `${this.nom} marche`; };

const petitEnfant = Object.create(enfant);
petitEnfant.nom = "petit-enfant";

console.log("7.", petitEnfant.saluer());  // méthode du grand-parent
console.log("7.", petitEnfant.marcher()); // méthode du parent
// ⚠️ Ce n'est PAS de l'"héritage multiple" (plusieurs parents à la fois) mais un
//    héritage EN CHAÎNE. JS n'a pas d'héritage multiple → composition (leçon 13).

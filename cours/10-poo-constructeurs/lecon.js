// =====================================================================
// LEÇON 10 — POO (3/6) : fonctions constructeur, `new` et .prototype
// C'est la partie COMMENTÉE de ton index.html !
// Lancer : node cours/10-poo-constructeurs/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. UNE FONCTION CONSTRUCTEUR = un "moule" à objets
//    Convention : nom avec une MAJUSCULE (Animal, pas animal)
// ---------------------------------------------------------------------
function Animal(nom) {
  // this = le nouvel objet en cours de création
  this.nom = nom;                               // donnée PROPRE à chaque animal
  this.fourure = { couleur: "blanc", longueur: "courte" }; // ✅ propre → plus de partage !
}

// ---------------------------------------------------------------------
// 2. Animal.prototype = l'objet partagé par TOUTES les instances
//    → on y met les MÉTHODES (une seule copie en mémoire)
// ---------------------------------------------------------------------
Animal.prototype.pattes = 4;          // valeur par défaut (primitive : OK)
Animal.prototype.cri = "???";
Animal.prototype.crier = function () {
  return `${this.nom} : ${this.cri}`;
};

// ---------------------------------------------------------------------
// 3. INSTANCIATION avec new
// ---------------------------------------------------------------------
const poney = new Animal("Rainbow Dash");
const chat = new Animal("Croquette");

poney.pattes = 3;                     // propriété PROPRE qui masque celle du prototype
chat.cri = "Miaou";

console.log("3.", poney.crier(), "| pattes :", poney.pattes); // Rainbow Dash : ??? | 3
console.log("3.", chat.crier(), "| pattes :", chat.pattes);   // Croquette : Miaou | 4
console.log("3. méthode partagée ?", poney.crier === chat.crier); // true ✅ (vs factory)

poney.fourure.couleur = "rose";
console.log("3. fourure indépendante :", chat.fourure.couleur); // blanc ✅

/*
  QUE FAIT `new Animal("Rex")` ? 4 étapes :
    1. crée un objet vide {}
    2. relie son prototype à Animal.prototype
    3. exécute Animal avec this = ce nouvel objet
    4. renvoie l'objet (sauf si la fonction renvoie elle-même un objet)
*/

// ---------------------------------------------------------------------
// 4. RECODER new pour comprendre
// ---------------------------------------------------------------------
function monNew(Constructeur, ...args) {
  const obj = Object.create(Constructeur.prototype); // étapes 1 + 2
  const resultat = Constructeur.apply(obj, args);    // étape 3
  return resultat instanceof Object ? resultat : obj; // étape 4
}
const lapin = monNew(Animal, "Panpan");
console.log("4.", lapin.crier(), lapin instanceof Animal);

// ---------------------------------------------------------------------
// 5. LES LIENS ENTRE CONSTRUCTEUR, PROTOTYPE ET INSTANCE
// ---------------------------------------------------------------------
/*
       Animal  ──.prototype──▶  Animal.prototype  ◀──[[Prototype]]──  poney
          ▲                        │
          └──────.constructor──────┘
*/
console.log("5.", Object.getPrototypeOf(poney) === Animal.prototype); // true
console.log("5.", Animal.prototype.constructor === Animal);          // true
console.log("5.", poney.constructor.name);                           // "Animal"
console.log("5. instanceof :", poney instanceof Animal, poney instanceof Object);

// ---------------------------------------------------------------------
// 6. HÉRITAGE ENTRE CONSTRUCTEURS (l'ancienne méthode, avant class)
// ---------------------------------------------------------------------
function Cheval(nom, vitesse) {
  Animal.call(this, nom);   // 1) appeler le constructeur parent avec notre this
  this.vitesse = vitesse;
}
// 2) relier les prototypes : Cheval.prototype hérite d'Animal.prototype
Cheval.prototype = Object.create(Animal.prototype);
Cheval.prototype.constructor = Cheval; // 3) réparer le constructor
// 4) ajouter / redéfinir des méthodes
Cheval.prototype.cri = "Hiii";
Cheval.prototype.galoper = function () {
  return `${this.nom} galope à ${this.vitesse} km/h`;
};

const tornado = new Cheval("Tornado", 60);
console.log("6.", tornado.galoper());  // méthode de Cheval
console.log("6.", tornado.crier());    // méthode héritée d'Animal
console.log("6.", tornado instanceof Cheval, tornado instanceof Animal); // true true
// Chaîne : tornado → Cheval.prototype → Animal.prototype → Object.prototype → null

// C'est verbeux et facile à rater... → les classes ES6 font tout ça proprement (leçon 11)

// ---------------------------------------------------------------------
// 7. Méthode "statique" : attachée au constructeur, pas aux instances
// ---------------------------------------------------------------------
Animal.creerInconnu = function () {
  return new Animal("Inconnu");
};
console.log("7.", Animal.creerInconnu().nom, "| poney.creerInconnu :", poney.creerInconnu);

// ⚠️ Oublier new = bug : this n'est plus le nouvel objet
// const oups = Animal("Rex"); // en mode strict → TypeError

// =====================================================================
// LEÇON 11 — POO (4/6) : les classes ES6
// Lancer : node cours/11-poo-classes/lecon.js
// =====================================================================

/*
  `class` (ES2015) = une syntaxe plus claire pour faire EXACTEMENT
  ce qu'on a fait en leçon 10 (constructeur + prototype).
  Sous le capot, ce sont toujours des PROTOTYPES.
*/

// ---------------------------------------------------------------------
// 1. TA CLASSE Animal (équivalent de la leçon 10)
// ---------------------------------------------------------------------
class Animal {
  // Champ de classe : valeur par défaut, créée sur CHAQUE instance
  pattes = 4;

  // constructor : appelé automatiquement par new
  constructor(nom, cri = "???") {
    this.nom = nom;
    this.cri = cri;
    this.fourure = { couleur: "blanc", longueur: "courte" };
  }

  // Méthode → automatiquement placée sur Animal.prototype (partagée)
  crier() {
    return `${this.nom} : ${this.cri}`;
  }
}

const poney = new Animal("Rainbow Dash");
const chat = new Animal("Croquette", "Miaou");
console.log("1.", poney.crier(), "|", chat.crier());
console.log("1. méthode sur le prototype :", poney.crier === chat.crier);           // true
console.log("1. c'est une fonction :", typeof Animal);                              // function !
console.log("1. même mécanique :", Object.getPrototypeOf(poney) === Animal.prototype); // true

// Différences avec les fonctions constructeur :
// - appeler Animal() SANS new → TypeError (protection)
// - le code d'une classe est toujours en mode strict
// - les classes ne sont pas "hoistées" (déclarer avant d'utiliser)

// ---------------------------------------------------------------------
// 2. GETTERS / SETTERS : contrôler l'accès à une propriété
// ---------------------------------------------------------------------
class Rectangle {
  constructor(largeur, hauteur) {
    this.largeur = largeur;
    this.hauteur = hauteur;
  }

  get aire() {                     // propriété calculée (lecture)
    return this.largeur * this.hauteur;
  }

  set cote(valeur) {               // écriture contrôlée
    if (valeur <= 0) throw new RangeError("Le côté doit être positif");
    this.largeur = valeur;
    this.hauteur = valeur;
  }
}
const r = new Rectangle(3, 4);
console.log("2. aire :", r.aire);  // 12 — pas de parenthèses
r.cote = 5;
console.log("2. aire après cote = 5 :", r.aire);
try { r.cote = -1; } catch (e) { console.log("2.", e.message); }

// ---------------------------------------------------------------------
// 3. CHAMPS ET MÉTHODES PRIVÉS (#) : vraie ENCAPSULATION
// ---------------------------------------------------------------------
class CompteBancaire {
  #solde = 0;                      // privé : inaccessible hors de la classe
  #historique = [];

  constructor(titulaire, depotInitial = 0) {
    this.titulaire = titulaire;    // public
    if (depotInitial > 0) this.deposer(depotInitial);
  }

  get solde() {                    // lecture seule depuis l'extérieur
    return this.#solde;
  }

  deposer(montant) {
    this.#verifierMontant(montant);
    this.#solde += montant;
    this.#historique.push(`+${montant}`);
    return this;
  }

  retirer(montant) {
    this.#verifierMontant(montant);
    if (montant > this.#solde) throw new Error("Solde insuffisant");
    this.#solde -= montant;
    this.#historique.push(`-${montant}`);
    return this;
  }

  get historique() {
    return [...this.#historique];  // copie : on ne donne pas l'original
  }

  #verifierMontant(montant) {      // méthode privée
    if (typeof montant !== "number" || montant <= 0) {
      throw new Error("Montant invalide");
    }
  }
}

const compte = new CompteBancaire("Ana", 100);
compte.deposer(50).retirer(30);
console.log("3. solde :", compte.solde, "| historique :", compte.historique);
compte.solde = 1_000_000;          // ignoré : pas de setter
console.log("3. tentative de triche :", compte.solde); // toujours 120
// compte.#solde;                  // ❌ SyntaxError : champ privé
try { compte.retirer(9999); } catch (e) { console.log("3.", e.message); }

// ---------------------------------------------------------------------
// 4. STATIC : appartient à la CLASSE, pas aux instances
// ---------------------------------------------------------------------
class Utilisateur {
  static #compteur = 0;            // statique ET privé
  static ROLE_PAR_DEFAUT = "membre";

  constructor(nom) {
    Utilisateur.#compteur++;
    this.id = Utilisateur.#compteur;
    this.nom = nom;
    this.role = Utilisateur.ROLE_PAR_DEFAUT;
  }

  static get nombre() {
    return Utilisateur.#compteur;
  }

  // "Méthode usine" statique : une autre façon de construire
  static depuisJSON(json) {
    const data = JSON.parse(json);
    return new Utilisateur(data.nom);
  }
}
new Utilisateur("Ana");
new Utilisateur("Léo");
const u3 = Utilisateur.depuisJSON('{"nom":"Inès"}');
console.log("4.", u3, "| total :", Utilisateur.nombre);
console.log("4. u3.nombre :", u3.nombre); // undefined : pas accessible via l'instance
// Exemples natifs : Math.max(), Array.isArray(), Object.create(), Date.now()

// ---------------------------------------------------------------------
// 5. toString et autres méthodes "spéciales"
// ---------------------------------------------------------------------
class Point {
  constructor(x, y) { this.x = x; this.y = y; }
  toString() { return `Point(${this.x}, ${this.y})`; } // utilisé par les template strings
  equals(autre) { return autre instanceof Point && this.x === autre.x && this.y === autre.y; }
}
const p = new Point(1, 2);
console.log(`5. ${p}`, "| equals :", p.equals(new Point(1, 2)), "| === :", p === new Point(1, 2));
// === compare les RÉFÉRENCES : deux objets différents ne sont jamais ===

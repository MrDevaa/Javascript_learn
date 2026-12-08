// =====================================================================
// LEÇON 12 — POO (5/6) : héritage (extends, super) et polymorphisme
// Lancer : node cours/12-poo-heritage/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. CLASSE PARENTE
// ---------------------------------------------------------------------
class Animal {
  constructor(nom) {
    this.nom = nom;
  }
  crier() {
    return "...";
  }
  presenter() {
    // appelle crier() → la version utilisée dépend de l'objet réel (polymorphisme)
    return `Je suis ${this.nom} et je fais "${this.crier()}"`;
  }
  manger() {
    return `${this.nom} mange`;
  }
}

// ---------------------------------------------------------------------
// 2. extends : Poney HÉRITE de Animal (comme Object.create(animal) dans ton index.html)
// ---------------------------------------------------------------------
class Poney extends Animal {
  constructor(nom, couleur) {
    super(nom);              // ⚠️ OBLIGATOIRE avant d'utiliser this : appelle le constructor parent
    this.couleur = couleur;
  }
  crier() {                  // REDÉFINITION (override)
    return "Hiii";
  }
  marcher() {                // méthode en plus
    return "Cataclop";
  }
}

class Chat extends Animal {
  // pas de constructor → celui du parent est utilisé automatiquement
  crier() {
    return "Miaou";
  }
  manger() {
    // super.methode() : appeler la version du PARENT puis la compléter
    return `${super.manger()} des croquettes`;
  }
}

// Héritage sur plusieurs niveaux (ton "roger" qui hérite de poney)
class PoneyDeCourse extends Poney {
  constructor(nom, couleur, vitesse) {
    super(nom, couleur);
    this.vitesse = vitesse;
  }
  marcher() {
    return `${super.marcher()} ${super.marcher()} à ${this.vitesse} km/h !`;
  }
}

const poney = new Poney("Rainbow Dash", "bleu");
const chat = new Chat("Croquette");
const roger = new PoneyDeCourse("Gold Roger", "or", 50);

console.log("2.", poney.presenter());
console.log("2.", chat.manger());
console.log("2.", roger.presenter(), "|", roger.marcher(), "|", roger.manger());

// ---------------------------------------------------------------------
// 3. instanceof et la chaîne de prototypes
// ---------------------------------------------------------------------
console.log("3.", roger instanceof PoneyDeCourse, roger instanceof Poney, roger instanceof Animal); // true x3
console.log("3.", chat instanceof Poney); // false
// roger → PoneyDeCourse.prototype → Poney.prototype → Animal.prototype → Object.prototype
console.log("3.", Object.getPrototypeOf(PoneyDeCourse.prototype) === Poney.prototype); // true

// ---------------------------------------------------------------------
// 4. POLYMORPHISME : traiter des objets différents de la MÊME façon
// ---------------------------------------------------------------------
const ferme = [poney, chat, roger, new Animal("Bidule")];
for (const a of ferme) {
  console.log("4.", a.presenter()); // chacun crie à sa manière
}
// Le code qui parcourt la ferme ne connaît PAS les types précis :
// il sait juste que tous ont presenter(). Ajouter une classe Vache ne change rien ici.

// ---------------------------------------------------------------------
// 5. CLASSE "ABSTRAITE" : un modèle qu'on ne doit pas instancier directement
// ---------------------------------------------------------------------
class Forme {
  constructor() {
    if (new.target === Forme) {        // new.target = la classe appelée avec new
      throw new TypeError("Forme est abstraite : utilise Cercle ou Carre");
    }
  }
  aire() {
    throw new Error(`${this.constructor.name} doit implémenter aire()`);
  }
  decrire() {
    return `${this.constructor.name} d'aire ${this.aire().toFixed(2)}`;
  }
}

class Cercle extends Forme {
  constructor(rayon) { super(); this.rayon = rayon; }
  aire() { return Math.PI * this.rayon ** 2; }
}
class Carre extends Forme {
  constructor(cote) { super(); this.cote = cote; }
  aire() { return this.cote ** 2; }
}

const formes = [new Cercle(1), new Carre(3)];
formes.forEach(f => console.log("5.", f.decrire()));
const aireTotale = formes.reduce((acc, f) => acc + f.aire(), 0);
console.log("5. aire totale :", aireTotale.toFixed(2));
try { new Forme(); } catch (e) { console.log("5.", e.message); }

// ---------------------------------------------------------------------
// 6. HÉRITER DES CLASSES NATIVES
// ---------------------------------------------------------------------
class Pile extends Array {
  sommet() { return this[this.length - 1]; }
  estVide() { return this.length === 0; }
}
const pile = new Pile();
pile.push(1, 2, 3);                 // méthode héritée d'Array
console.log("6.", pile.sommet(), pile.estVide(), pile.length);
// Rappel leçon 07 : class MonErreur extends Error { ... }

// ---------------------------------------------------------------------
// 7. ⚠️ QUAND NE PAS HÉRITER
// ---------------------------------------------------------------------
// L'héritage doit exprimer "EST UN" : un Chat EST UN Animal ✅
// Pas "A UN" : une Voiture A UN Moteur → Voiture ne doit PAS extends Moteur ❌
// → pour "A UN", on utilise la COMPOSITION (leçon 13).
// Évite aussi les hiérarchies trop profondes (> 2-3 niveaux) : difficiles à maintenir.

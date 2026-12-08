// =====================================================================
// LEÇON 13 — POO (6/6) : les 4 piliers, la composition et les bonnes pratiques
// Lancer : node cours/13-poo-principes/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// PILIER 1 — ENCAPSULATION : protéger l'état interne
//   L'objet garde ses données privées et n'expose que des méthodes sûres.
// ---------------------------------------------------------------------
class Thermostat {
  #temperature = 20;                 // privé
  static MIN = 5;
  static MAX = 30;

  get temperature() { return this.#temperature; }

  regler(valeur) {                   // seul moyen de modifier : avec contrôle
    this.#temperature = Math.min(Thermostat.MAX, Math.max(Thermostat.MIN, valeur));
  }
}
const thermo = new Thermostat();
thermo.regler(100);
console.log("1. encapsulation :", thermo.temperature); // 30, jamais 100
// 3 façons de rendre privé en JS : #champ (moderne), closure (leçon 03), convention _champ (simple accord)

// ---------------------------------------------------------------------
// PILIER 2 — ABSTRACTION : cacher la complexité derrière une interface simple
// ---------------------------------------------------------------------
class MachineACafe {
  faireUnCafe() {                    // l'utilisateur n'a besoin que de ça
    this.#chaufferEau();
    this.#moudreGrains();
    this.#infuser();
    return "☕ Café prêt";
  }
  #chaufferEau() { /* détails internes */ }
  #moudreGrains() { /* détails internes */ }
  #infuser() { /* détails internes */ }
}
console.log("2. abstraction :", new MachineACafe().faireUnCafe());

// ---------------------------------------------------------------------
// PILIER 3 — HÉRITAGE : réutiliser via une relation "EST UN" (leçon 12)
// PILIER 4 — POLYMORPHISME : même message, réponses différentes
// ---------------------------------------------------------------------
class Notification {
  constructor(message) { this.message = message; }
  envoyer() { throw new Error("À implémenter"); }
}
class Email extends Notification {
  envoyer() { return `📧 Email : ${this.message}`; }
}
class SMS extends Notification {
  envoyer() { return `📱 SMS : ${this.message.slice(0, 20)}`; }
}
const notifs = [new Email("Votre commande est expédiée"), new SMS("Code de connexion : 123456")];
notifs.forEach(n => console.log("3-4.", n.envoyer()));

// Polymorphisme "duck typing" : en JS, pas besoin d'héritage !
// "Si ça marche comme un canard et cancane comme un canard, c'est un canard."
const pigeonVoyageur = { envoyer: () => "🐦 Pigeon : message livré" };
[...notifs, pigeonVoyageur].forEach(n => console.log("3-4. duck typing :", n.envoyer()));

// ---------------------------------------------------------------------
// 5. COMPOSITION plutôt qu'héritage : relation "A UN" / "SAIT FAIRE"
// ---------------------------------------------------------------------
// Problème : un Canard vole ET nage, un Poisson nage, un Avion vole...
// Avec l'héritage seul, on ne peut avoir qu'UN parent → impasse.

// a) Composition par objets : la voiture A UN moteur
class Moteur {
  constructor(puissance) { this.puissance = puissance; this.allume = false; }
  demarrer() { this.allume = true; return `Moteur ${this.puissance} ch démarré`; }
}
class Voiture {
  constructor(marque, moteur) {
    this.marque = marque;
    this.moteur = moteur;            // on INJECTE la dépendance
  }
  demarrer() { return `${this.marque} : ${this.moteur.demarrer()}`; } // délégation
}
console.log("5a.", new Voiture("Peugeot", new Moteur(130)).demarrer());

// b) Composition de comportements ("mixins") avec Object.assign
const peutVoler = { voler() { return `${this.nom} vole`; } };
const peutNager = { nager() { return `${this.nom} nage`; } };
const peutMarcher = { marcher() { return `${this.nom} marche`; } };

class Canard {
  constructor(nom) { this.nom = nom; }
}
Object.assign(Canard.prototype, peutVoler, peutNager, peutMarcher);

class Poisson {
  constructor(nom) { this.nom = nom; }
}
Object.assign(Poisson.prototype, peutNager);

const donald = new Canard("Donald");
console.log("5b.", donald.voler(), "|", donald.nager(), "|", donald.marcher());
console.log("5b.", new Poisson("Némo").nager(), "| Némo vole ?", typeof new Poisson("Némo").voler);

// c) Composition avec des fonctions usines (style très "JavaScript")
const creerRobot = (nom) => {
  const etat = { nom, batterie: 100 };
  return {
    ...peutMarcher,
    nom,
    get batterie() { return etat.batterie; },
    travailler() { etat.batterie -= 10; return `${nom} travaille`; },
  };
};
const r2 = creerRobot("R2");
console.log("5c.", r2.travailler(), "| batterie :", r2.batterie, "|", r2.marcher());

// ---------------------------------------------------------------------
// 6. PRINCIPES SOLID (version simple)
// ---------------------------------------------------------------------
/*
  S — Single responsibility : une classe = UNE responsabilité.
        ❌ Facture qui calcule, imprime ET envoie par email
        ✅ Facture (calcule) + ImprimanteFacture + EnvoiEmail
  O — Open/closed : ouvert à l'extension, fermé à la modification.
        Ajouter une classe SMS ne doit pas obliger à modifier le code qui envoie.
  L — Liskov : un enfant doit pouvoir remplacer son parent sans casser le code.
  I — Interface segregation : ne pas forcer un objet à avoir des méthodes inutiles.
        (mixins : le Poisson n'a pas voler())
  D — Dependency inversion : dépendre d'abstractions, injecter ses dépendances.
        (Voiture reçoit son Moteur au lieu de le créer elle-même)
*/

// Exemple : S + O + D réunis
class ServiceCommande {
  constructor(notificateur) {        // D : on injecte n'importe quoi qui a envoyer()
    this.notificateur = notificateur;
  }
  valider(numero) {                  // S : ne fait que valider
    return this.notificateur.envoyer(`Commande ${numero} validée`);
  }
}
// O : on change de canal sans toucher à ServiceCommande
console.log("6.", new ServiceCommande({ envoyer: m => `📧 ${m}` }).valider(42));
console.log("6.", new ServiceCommande({ envoyer: m => `📱 ${m}` }).valider(43));

// ---------------------------------------------------------------------
// 7. RÉCAP : QUELLE TECHNIQUE CHOISIR ?
// ---------------------------------------------------------------------
/*
  Un seul objet simple ............................ objet littéral { }
  Beaucoup d'objets du même type .................. class
  Relation "EST UN" claire (Chat est un Animal) ... extends
  Relation "A UN" / combiner des capacités ........ composition / mixins
  Données privées ................................. #champ ou closure
  Comprendre ce qui se passe sous le capot ........ prototypes (leçons 09-10)
*/

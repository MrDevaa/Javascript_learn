// SOLUTION 13 — node cours/13-poo-principes/solution.js

const peutAttaquer = {
  attaquer(cible) {
    cible.recevoirDegats(this.force);
    return `${this.nom} attaque ${cible.nom}`;
  },
};
const peutSoigner = {
  soigner(cible) {
    cible.recevoirSoin(20);
    return `${this.nom} soigne ${cible.nom}`;
  },
};

class Personnage {
  #pv = 100;

  constructor(nom, force = 10) {
    this.nom = nom;
    this.force = force;
  }
  get pv() {
    return this.#pv;
  }
  get estVivant() {
    return this.#pv > 0;
  }
  recevoirDegats(n) {
    this.#pv = Math.max(0, this.#pv - n);
  }
  recevoirSoin(n) {
    this.#pv = Math.min(100, this.#pv + n);
  }
}

class Guerrier extends Personnage {}
class Pretre extends Personnage {}
Object.assign(Guerrier.prototype, peutAttaquer);
Object.assign(Pretre.prototype, peutAttaquer, peutSoigner);

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
const conan = new Guerrier("Conan", 30);
const merlin = new Pretre("Merlin", 5);
verifier("pv initiaux", conan.pv, 100);
verifier("attaque", conan.attaquer(merlin), "Conan attaque Merlin");
verifier("pv après attaque", merlin.pv, 70);
verifier("soin", merlin.soigner(merlin), "Merlin soigne Merlin");
verifier("soin plafonné à 100", merlin.pv, 90);
merlin.soigner(merlin);
verifier("jamais > 100", merlin.pv, 100);
for (let i = 0; i < 5; i++) conan.attaquer(merlin);
verifier("jamais < 0", merlin.pv, 0);
verifier("estVivant", merlin.estVivant, false);
verifier("le guerrier ne soigne pas", typeof conan.soigner, "undefined");
verifier("le prêtre attaque aussi", typeof merlin.attaquer, "function");
conan.pv = 9999;
verifier("pv non modifiable directement", conan.pv, 100);

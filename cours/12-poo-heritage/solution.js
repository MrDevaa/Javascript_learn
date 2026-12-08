// SOLUTION 12 — node cours/12-poo-heritage/solution.js

class Employe {
  constructor(nom, salaireBase) {
    this.nom = nom;
    this.salaireBase = salaireBase;
  }
  salaire() {
    return this.salaireBase;
  }
  fiche() {
    return `${this.nom} (${this.constructor.name}) : ${this.salaire()} €`;
  }
}

class Manager extends Employe {
  constructor(nom, salaireBase, prime) {
    super(nom, salaireBase);
    this.prime = prime;
  }
  salaire() {
    return super.salaire() + this.prime;
  }
}

class Stagiaire extends Employe {
  salaire() {
    return super.salaire() / 2;
  }
}

function masseSalariale(employes) {
  return employes.reduce((acc, e) => acc + e.salaire(), 0);
}

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
const equipe = [
  new Employe("Ana", 2000),
  new Manager("Léo", 3000, 500),
  new Stagiaire("Inès", 1200),
];
verifier("Employe.salaire()", equipe[0].salaire(), 2000);
verifier("Manager.salaire()", equipe[1].salaire(), 3500);
verifier("Stagiaire.salaire()", equipe[2].salaire(), 600);
verifier("fiche Manager", equipe[1].fiche(), "Léo (Manager) : 3500 €");
verifier("Manager instanceof Employe", equipe[1] instanceof Employe, true);
verifier("Stagiaire instanceof Employe", equipe[2] instanceof Employe, true);
verifier("masseSalariale", masseSalariale(equipe), 6100);

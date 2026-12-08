// =====================================================================
// EXERCICE 12 — Héritage et polymorphisme : des employés
// Complète puis lance : node cours/12-poo-heritage/exercice.js
// =====================================================================

// 1) Classe Employe
//    - constructor(nom, salaireBase)
//    - salaire() → renvoie salaireBase
//    - fiche() → "<nom> (<NomDeLaClasse>) : <salaire()> €"
//      astuce : this.constructor.name donne le nom de la classe
class Employe {
  // TODO
}

// 2) Classe Manager qui hérite de Employe
//    - constructor(nom, salaireBase, prime) → utilise super
//    - salaire() → salaire du parent (super.salaire()) + prime
class Manager {
  // TODO (n'oublie pas extends)
}

// 3) Classe Stagiaire qui hérite de Employe
//    - salaire() → la moitié du salaire du parent
class Stagiaire {
  // TODO
}

// 4) masseSalariale(employes) : somme des salaire() de tous les employés
//    (le polymorphisme fait le travail : pas de if sur le type !)
function masseSalariale(employes) {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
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
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

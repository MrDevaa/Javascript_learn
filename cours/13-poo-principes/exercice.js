// =====================================================================
// EXERCICE 13 — Composition et encapsulation : un jeu de rôle
// Complète puis lance : node cours/13-poo-principes/exercice.js
// =====================================================================

// 1) MIXINS : complète ces objets de comportements
//    - peutAttaquer.attaquer(cible) : retire this.force aux PV de la cible
//                                     (cible.recevoirDegats(this.force))
//                                     renvoie "<nom> attaque <nom cible>"
//    - peutSoigner.soigner(cible)   : cible.recevoirSoin(20)
//                                     renvoie "<nom> soigne <nom cible>"
const peutAttaquer = {
  // TODO
};
const peutSoigner = {
  // TODO
};

// 2) ENCAPSULATION : classe Personnage
//    - champ privé #pv = 100
//    - constructor(nom, force = 10)
//    - getter pv ; getter estVivant (pv > 0)
//    - recevoirDegats(n) : pv diminue mais jamais sous 0
//    - recevoirSoin(n)   : pv augmente mais jamais au-dessus de 100
class Personnage {
  // TODO
}

// 3) COMPOSITION : Guerrier sait attaquer ; Pretre sait soigner ET attaquer
//    (utilise extends Personnage + Object.assign sur le prototype)
class Guerrier extends Personnage {}
class Pretre extends Personnage {}
// TODO : Object.assign(...)


// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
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
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

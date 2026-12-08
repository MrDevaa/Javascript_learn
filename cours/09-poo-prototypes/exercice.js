// =====================================================================
// EXERCICE 09 — Prototypes et Object.create
// Complète puis lance : node cours/09-poo-prototypes/exercice.js
// =====================================================================

// 1) Complète "vehicule" : propriété roues = 4 et méthode decrire()
//    qui renvoie "J'ai X roues" (utilise this)
const vehicule = {
  // TODO
};

// 2) Crée "moto" avec Object.create(vehicule) et donne-lui 2 roues
// TODO
const moto = {};

// 3) Crée "motoCross" qui hérite de moto, avec une méthode sauter()
//    qui renvoie "Je saute avec mes X roues"
// TODO
const motoCross = {};

// 4) Récupère les clés PROPRES de motoCross (pas les héritées)
// TODO
const clesPropres = [];

// 5) Bug à corriger : a et b partagent le même tableau "passagers".
//    Modifie UNIQUEMENT les lignes de création de a et b pour que chacun ait son tableau.
const navette = {
  passagers: [],
  monter(nom) { this.passagers.push(nom); },
};
const a = Object.create(navette); // TODO
const b = Object.create(navette); // TODO
a.monter("Ana");

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("vehicule.decrire()", vehicule.decrire(), "J'ai 4 roues");
  verifier("moto hérite de vehicule", Object.getPrototypeOf(moto) === vehicule, true);
  verifier("moto.decrire()", moto.decrire(), "J'ai 2 roues");
  verifier("motoCross hérite de moto", Object.getPrototypeOf(motoCross) === moto, true);
  verifier("motoCross.sauter()", motoCross.sauter(), "Je saute avec mes 2 roues");
  verifier("motoCross.decrire() (grand-parent)", motoCross.decrire(), "J'ai 2 roues");
  verifier("clés propres", clesPropres, ["sauter"]);
  verifier("a.passagers", a.passagers, ["Ana"]);
  verifier("b.passagers", b.passagers, []);
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

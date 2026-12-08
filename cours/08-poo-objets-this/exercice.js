// =====================================================================
// EXERCICE 08 — Objets et this
// Complète puis lance : node cours/08-poo-objets-this/exercice.js
// =====================================================================

// 1) Complète l'objet voiture :
//    - accelerer(n) : ajoute n à vitesse
//    - freiner(n)   : retire n à vitesse, sans descendre sous 0 (Math.max)
//    - description() : renvoie "Renault roule à X km/h"
//    - accelerer et freiner doivent être CHAÎNABLES (return this)
//    - un getter "enMouvement" qui renvoie true si vitesse > 0
const voiture = {
  marque: "Renault",
  vitesse: 0,
  // TODO
};

// 2) Ce code perd `this`. Corrige la ligne "const aboyer = ..." avec bind
const chien = {
  nom: "Rex",
  aboyer() {
    return `${this?.nom} aboie`;
  },
};
const aboyer = chien.aboyer; // TODO : corriger


// 3) Utilise call pour appeler "sePresenter" avec this = eleve et l'argument "Lyon"
function sePresenter(ville) {
  return `${this.prenom} habite à ${ville}`;
}
const eleve = { prenom: "Inès" };
const phrase = ""; // TODO

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("enMouvement à l'arrêt", voiture.enMouvement, false);
  voiture.accelerer(50).accelerer(30).freiner(20);
  verifier("vitesse après chaîne", voiture.vitesse, 60);
  verifier("description", voiture.description(), "Renault roule à 60 km/h");
  verifier("enMouvement", voiture.enMouvement, true);
  voiture.freiner(500);
  verifier("pas sous 0", voiture.vitesse, 0);
  verifier("bind", aboyer(), "Rex aboie");
  verifier("call", phrase, "Inès habite à Lyon");
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

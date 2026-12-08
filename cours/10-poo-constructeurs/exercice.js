// =====================================================================
// EXERCICE 10 — Fonctions constructeur et prototype
// Complète puis lance : node cours/10-poo-constructeurs/exercice.js
// =====================================================================

// 1) Fonction constructeur Livre(titre, auteur, pages)
//    - stocke les 3 valeurs sur this
//    - stocke aussi this.lu = false
// TODO
function Livre(titre, auteur, pages) {
}

// 2) Sur Livre.prototype, ajoute :
//    - resume() → "Titre de Auteur (X pages)"
//    - marquerLu() → met lu à true et renvoie this
// TODO


// 3) Constructeur BD(titre, auteur, pages, dessinateur) qui HÉRITE de Livre
//    - appelle Livre avec call
//    - stocke dessinateur
//    - relie BD.prototype à Livre.prototype (Object.create) + répare constructor
//    - redéfinit resume() → "Titre de Auteur, dessiné par Dessinateur (X pages)"
// TODO
function BD(titre, auteur, pages, dessinateur) {
}


// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  const l1 = new Livre("Dune", "Herbert", 600);
  const l2 = new Livre("Le Petit Prince", "Saint-Exupéry", 96);
  verifier("resume()", l1.resume(), "Dune de Herbert (600 pages)");
  verifier("lu par défaut", l1.lu, false);
  verifier("marquerLu chaînable", l1.marquerLu() === l1, true);
  verifier("lu après marquerLu", l1.lu, true);
  verifier("l2 non affecté", l2.lu, false);
  verifier("méthode partagée", l1.resume === l2.resume, true);
  verifier("resume pas une propriété propre", Object.hasOwn(l1, "resume"), false);

  const bd = new BD("Astérix", "Goscinny", 48, "Uderzo");
  verifier("BD.resume()", bd.resume(), "Astérix de Goscinny, dessiné par Uderzo (48 pages)");
  verifier("BD instanceof Livre", bd instanceof Livre, true);
  verifier("BD hérite de marquerLu", bd.marquerLu().lu, true);
  verifier("constructor réparé", bd.constructor === BD, true);
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

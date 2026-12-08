// =====================================================================
// EXERCICE 03 — Fonctions et closures
// Complète puis lance : node cours/03-fonctions/exercice.js
// =====================================================================

// 1) Fonction FLÉCHÉE estPair : renvoie true si n est pair
// TODO
const estPair = undefined;

// 2) moyenne(...notes) : renvoie la moyenne des nombres reçus (0 si aucun)
function moyenne(...notes) {
  // TODO
}

// 3) Closure : creerTirelire() renvoie un objet { deposer(montant), solde() }
//    Le solde doit être PRIVÉ (une variable dans creerTirelire, pas une propriété).
function creerTirelire() {
  // TODO
}

// 4) appliquer(tableau, fn) : renvoie un NOUVEAU tableau où fn est appliquée
//    à chaque élément (sans utiliser .map, avec une boucle)
function appliquer(tableau, fn) {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("estPair(4)", estPair(4), true);
  verifier("estPair(7)", estPair(7), false);
  verifier("moyenne(10, 12, 14)", moyenne(10, 12, 14), 12);
  verifier("moyenne()", moyenne(), 0);
  const t = creerTirelire();
  t.deposer(10);
  t.deposer(5);
  verifier("tirelire.solde()", t.solde(), 15);
  verifier("solde privé", t.solde === undefined || typeof t.solde === "function", true);
  verifier("appliquer", appliquer([1, 2, 3], x => x * 10), [10, 20, 30]);
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

// =====================================================================
// EXERCICE 01 — Variables et types
// Complète les TODO puis lance : node cours/01-variables-types/exercice.js
// Chaque test affiche ✅ ou ❌
// =====================================================================

// 1) Crée une constante prixHT valant 50 et une constante TAUX_TVA valant 0.2
// TODO


// 2) Calcule le prix TTC (prixHT * (1 + TAUX_TVA)) dans une constante prixTTC
// TODO


// 3) Crée une phrase avec un template literal : "Prix TTC : 60 €"
// TODO
const phrase = "";


// 4) Mets dans "estUnTableau" le résultat du test "liste est-elle un tableau ?"
const liste = [1, 2, 3];
// TODO
const estUnTableau = undefined;


// 5) Avec ??, donne la valeur "Invité" si pseudo est null
const pseudo = null;
// TODO
const pseudoAffiche = pseudo;


// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("prixTTC", prixTTC, 60);
  verifier("phrase", phrase, "Prix TTC : 60 €");
  verifier("estUnTableau", estUnTableau, true);
  verifier("pseudoAffiche", pseudoAffiche, "Invité");
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

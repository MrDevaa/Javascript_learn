// SOLUTION 01 — node cours/01-variables-types/solution.js

const prixHT = 50;
const TAUX_TVA = 0.2;
const prixTTC = prixHT * (1 + TAUX_TVA);
const phrase = `Prix TTC : ${prixTTC} €`;

const liste = [1, 2, 3];
const estUnTableau = Array.isArray(liste);

const pseudo = null;
const pseudoAffiche = pseudo ?? "Invité";

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
verifier("prixTTC", prixTTC, 60);
verifier("phrase", phrase, "Prix TTC : 60 €");
verifier("estUnTableau", estUnTableau, true);
verifier("pseudoAffiche", pseudoAffiche, "Invité");

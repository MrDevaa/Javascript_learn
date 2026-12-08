// =====================================================================
// EXERCICE 07 — Erreurs et modules
// 1. Complète validation.mjs
// 2. Complète la fonction ci-dessous
// 3. Lance : node cours/07-erreurs-modules/exercice.mjs
// =====================================================================

import * as validation from "./validation.mjs";
const { ValidationError, validerAge } = validation;

// 3) verifierSaisie(age) : appelle validerAge(age)
//    - si tout va bien, renvoie "OK"
//    - si c'est une ValidationError, renvoie "Champ <champ> : <message>"
//    - sinon, relance l'erreur
export function verifierSaisie(age) {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("ValidationError exportée", typeof ValidationError, "function");
  const err = new ValidationError("email", "Email invalide");
  verifier("hérite de Error", err instanceof Error, true);
  verifier("name", err.name, "ValidationError");
  verifier("champ", err.champ, "email");
  verifier("validerAge(30)", validerAge(30), true);
  verifier("verifierSaisie(30)", verifierSaisie(30), "OK");
  verifier("verifierSaisie('abc')", verifierSaisie("abc"), "Champ age : L'âge doit être un nombre");
  verifier("verifierSaisie(200)", verifierSaisie(200), "Champ age : L'âge doit être entre 0 et 120");
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

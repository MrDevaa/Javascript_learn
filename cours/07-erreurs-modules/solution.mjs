// SOLUTION 07 — node cours/07-erreurs-modules/solution.mjs
// (dans un vrai projet, ValidationError et validerAge seraient dans validation.mjs
//  avec le mot-clé export ; ici tout est regroupé pour la lisibilité)

export class ValidationError extends Error {
  constructor(champ, message) {
    super(message);
    this.name = "ValidationError";
    this.champ = champ;
  }
}

export function validerAge(age) {
  if (typeof age !== "number") {
    throw new ValidationError("age", "L'âge doit être un nombre");
  }
  if (age < 0 || age > 120) {
    throw new ValidationError("age", "L'âge doit être entre 0 et 120");
  }
  return true;
}

export function verifierSaisie(age) {
  try {
    validerAge(age);
    return "OK";
  } catch (e) {
    if (e instanceof ValidationError) {
      return `Champ ${e.champ} : ${e.message}`;
    }
    throw e;
  }
}

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
const err = new ValidationError("email", "Email invalide");
verifier("hérite de Error", err instanceof Error, true);
verifier("name", err.name, "ValidationError");
verifier("champ", err.champ, "email");
verifier("validerAge(30)", validerAge(30), true);
verifier("verifierSaisie(30)", verifierSaisie(30), "OK");
verifier("verifierSaisie('abc')", verifierSaisie("abc"), "Champ age : L'âge doit être un nombre");
verifier("verifierSaisie(200)", verifierSaisie(200), "Champ age : L'âge doit être entre 0 et 120");

// =====================================================================
// LEÇON 07 — Gestion des erreurs et modules
// Lancer : node cours/07-erreurs-modules/lecon.mjs
// =====================================================================

// ---------------------------------------------------------------------
// 1. IMPORTER depuis un module
// ---------------------------------------------------------------------
import Calculatrice, { PI, aireCercle } from "./math.mjs"; // défaut + nommés
import * as MathUtils from "./math.mjs";                  // tout dans un objet

console.log("1.", PI, aireCercle(2).toFixed(2), MathUtils.PI);
const calc = new Calculatrice();
console.log("1.", calc.additionner(0.1, 0.2));

// Dans le navigateur : <script type="module" src="app.js"></script>
// (il faut un petit serveur local, par ex. l'extension "Live Server" de VS Code)
// Dans Node : extension .mjs, ou "type": "module" dans package.json

// ---------------------------------------------------------------------
// 2. try / catch / finally
// ---------------------------------------------------------------------
try {
  JSON.parse("{ mauvais json }");
} catch (erreur) {
  console.log("2. nom :", erreur.name);        // SyntaxError
  console.log("2. message :", erreur.message);
} finally {
  console.log("2. finally : exécuté dans tous les cas");
}

// ---------------------------------------------------------------------
// 3. throw : lancer ses propres erreurs
// ---------------------------------------------------------------------
try {
  calc.diviser(10, 0);
} catch (e) {
  console.log("3.", e.message);
}
// Ton polyfill dans index.html fait pareil :
//   throw new Error('Object.create implementation only accepts one parameter');

// Types natifs : Error, TypeError, ReferenceError, SyntaxError, RangeError
try {
  aireCercle(-1);
} catch (e) {
  console.log("3.", e.name, "→", e.message, "| instanceof RangeError :", e instanceof RangeError);
}

try {
  const x = undefined;
  x.methode();          // appeler quelque chose sur undefined
} catch (e) {
  console.log("3.", e.name, "→", e.message);
}

// ---------------------------------------------------------------------
// 4. Erreurs PERSONNALISÉES (premier aperçu de class / extends / super)
// ---------------------------------------------------------------------
class SoldeInsuffisantError extends Error {
  constructor(solde, montant) {
    super(`Solde insuffisant : ${solde} € pour un retrait de ${montant} €`);
    this.name = "SoldeInsuffisantError";
    this.manque = montant - solde;
  }
}

function retirer(solde, montant) {
  if (montant > solde) throw new SoldeInsuffisantError(solde, montant);
  return solde - montant;
}

try {
  retirer(10, 50);
} catch (e) {
  if (e instanceof SoldeInsuffisantError) {
    console.log("4.", e.message, `(il manque ${e.manque} €)`);
  } else {
    throw e; // une erreur qu'on ne sait pas gérer → on la relance
  }
}

// ---------------------------------------------------------------------
// 5. BONNES PRATIQUES
// ---------------------------------------------------------------------
// - Ne jamais laisser un catch vide (bug caché).
// - Lancer des erreurs avec des messages clairs.
// - Un fichier = une responsabilité (ex : une classe par module).
// - const par défaut, === toujours, noms explicites.
console.log("5. Fin de la leçon 07");

// =====================================================================
// EXERCICE 02 — Conditions et boucles
// Complète les fonctions puis lance : node cours/02-conditions-boucles/exercice.js
// =====================================================================

// 1) Renvoie "FizzBuzz" si n est multiple de 3 ET de 5, "Fizz" si multiple de 3,
//    "Buzz" si multiple de 5, sinon le nombre lui-même.
function fizzBuzz(n) {
  // TODO
}

// 2) Renvoie la somme des nombres de 1 à n (avec une boucle).
function sommeJusqua(n) {
  // TODO
}

// 3) Renvoie le nombre de voyelles (a, e, i, o, u, y) dans le texte (minuscules).
//    Astuce : for...of sur la chaîne + "aeiouy".includes(lettre)
function compterVoyelles(texte) {
  // TODO
}

// 4) Renvoie "mineur" (<18), "majeur" (18-64) ou "senior" (65+)
function categorieAge(age) {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
verifier("fizzBuzz(15)", fizzBuzz(15), "FizzBuzz");
verifier("fizzBuzz(9)", fizzBuzz(9), "Fizz");
verifier("fizzBuzz(10)", fizzBuzz(10), "Buzz");
verifier("fizzBuzz(7)", fizzBuzz(7), 7);
verifier("sommeJusqua(100)", sommeJusqua(100), 5050);
verifier("compterVoyelles('bonjour')", compterVoyelles("bonjour"), 3);
verifier("categorieAge(12)", categorieAge(12), "mineur");
verifier("categorieAge(30)", categorieAge(30), "majeur");
verifier("categorieAge(70)", categorieAge(70), "senior");

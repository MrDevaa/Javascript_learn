// SOLUTION 02 — node cours/02-conditions-boucles/solution.js

function fizzBuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return n;
}

function sommeJusqua(n) {
  let somme = 0;
  for (let i = 1; i <= n; i++) {
    somme += i;
  }
  return somme;
}

function compterVoyelles(texte) {
  let total = 0;
  for (const lettre of texte) {
    if ("aeiouy".includes(lettre)) total++;
  }
  return total;
}

function categorieAge(age) {
  if (age < 18) return "mineur";
  if (age < 65) return "majeur";
  return "senior";
}

// ----------------------------- TESTS -----------------------------------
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

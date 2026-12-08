// SOLUTION 03 — node cours/03-fonctions/solution.js

const estPair = n => n % 2 === 0;

function moyenne(...notes) {
  if (notes.length === 0) return 0;
  let total = 0;
  for (const n of notes) total += n;
  return total / notes.length;
}

function creerTirelire() {
  let solde = 0; // privé grâce à la closure
  return {
    deposer(montant) {
      solde += montant;
    },
    solde() {
      return solde;
    },
  };
}

function appliquer(tableau, fn) {
  const resultat = [];
  for (const element of tableau) {
    resultat.push(fn(element));
  }
  return resultat;
}

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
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

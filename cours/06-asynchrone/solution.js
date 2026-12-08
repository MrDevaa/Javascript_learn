// SOLUTION 06 — node cours/06-asynchrone/solution.js

const PRODUITS = { 1: "Clavier", 2: "Souris", 3: "Écran" };
function chargerProduit(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (PRODUITS[id]) resolve(PRODUITS[id]);
      else reject(new Error(`Produit ${id} introuvable`));
    }, 100);
  });
}

function attendre(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function afficherProduit(id) {
  try {
    const nom = await chargerProduit(id);
    return `Produit : ${nom}`;
  } catch (err) {
    return `Erreur : ${err.message}`;
  }
}

async function chargerTous() {
  return Promise.all([chargerProduit(1), chargerProduit(2), chargerProduit(3)]);
}

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
(async () => {
  const debut = Date.now();
  await attendre(200);
  verifier("attendre(200) attend ~200 ms", Date.now() - debut >= 190, true);
  verifier("afficherProduit(1)", await afficherProduit(1), "Produit : Clavier");
  verifier("afficherProduit(9)", await afficherProduit(9), "Erreur : Produit 9 introuvable");
  const t = Date.now();
  verifier("chargerTous()", await chargerTous(), ["Clavier", "Souris", "Écran"]);
  verifier("en parallèle (< 250 ms)", Date.now() - t < 250, true);
})();

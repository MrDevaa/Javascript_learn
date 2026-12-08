// =====================================================================
// EXERCICE 06 — Asynchrone
// Complète puis lance : node cours/06-asynchrone/exercice.js
// =====================================================================

// Fausse "base de données" qui répond après un délai
const PRODUITS = { 1: "Clavier", 2: "Souris", 3: "Écran" };
function chargerProduit(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (PRODUITS[id]) resolve(PRODUITS[id]);
      else reject(new Error(`Produit ${id} introuvable`));
    }, 100);
  });
}

// 1) attendre(ms) : renvoie une promesse résolue après ms millisecondes
function attendre(ms) {
  // TODO
}

// 2) Fonction async : charge le produit d'id donné et renvoie "Produit : <nom>"
//    Si le produit n'existe pas, renvoie "Erreur : <message de l'erreur>" (try/catch)
async function afficherProduit(id) {
  // TODO
}

// 3) Fonction async : charge les produits 1, 2 et 3 EN PARALLÈLE (Promise.all)
//    et renvoie le tableau des noms
async function chargerTous() {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
(async () => {
  try {
    const debut = Date.now();
    await attendre(200);
    verifier("attendre(200) attend ~200 ms", Date.now() - debut >= 190, true);
    verifier("afficherProduit(1)", await afficherProduit(1), "Produit : Clavier");
    verifier("afficherProduit(9)", await afficherProduit(9), "Erreur : Produit 9 introuvable");
    const t = Date.now();
    verifier("chargerTous()", await chargerTous(), ["Clavier", "Souris", "Écran"]);
    verifier("en parallèle (< 250 ms)", Date.now() - t < 250, true);
  } catch (e) {
    console.log("❌ Erreur :", e.message);
  }
})();

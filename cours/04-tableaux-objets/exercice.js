// =====================================================================
// EXERCICE 04 — Tableaux et objets
// Complète puis lance : node cours/04-tableaux-objets/exercice.js
// =====================================================================

const produits = [
  { nom: "Clavier", prix: 50, stock: 10 },
  { nom: "Souris", prix: 25, stock: 0 },
  { nom: "Écran", prix: 200, stock: 3 },
];

// 1) Tableau contenant seulement les noms (map)
// TODO
const noms = [];

// 2) Produits avec un stock > 0 (filter)
// TODO
const enStock = [];

// 3) Valeur totale du stock : somme de prix × stock (reduce)
// TODO
const valeurStock = 0;

// 4) Le produit dont le nom est "Écran" (find)
// TODO
const ecran = undefined;

// 5) Avec la déstructuration, récupère "nom" et "prix" du premier produit
// TODO : remplace les deux lignes ci-dessous par UNE ligne : const { ... } = produits[0];
const nom = undefined;
const prix = undefined;

// 6) Crée "promo" : une copie du clavier avec prix 40 (spread), sans modifier l'original
// TODO
const promo = {};

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nomTest, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nomTest, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  verifier("noms", noms, ["Clavier", "Souris", "Écran"]);
  verifier("enStock", enStock.map(p => p.nom), ["Clavier", "Écran"]);
  verifier("valeurStock", valeurStock, 1100);
  verifier("ecran", ecran?.prix, 200);
  verifier("déstructuration", [nom, prix], ["Clavier", 50]);
  verifier("promo", promo, { nom: "Clavier", prix: 40, stock: 10 });
  verifier("original intact", produits[0].prix, 50);
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

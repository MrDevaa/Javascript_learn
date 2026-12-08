// SOLUTION 04 — node cours/04-tableaux-objets/solution.js

const produits = [
  { nom: "Clavier", prix: 50, stock: 10 },
  { nom: "Souris", prix: 25, stock: 0 },
  { nom: "Écran", prix: 200, stock: 3 },
];

const noms = produits.map(p => p.nom);
const enStock = produits.filter(p => p.stock > 0);
const valeurStock = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);
const ecran = produits.find(p => p.nom === "Écran");
const { nom, prix } = produits[0];
const promo = { ...produits[0], prix: 40 };

// ----------------------------- TESTS -----------------------------------
function verifier(nomTest, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nomTest, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
verifier("noms", noms, ["Clavier", "Souris", "Écran"]);
verifier("enStock", enStock.map(p => p.nom), ["Clavier", "Écran"]);
verifier("valeurStock", valeurStock, 1100);
verifier("ecran", ecran?.prix, 200);
verifier("déstructuration", [nom, prix], ["Clavier", 50]);
verifier("promo", promo, { nom: "Clavier", prix: 40, stock: 10 });
verifier("original intact", produits[0].prix, 50);

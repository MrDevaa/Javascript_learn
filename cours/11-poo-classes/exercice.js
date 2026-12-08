// =====================================================================
// EXERCICE 11 — Les classes
// Complète puis lance : node cours/11-poo-classes/exercice.js
// =====================================================================

// Crée une classe Panier :
//  - champ PRIVÉ #articles (tableau vide au départ)
//  - constructor(client) : stocke client (public)
//  - ajouter(nom, prix, quantite = 1) :
//       lance une Error("Prix invalide") si prix <= 0
//       ajoute { nom, prix, quantite } dans #articles
//       renvoie this (chaînable)
//  - retirer(nom) : enlève l'article portant ce nom, renvoie this
//  - getter total : somme de prix × quantite
//  - getter nombreArticles : somme des quantités
//  - static TVA = 0.2
//  - getter totalTTC : total × (1 + Panier.TVA), arrondi à 2 décimales
//       (astuce : Math.round(x * 100) / 100)
class Panier {
  // TODO
}

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
  const p = new Panier("Ana");
  verifier("client", p.client, "Ana");
  verifier("total vide", p.total, 0);
  p.ajouter("Stylo", 2, 3).ajouter("Cahier", 5).ajouter("Sac", 30);
  verifier("total", p.total, 41);
  verifier("nombreArticles", p.nombreArticles, 5);
  verifier("TVA statique", Panier.TVA, 0.2);
  verifier("totalTTC", p.totalTTC, 49.2);
  p.retirer("Sac");
  verifier("total après retrait", p.total, 11);
  verifier("#articles privé", p.articles, undefined);
  let erreur = "";
  try { p.ajouter("Gratuit", 0); } catch (e) { erreur = e.message; }
  verifier("prix invalide", erreur, "Prix invalide");
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

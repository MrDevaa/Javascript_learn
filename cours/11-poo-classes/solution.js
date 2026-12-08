// SOLUTION 11 — node cours/11-poo-classes/solution.js

class Panier {
  static TVA = 0.2;
  #articles = [];

  constructor(client) {
    this.client = client;
  }

  ajouter(nom, prix, quantite = 1) {
    if (prix <= 0) throw new Error("Prix invalide");
    this.#articles.push({ nom, prix, quantite });
    return this;
  }

  retirer(nom) {
    this.#articles = this.#articles.filter(a => a.nom !== nom);
    return this;
  }

  get total() {
    return this.#articles.reduce((acc, a) => acc + a.prix * a.quantite, 0);
  }

  get nombreArticles() {
    return this.#articles.reduce((acc, a) => acc + a.quantite, 0);
  }

  get totalTTC() {
    return Math.round(this.total * (1 + Panier.TVA) * 100) / 100;
  }
}

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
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

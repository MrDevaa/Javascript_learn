// SOLUTION 10 — node cours/10-poo-constructeurs/solution.js

function Livre(titre, auteur, pages) {
  this.titre = titre;
  this.auteur = auteur;
  this.pages = pages;
  this.lu = false;
}

Livre.prototype.resume = function () {
  return `${this.titre} de ${this.auteur} (${this.pages} pages)`;
};
Livre.prototype.marquerLu = function () {
  this.lu = true;
  return this;
};

function BD(titre, auteur, pages, dessinateur) {
  Livre.call(this, titre, auteur, pages);
  this.dessinateur = dessinateur;
}
BD.prototype = Object.create(Livre.prototype);
BD.prototype.constructor = BD;
BD.prototype.resume = function () {
  return `${this.titre} de ${this.auteur}, dessiné par ${this.dessinateur} (${this.pages} pages)`;
};

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
const l1 = new Livre("Dune", "Herbert", 600);
const l2 = new Livre("Le Petit Prince", "Saint-Exupéry", 96);
verifier("resume()", l1.resume(), "Dune de Herbert (600 pages)");
verifier("lu par défaut", l1.lu, false);
verifier("marquerLu chaînable", l1.marquerLu() === l1, true);
verifier("lu après marquerLu", l1.lu, true);
verifier("l2 non affecté", l2.lu, false);
verifier("méthode partagée", l1.resume === l2.resume, true);
verifier("resume pas une propriété propre", Object.hasOwn(l1, "resume"), false);

const bd = new BD("Astérix", "Goscinny", 48, "Uderzo");
verifier("BD.resume()", bd.resume(), "Astérix de Goscinny, dessiné par Uderzo (48 pages)");
verifier("BD instanceof Livre", bd instanceof Livre, true);
verifier("BD hérite de marquerLu", bd.marquerLu().lu, true);
verifier("constructor réparé", bd.constructor === BD, true);

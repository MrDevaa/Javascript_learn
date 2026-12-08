// SOLUTION 14 — node cours/14-projet-final/solution.mjs

import { Document } from "./Document.mjs";
import { Livre } from "./documents.mjs";
import { Membre } from "./Membre.mjs";
import { Mediatheque } from "./Mediatheque.mjs";

export class JeuVideo extends Document {
  constructor(titre, annee, plateforme, ageMinimum) {
    super(titre, annee);
    this.plateforme = plateforme;
    this.ageMinimum = ageMinimum;
  }
  get dureePretJours() {
    return 14;
  }
  description() {
    return `${super.description()} — ${this.plateforme}, ${this.ageMinimum}+`;
  }
}

export class MembreEnfant extends Membre {
  static LIMITE_EMPRUNTS = 2;

  constructor(nom, age) {
    super(nom);
    this.age = age;
  }
  peutEmprunterDocument(document) {
    if (document.ageMinimum !== undefined && document.ageMinimum > this.age) {
      return false;
    }
    return this.peutEmprunter();
  }
}

export const journalMemoire = {
  lignes: [],
  ecrire(message) {
    this.lignes.push(message);
  },
};

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
const zelda = new JeuVideo("Zelda", 2017, "Switch", 12);
const gta = new JeuVideo("GTA", 2013, "PS5", 18);
verifier("JeuVideo hérite de Document", zelda instanceof Document, true);
verifier("dureePretJours", zelda.dureePretJours, 14);
verifier("description", zelda.description().endsWith("— Switch, 12+"), true);

const tom = new MembreEnfant("Tom", 13);
verifier("limite enfant", MembreEnfant.LIMITE_EMPRUNTS, 2);
verifier("Tom peut emprunter Zelda", tom.peutEmprunterDocument(zelda), true);
verifier("Tom ne peut pas emprunter GTA", tom.peutEmprunterDocument(gta), false);

const media = new Mediatheque("Test", journalMemoire);
const livre = new Livre("Tintin", 1930, "Hergé", 62);
media.ajouterDocument(zelda, livre).inscrire(tom);
media.emprunter("Tom", zelda.id);
media.emprunter("Tom", livre.id);
verifier("journal en mémoire", journalMemoire.lignes.length, 3);
verifier("journal contenu", journalMemoire.lignes[1], 'Tom emprunte "Zelda" pour 14 jours');
verifier("Tom a atteint sa limite", tom.peutEmprunter(), false);

// =====================================================================
// documents.mjs : les types concrets de documents (HÉRITAGE)
// =====================================================================
import { Document } from "./Document.mjs";

export class Livre extends Document {
  constructor(titre, annee, auteur, pages) {
    super(titre, annee);
    this.auteur = auteur;
    this.pages = pages;
  }

  get dureePretJours() {
    return 21;
  }

  description() {
    // on RÉUTILISE la description du parent et on la complète
    return `${super.description()} — ${this.auteur}, ${this.pages} p.`;
  }
}

export class DVD extends Document {
  constructor(titre, annee, realisateur, dureeMinutes) {
    super(titre, annee);
    this.realisateur = realisateur;
    this.dureeMinutes = dureeMinutes;
  }

  get dureePretJours() {
    return 7;
  }

  description() {
    return `${super.description()} — ${this.realisateur}, ${this.dureeMinutes} min`;
  }
}

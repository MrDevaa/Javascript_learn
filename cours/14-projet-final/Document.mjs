// =====================================================================
// PROJET FINAL — Gestion d'une médiathèque
// Document.mjs : classe ABSTRAITE parente de tous les documents
// =====================================================================

export class Document {
  static #prochainId = 1;
  #disponible = true;

  constructor(titre, annee) {
    if (new.target === Document) {
      throw new TypeError("Document est abstraite : utilise Livre, DVD...");
    }
    this.id = Document.#prochainId++;
    this.titre = titre;
    this.annee = annee;
  }

  // ENCAPSULATION : l'état d'emprunt n'est modifiable que par ces méthodes
  get disponible() {
    return this.#disponible;
  }

  marquerEmprunte() {
    if (!this.#disponible) throw new Error(`"${this.titre}" est déjà emprunté`);
    this.#disponible = false;
  }

  marquerRendu() {
    this.#disponible = true;
  }

  // POLYMORPHISME : chaque type de document définit sa propre durée de prêt
  get dureePretJours() {
    throw new Error(`${this.constructor.name} doit définir dureePretJours`);
  }

  description() {
    const etat = this.#disponible ? "✅ disponible" : "❌ emprunté";
    return `[${this.id}] ${this.constructor.name} — ${this.titre} (${this.annee}) ${etat}`;
  }
}

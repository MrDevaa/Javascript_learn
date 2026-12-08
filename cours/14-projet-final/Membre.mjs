// =====================================================================
// Membre.mjs : un adhérent de la médiathèque
// =====================================================================

export class Membre {
  static LIMITE_EMPRUNTS = 3;
  #emprunts = []; // documents actuellement empruntés (privé)

  constructor(nom) {
    this.nom = nom;
  }

  get emprunts() {
    return [...this.#emprunts]; // copie : personne ne peut modifier la liste de l'extérieur
  }

  peutEmprunter() {
    return this.#emprunts.length < this.constructor.LIMITE_EMPRUNTS;
  }

  ajouterEmprunt(document) {
    if (!this.peutEmprunter()) {
      throw new Error(`${this.nom} a atteint sa limite de ${this.constructor.LIMITE_EMPRUNTS} emprunts`);
    }
    this.#emprunts.push(document);
  }

  retirerEmprunt(document) {
    this.#emprunts = this.#emprunts.filter(d => d !== document);
  }
}

// HÉRITAGE + redéfinition d'une propriété statique
export class MembrePremium extends Membre {
  static LIMITE_EMPRUNTS = 10;
}

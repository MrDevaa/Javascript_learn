// =====================================================================
// Mediatheque.mjs : orchestre documents et membres (COMPOSITION)
// La médiathèque A DES documents et A DES membres : elle n'hérite de rien.
// =====================================================================

export class Mediatheque {
  #documents = new Map(); // id → document
  #membres = new Map();   // nom → membre
  #journal;               // dépendance INJECTÉE (n'importe quel objet avec ecrire())

  constructor(nom, journal = { ecrire: () => {} }) {
    this.nom = nom;
    this.#journal = journal;
  }

  ajouterDocument(...documents) {
    for (const doc of documents) this.#documents.set(doc.id, doc);
    return this;
  }

  inscrire(membre) {
    this.#membres.set(membre.nom, membre);
    this.#journal.ecrire(`Inscription de ${membre.nom}`);
    return this;
  }

  emprunter(nomMembre, idDocument) {
    const membre = this.#trouverMembre(nomMembre);
    const doc = this.#trouverDocument(idDocument);

    if (!membre.peutEmprunter()) {
      throw new Error(`${membre.nom} a atteint sa limite d'emprunts`);
    }
    doc.marquerEmprunte();     // lance une erreur si déjà emprunté
    membre.ajouterEmprunt(doc);

    const msg = `${membre.nom} emprunte "${doc.titre}" pour ${doc.dureePretJours} jours`;
    this.#journal.ecrire(msg);
    return msg;
  }

  rendre(nomMembre, idDocument) {
    const membre = this.#trouverMembre(nomMembre);
    const doc = this.#trouverDocument(idDocument);
    if (!membre.emprunts.includes(doc)) {
      throw new Error(`${membre.nom} n'a pas emprunté "${doc.titre}"`);
    }
    membre.retirerEmprunt(doc);
    doc.marquerRendu();
    this.#journal.ecrire(`${membre.nom} rend "${doc.titre}"`);
  }

  rechercher(texte) {
    const t = texte.toLowerCase();
    return [...this.#documents.values()].filter(d => d.titre.toLowerCase().includes(t));
  }

  get disponibles() {
    return [...this.#documents.values()].filter(d => d.disponible);
  }

  inventaire() {
    return [...this.#documents.values()].map(d => d.description()).join("\n");
  }

  #trouverMembre(nom) {
    const membre = this.#membres.get(nom);
    if (!membre) throw new Error(`Membre inconnu : ${nom}`);
    return membre;
  }

  #trouverDocument(id) {
    const doc = this.#documents.get(id);
    if (!doc) throw new Error(`Document inconnu : ${id}`);
    return doc;
  }
}

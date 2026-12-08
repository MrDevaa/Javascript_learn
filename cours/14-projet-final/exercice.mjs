// =====================================================================
// EXERCICE 14 — Étendre la médiathèque
// Lancer : node cours/14-projet-final/exercice.mjs
//
// Lis d'abord main.mjs et les autres fichiers du dossier.
// Puis complète les TODO ci-dessous (tout se fait dans CE fichier).
// =====================================================================

import { Document } from "./Document.mjs";
import { Livre } from "./documents.mjs";
import { Membre } from "./Membre.mjs";
import { Mediatheque } from "./Mediatheque.mjs";

// 1) HÉRITAGE : crée une classe JeuVideo qui hérite de Document
//    - constructor(titre, annee, plateforme, ageMinimum)
//    - dureePretJours → 14
//    - description() → description du parent + " — <plateforme>, <ageMinimum>+"
export class JeuVideo extends Document {
  // TODO
}

// 2) POLYMORPHISME : crée une classe MembreEnfant qui hérite de Membre
//    - static LIMITE_EMPRUNTS = 2
//    - constructor(nom, age) → stocke age
//    - redéfinit peutEmprunterDocument(document) :
//        renvoie false si document.ageMinimum existe et est > this.age,
//        sinon renvoie this.peutEmprunter()
export class MembreEnfant extends Membre {
  // TODO
}

// 3) INJECTION DE DÉPENDANCE : crée un objet journalMemoire qui a
//    - une propriété lignes = []
//    - une méthode ecrire(message) qui ajoute message dans lignes
export const journalMemoire = {
  // TODO
};

// ----------------------------- TESTS (ne pas modifier) -----------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
try {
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
} catch (e) {
  console.log("❌ Erreur :", e.message);
}

// 4) BONUS (sans test) : ajoute à Mediatheque une méthode statistiques()
//    qui renvoie { total, empruntes, parType: { Livre: 2, DVD: 1, ... } }

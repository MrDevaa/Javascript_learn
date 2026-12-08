// =====================================================================
// LEÇON 14 — PROJET FINAL : une médiathèque en POO
// Lancer : node cours/14-projet-final/main.mjs
//
// Ce projet réunit TOUT le cours :
//   Document.mjs    → classe abstraite, champs privés, static, getters
//   documents.mjs   → héritage (extends/super), polymorphisme (dureePretJours)
//   Membre.mjs      → encapsulation, héritage d'une propriété statique
//   Mediatheque.mjs → composition, injection de dépendance, Map, erreurs
//   main.mjs        → modules, try/catch, utilisation de l'ensemble
// =====================================================================

import { Livre, DVD } from "./documents.mjs";
import { Membre, MembrePremium } from "./Membre.mjs";
import { Mediatheque } from "./Mediatheque.mjs";

// Un "journal" simple : n'importe quel objet avec ecrire() convient (duck typing)
const journalConsole = {
  ecrire(message) {
    console.log(`   📝 ${message}`);
  },
};

const media = new Mediatheque("Médiathèque du quartier", journalConsole);

const dune = new Livre("Dune", 1965, "Frank Herbert", 600);
const prince = new Livre("Le Petit Prince", 1943, "Saint-Exupéry", 96);
const matrix = new DVD("Matrix", 1999, "Wachowski", 136);
const amelie = new DVD("Le Fabuleux Destin d'Amélie Poulain", 2001, "Jeunet", 122);

media.ajouterDocument(dune, prince, matrix, amelie);

console.log("=== Inscriptions ===");
const ana = new Membre("Ana");
const leo = new MembrePremium("Léo");
media.inscrire(ana).inscrire(leo);

console.log("\n=== Emprunts ===");
console.log(media.emprunter("Ana", dune.id));    // 21 jours (Livre)
console.log(media.emprunter("Ana", matrix.id));  // 7 jours (DVD) → polymorphisme

console.log("\n=== Gestion des erreurs ===");
const essais = [
  () => media.emprunter("Léo", dune.id),       // déjà emprunté
  () => media.emprunter("Zoé", prince.id),     // membre inconnu
  () => media.rendre("Léo", matrix.id),        // Léo ne l'a pas
];
for (const essai of essais) {
  try {
    essai();
  } catch (e) {
    console.log(`   ⚠️  ${e.message}`);
  }
}

console.log("\n=== Limite d'emprunts (Membre : 3, Premium : 10) ===");
console.log(`   Ana peut emprunter ? ${ana.peutEmprunter()} (${ana.emprunts.length}/${Membre.LIMITE_EMPRUNTS})`);
console.log(`   Limite de Léo : ${MembrePremium.LIMITE_EMPRUNTS}`);

console.log("\n=== Inventaire ===");
console.log(media.inventaire());

console.log("\n=== Retour ===");
media.rendre("Ana", dune.id);
console.log(`   Disponibles : ${media.disponibles.map(d => d.titre).join(", ")}`);

console.log("\n=== Recherche 'le' ===");
media.rechercher("le").forEach(d => console.log("  ", d.description()));

console.log("\n=== Encapsulation ===");
try {
  dune.disponible = false; // pas de setter → erreur en mode strict (les modules le sont toujours)
} catch (e) {
  console.log(`   ⚠️  ${e.message}`);
}
console.log(`   dune.disponible après tentative : ${dune.disponible}`);
try {
  new (Object.getPrototypeOf(Livre))("Abstrait", 2000); // new Document(...)
} catch (e) {
  console.log(`   ⚠️  ${e.message}`);
}

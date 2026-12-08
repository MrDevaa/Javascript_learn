// =====================================================================
// LEÇON 05 — Le DOM et les événements (JavaScript dans le navigateur)
// ⚠️ Ce fichier ne se lance PAS avec node : ouvre index.html dans le navigateur.
// =====================================================================

/*
  Le DOM (Document Object Model) = la page HTML transformée en OBJETS
  que JavaScript peut lire et modifier. "document" est l'objet racine.
*/

// ---------------------------------------------------------------------
// 1. SÉLECTIONNER des éléments
// ---------------------------------------------------------------------
const titre = document.getElementById("titre");       // par id
const premiereCarte = document.querySelector(".carte"); // 1er élément (sélecteur CSS)
const tousLesLi = document.querySelectorAll("li");     // tous (NodeList)
console.log("1.", titre, premiereCarte, tousLesLi.length);

// ---------------------------------------------------------------------
// 2. LIRE et MODIFIER
// ---------------------------------------------------------------------
titre.textContent = "Leçon 05 — Le DOM (modifié par JS !)"; // texte (sûr)
// titre.innerHTML = "<em>HTML</em>"; // ⚠️ jamais avec une saisie utilisateur (faille XSS)
titre.style.fontFamily = "Georgia, serif";              // style inline
// classList.add / remove / toggle / contains → gérer les classes CSS

// ---------------------------------------------------------------------
// 3. ÉVÉNEMENTS : réagir aux actions de l'utilisateur
// ---------------------------------------------------------------------
let clics = 0;
const compteur = document.querySelector("#compteur");

document.querySelector("#btn").addEventListener("click", (event) => {
  clics++;
  compteur.textContent = `Clics : ${clics}`;
  console.log("3. cliqué sur", event.target);
});

document.querySelector("#btn-couleur").addEventListener("click", () => {
  titre.classList.toggle("actif");
});

// ---------------------------------------------------------------------
// 4. FORMULAIRE : empêcher le rechargement avec preventDefault
// ---------------------------------------------------------------------
const form = document.querySelector("#form-salut");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const prenom = form.elements.prenom.value.trim();
  document.querySelector("#message").textContent = `Bonjour ${prenom} !`;
  form.reset();
});

// ---------------------------------------------------------------------
// 5. CRÉER des éléments + DÉLÉGATION d'événements
// ---------------------------------------------------------------------
const liste = document.querySelector("#liste");

const nouveau = document.createElement("li");   // créer
nouveau.textContent = "Ajouté par JavaScript";
liste.append(nouveau);                          // insérer
// nouveau.remove();                            // supprimer

// Un seul écouteur sur le parent, au lieu d'un par <li>
liste.addEventListener("click", (e) => {
  if (e.target.matches("li")) {
    e.target.classList.toggle("fait");
  }
});

// ---------------------------------------------------------------------
// 6. localStorage : garder des données même après fermeture de la page
// ---------------------------------------------------------------------
const visites = Number(localStorage.getItem("visites") ?? 0) + 1;
localStorage.setItem("visites", visites);
console.log(`6. Tu as ouvert cette page ${visites} fois`);
// Pour des objets : localStorage.setItem("cle", JSON.stringify(objet))
//                   JSON.parse(localStorage.getItem("cle"))

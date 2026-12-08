// =====================================================================
// EXERCICE 05 — Liste de tâches (ouvre exercice.html dans le navigateur)
// =====================================================================

const form = document.querySelector("#form");
const champ = document.querySelector("#champ");
const liste = document.querySelector("#taches");
const resume = document.querySelector("#resume");

// 1) Quand le formulaire est soumis :
//    - empêche le rechargement de la page
//    - crée un <li> avec le texte du champ (textContent, PAS innerHTML)
//    - ajoute-le dans la liste
//    - vide le champ
//    - appelle mettreAJourResume()
// TODO


// 2) Quand on clique sur un <li> : bascule la classe "fait" (délégation sur "liste")
// TODO


// 3) Affiche dans "resume" : "X tâche(s), Y terminée(s)"
//    Astuce : liste.querySelectorAll("li").length et liste.querySelectorAll("li.fait").length
function mettreAJourResume() {
  // TODO
}

// 4) BONUS : double-clic sur un <li> = le supprimer (événement "dblclick")

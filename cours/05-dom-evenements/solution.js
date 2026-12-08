// SOLUTION 05 — dans exercice.html, remplace src="exercice.js" par src="solution.js"

const form = document.querySelector("#form");
const champ = document.querySelector("#champ");
const liste = document.querySelector("#taches");
const resume = document.querySelector("#resume");

// 1)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const li = document.createElement("li");
  li.textContent = champ.value.trim();
  liste.append(li);
  champ.value = "";
  champ.focus();
  mettreAJourResume();
});

// 2)
liste.addEventListener("click", (e) => {
  if (e.target.matches("li")) {
    e.target.classList.toggle("fait");
    mettreAJourResume();
  }
});

// 3)
function mettreAJourResume() {
  const total = liste.querySelectorAll("li").length;
  const faites = liste.querySelectorAll("li.fait").length;
  resume.textContent = `${total} tâche(s), ${faites} terminée(s)`;
}

// 4) BONUS
liste.addEventListener("dblclick", (e) => {
  if (e.target.matches("li")) {
    e.target.remove();
    mettreAJourResume();
  }
});

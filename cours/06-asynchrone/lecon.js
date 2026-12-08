// =====================================================================
// LEÇON 06 — L'asynchrone : callbacks, promesses, async/await
// Lancer : node cours/06-asynchrone/lecon.js
// =====================================================================

/*
  JavaScript n'exécute qu'UNE chose à la fois (mono-thread).
  Pour ne pas bloquer pendant une attente (réseau, timer, fichier...),
  on LANCE l'opération et on RÉAGIT quand le résultat arrive.

  Boucle d'événements (event loop) :
  1. JS exécute tout le code synchrone (pile d'appels).
  2. Les tâches terminées attendent dans une file.
  3. Quand la pile est vide, la boucle exécute la suivante.
     (Les promesses passent avant les timers : "micro-tâches".)
*/

const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  // -------------------------------------------------------------------
  // 1. L'ordre d'exécution
  // -------------------------------------------------------------------
  console.log("1. A");
  setTimeout(() => console.log("1. C (timer, après 0 ms)"), 0);
  Promise.resolve().then(() => console.log("1. B (promesse : micro-tâche, avant le timer)"));
  console.log("1. A bis (synchrone, toujours en premier)");
  await attendre(20);

  // -------------------------------------------------------------------
  // 2. Les callbacks (ancienne méthode)
  // -------------------------------------------------------------------
  function chargerUserCallback(id, callback) {
    setTimeout(() => callback({ id, nom: "Ana" }), 100);
  }
  await new Promise((fin) => {
    chargerUserCallback(1, (user) => {
      console.log("2. callback :", user.nom);
      fin();
    });
  });
  // Problème : callbacks imbriqués les uns dans les autres = "callback hell"

  // -------------------------------------------------------------------
  // 3. Les promesses : une valeur FUTURE
  //    états : pending → fulfilled (resolve) ou rejected (reject)
  // -------------------------------------------------------------------
  function chargerUser(id) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (id <= 0) reject(new Error("id invalide"));
        else resolve({ id, nom: `User${id}` });
      }, 100);
    });
  }

  await chargerUser(2)
    .then((user) => console.log("3. then :", user.nom))
    .catch((err) => console.log("3. catch :", err.message))
    .finally(() => console.log("3. finally : toujours exécuté"));

  await chargerUser(-1)
    .then((user) => console.log("3. jamais affiché", user))
    .catch((err) => console.log("3. catch :", err.message));

  // -------------------------------------------------------------------
  // 4. async / await : la méthode MODERNE (se lit comme du code normal)
  // -------------------------------------------------------------------
  try {
    const user = await chargerUser(3); // attend sans bloquer le programme
    console.log("4. await :", user.nom);
    await chargerUser(0);              // va lancer une erreur
  } catch (err) {
    console.log("4. erreur attrapée avec try/catch :", err.message);
  }

  // -------------------------------------------------------------------
  // 5. Plusieurs promesses en PARALLÈLE
  // -------------------------------------------------------------------
  console.time("5. durée Promise.all");
  const users = await Promise.all([chargerUser(1), chargerUser(2), chargerUser(3)]);
  console.timeEnd("5. durée Promise.all"); // ~100 ms et non 300 ms !
  console.log("5.", users.map((u) => u.nom));

  const bilans = await Promise.allSettled([chargerUser(1), chargerUser(-1)]);
  console.log("5. allSettled :", bilans.map((b) => b.status)); // fulfilled, rejected
  // Promise.race : la 1re terminée | Promise.any : la 1re réussie

  // -------------------------------------------------------------------
  // 6. fetch : appeler une API web (dispo dans le navigateur et Node 18+)
  // -------------------------------------------------------------------
  try {
    const reponse = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const todo = await reponse.json();
    console.log("6. fetch :", todo.title);
  } catch (err) {
    console.log("6. fetch impossible (pas d'internet ?) :", err.message);
  }
}

main();

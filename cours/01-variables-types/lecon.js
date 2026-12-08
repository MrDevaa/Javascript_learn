// =====================================================================
// LEÇON 01 — Variables, types et opérateurs
// Lancer : node cours/01-variables-types/lecon.js
// =====================================================================

// ---------------------------------------------------------------------
// 1. DÉCLARER UNE VARIABLE : une "boîte" avec un nom
// ---------------------------------------------------------------------
let age = 25;          // let   : la valeur peut changer
const prenom = "Ana";  // const : ne peut pas être réassignée → À UTILISER PAR DÉFAUT
// var ancien = "x";   // var   : ancienne syntaxe (ton projet l'utilise), à éviter

age = 26;              // ✅ OK
// prenom = "Léo";     // ❌ TypeError: Assignment to constant variable.
console.log("1.", prenom, age);

// const empêche la RÉASSIGNATION, pas la modification du contenu d'un objet
const user = { nom: "Ana" };
user.nom = "Léo";      // ✅ on modifie l'objet
// user = {};          // ❌ interdit
console.log("1.", user);

// Nommage : camelCase pour variables/fonctions (prixTotal),
//           PascalCase pour les classes (CompteBancaire),
//           MAJUSCULES pour les constantes fixes (TAUX_TVA)

// ---------------------------------------------------------------------
// 2. LES TYPES : 7 primitifs + les objets
// ---------------------------------------------------------------------
const texte = "Bonjour";       // string
const nombre = 42;             // number (entiers ET décimaux)
const decimal = 3.14;          // number
const grand = 9007199254740993n; // bigint
const vrai = true;             // boolean
const rien = null;             // null : vide volontairement
let inconnu;                   // undefined : pas encore de valeur
const id = Symbol("id");       // symbol : identifiant unique

console.log("2.", typeof texte, typeof nombre, typeof decimal, typeof grand);
console.log("2.", typeof vrai, typeof inconnu, typeof id);
console.log("2. typeof null =", typeof rien, "← bug historique de JS");
console.log("2. typeof [] =", typeof [], "→ utilise Array.isArray :", Array.isArray([]));
console.log("2. typeof function =", typeof function () {});

// ---------------------------------------------------------------------
// 3. VALEUR vs RÉFÉRENCE  (fondamental pour la POO !)
// ---------------------------------------------------------------------
let a = 10;
let b = a;   // copie de la VALEUR
b = 20;
console.log("3. primitif → a =", a); // 10, a n'a pas bougé

const obj1 = { valeur: 10 };
const obj2 = obj1; // copie de la RÉFÉRENCE (l'adresse) : même objet !
obj2.valeur = 20;
console.log("3. objet → obj1.valeur =", obj1.valeur); // 20 !
// → C'est ce qui arrive à "fourure" dans ton index.html (voir leçon 09)

// ---------------------------------------------------------------------
// 4. LES CHAÎNES (string)
// ---------------------------------------------------------------------
const nom = "Durand";
console.log("4.", prenom + " " + nom);                   // concaténation
console.log("4.", `Bonjour ${prenom}, ${20 + 5} ans`);  // template literal (backticks)
console.log("4.", "Bonjour".length);                      // 7
console.log("4.", "Bonjour".toUpperCase());               // BONJOUR
console.log("4.", "Bonjour".includes("jour"));            // true
console.log("4.", "  espaces  ".trim());                  // "espaces"
console.log("4.", "a,b,c".split(","));                    // ["a","b","c"]
console.log("4.", "Bonjour".slice(0, 3));                 // "Bon"

// ---------------------------------------------------------------------
// 5. LES NOMBRES
// ---------------------------------------------------------------------
console.log("5.", 10 + 3, 10 - 3, 10 * 3, 10 / 3);
console.log("5. modulo (reste) 10 % 3 =", 10 % 3);
console.log("5. puissance 2 ** 3 =", 2 ** 3);
console.log("5. 0.1 + 0.2 =", 0.1 + 0.2, "→ arrondi :", (0.1 + 0.2).toFixed(2));
console.log("5.", Math.round(4.6), Math.floor(4.6), Math.ceil(4.1), Math.max(1, 5, 3));
console.log("5.", Number("42"), parseInt("42px"), Number("abc")); // 42 42 NaN

// ---------------------------------------------------------------------
// 6. LES OPÉRATEURS
// ---------------------------------------------------------------------
let x = 10;
x += 5;  // x = x + 5
x++;     // x = x + 1
console.log("6. x =", x); // 16

// Comparaison : TOUJOURS === (compare valeur ET type)
console.log("6.", 5 == "5", "← == convertit (à éviter)");
console.log("6.", 5 === "5", "← === strict (à utiliser)");

// Logiques
console.log("6.", true && false, true || false, !true);

// Falsy : false, 0, "", null, undefined, NaN → tout le reste est truthy
console.log("6. Boolean('') =", Boolean(""), "| Boolean([]) =", Boolean([]));

// Opérateurs modernes
console.log("6. ?? :", null ?? "Anonyme", "|", 0 ?? 10);   // "Anonyme" | 0
const profil = { adresse: null };
console.log("6. ?. :", profil.adresse?.ville);              // undefined, pas d'erreur
console.log("6. ternaire :", age >= 18 ? "majeur" : "mineur");

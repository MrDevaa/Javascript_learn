// =====================================================================
// EXERCICE 07 — Partie module : à compléter
// Ce fichier est importé par exercice.mjs
// =====================================================================

// 1) Crée et EXPORTE une classe ValidationError qui hérite de Error.
//    - son constructeur reçoit (champ, message)
//    - appelle super(message)
//    - définit this.name = "ValidationError" et this.champ = champ
// TODO


// 2) EXPORTE une fonction validerAge(age) qui :
//    - lance une ValidationError("age", "L'âge doit être un nombre") si typeof age !== "number"
//    - lance une ValidationError("age", "L'âge doit être entre 0 et 120") si age < 0 ou age > 120
//    - renvoie true sinon
// TODO

// SOLUTION 08 — node cours/08-poo-objets-this/solution.js

const voiture = {
  marque: "Renault",
  vitesse: 0,
  accelerer(n) {
    this.vitesse += n;
    return this;
  },
  freiner(n) {
    this.vitesse = Math.max(0, this.vitesse - n);
    return this;
  },
  description() {
    return `${this.marque} roule à ${this.vitesse} km/h`;
  },
  get enMouvement() {
    return this.vitesse > 0;
  },
};

const chien = {
  nom: "Rex",
  aboyer() {
    return `${this?.nom} aboie`;
  },
};
const aboyer = chien.aboyer.bind(chien);

function sePresenter(ville) {
  return `${this.prenom} habite à ${ville}`;
}
const eleve = { prenom: "Inès" };
const phrase = sePresenter.call(eleve, "Lyon");

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
verifier("enMouvement à l'arrêt", voiture.enMouvement, false);
voiture.accelerer(50).accelerer(30).freiner(20);
verifier("vitesse après chaîne", voiture.vitesse, 60);
verifier("description", voiture.description(), "Renault roule à 60 km/h");
verifier("enMouvement", voiture.enMouvement, true);
voiture.freiner(500);
verifier("pas sous 0", voiture.vitesse, 0);
verifier("bind", aboyer(), "Rex aboie");
verifier("call", phrase, "Inès habite à Lyon");

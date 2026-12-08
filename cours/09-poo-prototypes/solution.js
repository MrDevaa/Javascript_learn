// SOLUTION 09 — node cours/09-poo-prototypes/solution.js

const vehicule = {
  roues: 4,
  decrire() {
    return `J'ai ${this.roues} roues`;
  },
};

const moto = Object.create(vehicule);
moto.roues = 2;

const motoCross = Object.create(moto);
motoCross.sauter = function () {
  return `Je saute avec mes ${this.roues} roues`;
};

const clesPropres = Object.keys(motoCross);

const navette = {
  passagers: [],
  monter(nom) { this.passagers.push(nom); },
};
const a = Object.create(navette);
a.passagers = [];          // tableau PROPRE à a
const b = Object.create(navette);
b.passagers = [];          // tableau PROPRE à b
// (variante en une ligne : Object.assign(Object.create(navette), { passagers: [] }))
a.monter("Ana");

// ----------------------------- TESTS -----------------------------------
function verifier(nom, obtenu, attendu) {
  const ok = JSON.stringify(obtenu) === JSON.stringify(attendu);
  console.log(ok ? "✅" : "❌", nom, ok ? "" : `→ obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
}
verifier("vehicule.decrire()", vehicule.decrire(), "J'ai 4 roues");
verifier("moto hérite de vehicule", Object.getPrototypeOf(moto) === vehicule, true);
verifier("moto.decrire()", moto.decrire(), "J'ai 2 roues");
verifier("motoCross hérite de moto", Object.getPrototypeOf(motoCross) === moto, true);
verifier("motoCross.sauter()", motoCross.sauter(), "Je saute avec mes 2 roues");
verifier("motoCross.decrire() (grand-parent)", motoCross.decrire(), "J'ai 2 roues");
verifier("clés propres", clesPropres, ["sauter"]);
verifier("a.passagers", a.passagers, ["Ana"]);
verifier("b.passagers", b.passagers, []);

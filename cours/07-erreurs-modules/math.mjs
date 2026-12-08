// =====================================================================
// Module utilisé par lecon.mjs
// Un MODULE = un fichier avec sa propre portée. On choisit ce qu'on EXPORTE.
// .mjs = extension qui dit à Node "ceci est un module ES"
// =====================================================================

// Exports NOMMÉS (autant qu'on veut)
export const PI = 3.14159;

export function aireCercle(rayon) {
  if (rayon < 0) {
    throw new RangeError("Le rayon ne peut pas être négatif");
  }
  return PI * rayon * rayon;
}

// Non exporté → privé au module, invisible depuis les autres fichiers
function arrondir(n) {
  return Math.round(n * 100) / 100;
}

// Export PAR DÉFAUT (un seul par fichier)
export default class Calculatrice {
  additionner(a, b) {
    return arrondir(a + b);
  }
  diviser(a, b) {
    if (b === 0) throw new Error("Division par zéro impossible");
    return arrondir(a / b);
  }
}

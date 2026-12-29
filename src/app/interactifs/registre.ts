import { Type } from '@angular/core';

/**
 * Composants interactifs insérables dans une leçon avec
 *   ::composant{nom=<nom>}
 * Les noms doivent aussi figurer dans interactifs.json, lu par scripts/contenu.mjs
 * pour valider le contenu (un test vérifie que les deux listes concordent).
 */
export const registreInteractifs: Readonly<Record<string, () => Promise<Type<unknown>>>> = {
  diviseur: () => import('./diviseur/diviseur').then((m) => m.Diviseur),
  'loi-ohm': () => import('./loi-ohm/loi-ohm').then((m) => m.LoiOhm),
};

import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';
import { ContenuService, cleLecon } from '../contenu/contenu.service';
import { LeconResume } from '../contenu/modeles';

const CLE_STOCKAGE = 'electronique.progression';
/** Part de bonnes réponses au quiz à partir de laquelle une leçon est maîtrisée. */
export const SEUIL_MAITRISE = 0.8;

export interface Resultat {
  readonly bonnes: number;
  readonly total: number;
}

type Resultats = Readonly<Record<string, Resultat>>;

function estResultat(valeur: unknown): valeur is Resultat {
  const r = valeur as Partial<Resultat> | null;
  return typeof r?.bonnes === 'number' && typeof r.total === 'number' && r.total > 0;
}

function lire(): Resultats {
  try {
    const brut: unknown = JSON.parse(localStorage.getItem(CLE_STOCKAGE) ?? '{}');
    if (typeof brut !== 'object' || brut === null) return {};
    return Object.fromEntries(Object.entries(brut).filter(([, r]) => estResultat(r)));
  } catch {
    return {}; // stockage indisponible ou illisible : on repart de zéro
  }
}

export function reussi(r: Resultat | undefined): boolean {
  return !!r && r.bonnes / r.total >= SEUIL_MAITRISE;
}

/** Meilleur résultat de chaque quiz, conservé dans le navigateur (localStorage). */
@Injectable({ providedIn: 'root' })
export class ProgressionService {
  private readonly contenu = inject(ContenuService);
  private readonly resultats = signal<Resultats>({});
  /** Faux au prérendu et jusqu'au premier rendu : la progression n'est pas encore connue. */
  readonly chargee = signal(false);

  /** Première leçon non maîtrisée, dans l'ordre du cours. */
  readonly prochaine = computed(() => this.contenu.lecons.find((l) => !this.maitrisee(l)));
  readonly commencee = computed(() => Object.keys(this.resultats()).length > 0);

  constructor() {
    // Après l'hydratation, pour que la page corresponde d'abord au HTML prérendu.
    afterNextRender(() => {
      this.resultats.set(lire());
      this.chargee.set(true);
    });
  }

  resultat(lecon: LeconResume): Resultat | undefined {
    return this.resultats()[cleLecon(lecon)];
  }

  maitrisee(lecon: LeconResume): boolean {
    return reussi(this.resultat(lecon));
  }

  enregistrer(lecon: LeconResume, resultat: Resultat): void {
    const ancien = this.resultat(lecon);
    if (ancien && ancien.bonnes / ancien.total >= resultat.bonnes / resultat.total) return;
    this.resultats.update((r) => ({ ...r, [cleLecon(lecon)]: resultat }));
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(this.resultats()));
    } catch {
      // Stockage plein ou interdit : la progression vaut pour cette visite seulement.
    }
  }
}

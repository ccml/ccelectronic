// Forme des données produites par scripts/contenu.mjs (src/generated/).

export type Niveau = 'decouverte' | 'intermediaire';

export interface Module {
  readonly slug: string;
  readonly titre: string;
  readonly description: string;
  /** Numéro du module, de 1 à 9 : il donne aussi sa couleur (code des résistances). */
  readonly ordre: number;
  /** Titres des leçons prévues, pas encore écrites. */
  readonly aVenir: readonly string[];
  readonly introHtml: string;
}

export interface LeconResume {
  readonly module: string;
  readonly slug: string;
  /** Position dans le module, à partir de 1. */
  readonly numero: number;
  readonly titre: string;
  readonly description: string;
  readonly niveau: Niveau;
  /** Date ISO AAAA-MM-JJ. */
  readonly miseAJour: string;
  readonly motsCles: readonly string[];
  readonly minutesLecture: number;
}

export interface Section {
  readonly id: string;
  readonly titre: string;
}

export interface Choix {
  readonly texte: string;
  readonly explication: string;
  readonly juste: boolean;
}

export interface Question {
  readonly question: string;
  readonly choix: readonly Choix[];
}

export interface LeconCorps {
  readonly html: string;
  readonly sections: readonly Section[];
  readonly objectifs: readonly string[];
  readonly quiz: readonly Question[];
}

export interface Terme {
  readonly id: string;
  readonly terme: string;
  readonly definitionHtml: string;
}

export interface Glossaire {
  readonly titre: string;
  readonly description: string;
  readonly introHtml: string;
  readonly termes: readonly Terme[];
}

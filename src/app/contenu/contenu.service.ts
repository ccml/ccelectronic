import { Injectable } from '@angular/core';
import { chargeurs, glossaire, lecons, modules } from '../../generated/contenu';
import { Glossaire, LeconCorps, LeconResume, Module } from './modeles';

/** Clé d'une leçon : « module/lecon », comme dans son adresse. */
export function cleLecon(lecon: Pick<LeconResume, 'module' | 'slug'>): string {
  return `${lecon.module}/${lecon.slug}`;
}

/** Accès au contenu généré à partir de contenu/ (voir scripts/contenu.mjs). */
@Injectable({ providedIn: 'root' })
export class ContenuService {
  readonly modules: readonly Module[] = modules;
  /** Toutes les leçons, dans l'ordre du cours. */
  readonly lecons: readonly LeconResume[] = lecons;
  readonly glossaire: Glossaire = glossaire;

  module(slug: string): Module | undefined {
    return modules.find((m) => m.slug === slug);
  }

  leconsDe(module: string): readonly LeconResume[] {
    return lecons.filter((l) => l.module === module);
  }

  lecon(module: string, slug: string): LeconResume | undefined {
    return lecons.find((l) => l.module === module && l.slug === slug);
  }

  /** Leçons précédente et suivante dans le cours, d'un module à l'autre. */
  voisines(module: string, slug: string): { precedente?: LeconResume; suivante?: LeconResume } {
    const i = lecons.findIndex((l) => l.module === module && l.slug === slug);
    if (i < 0) return {};
    return { precedente: lecons[i - 1], suivante: lecons[i + 1] };
  }

  /** Charge le contenu d'une leçon (un chunk JavaScript par leçon). */
  corps(module: string, slug: string): Promise<LeconCorps> {
    const chargeur = chargeurs[`${module}/${slug}`];
    return chargeur ? chargeur() : Promise.reject(new Error(`Leçon inconnue : ${module}/${slug}`));
  }
}

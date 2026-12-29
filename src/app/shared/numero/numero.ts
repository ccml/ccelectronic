import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Numéro d'un module, sur la couleur que lui donne le code des résistances. */
@Component({
  selector: 'app-numero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.background]': 'fond()', '[style.color]': 'encre()' },
  template: '{{ chiffre() }}',
  styles: `
    :host {
      display: inline-grid;
      place-items: center;
      flex: none;
      width: 1.7em;
      height: 1.7em;
      border-radius: 4px;
      font-family: var(--police-titre);
      font-weight: 700;
      line-height: 1;
    }
  `,
})
export class NumeroModule {
  readonly chiffre = input.required<number>();
  protected readonly fond = computed(() => `var(--code-${this.chiffre()})`);
  /** Encre sombre sur les couleurs claires (orange, jaune, gris, blanc). */
  protected readonly encre = computed(() =>
    [3, 4, 8, 9].includes(this.chiffre()) ? 'var(--encre)' : '#fff',
  );
}

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

/** Valeurs normalisées, en ohms. */
const RESISTANCES = [100, 220, 470, 1000, 2200, 4700, 10000] as const;
const TENSION_ENTREE = 9;
const CHARGE = 1000;

/** Tension de sortie d'un diviseur, en volts, avec une charge éventuelle en parallèle avec R2. */
export function sortieDiviseur(ue: number, r1: number, r2: number, charge?: number): number {
  const bas = charge === undefined ? r2 : (r2 * charge) / (r2 + charge);
  return (ue * bas) / (r1 + bas);
}

/** Choisis R1 et R2, puis branche une charge : la sortie s'effondre si R2 est trop grande. */
@Component({
  selector: 'app-diviseur',
  imports: [DecimalPipe, TranslatePipe],
  providers: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './diviseur.html',
  styleUrl: './diviseur.scss',
})
export class Diviseur {
  private readonly nombre = inject(DecimalPipe);

  protected readonly dernierIndice = RESISTANCES.length - 1;
  protected readonly indice1 = signal(3);
  protected readonly indice2 = signal(4);
  protected readonly avecCharge = signal(false);
  protected readonly r1 = computed(() => RESISTANCES[this.indice1()]);
  protected readonly r2 = computed(() => RESISTANCES[this.indice2()]);

  protected readonly aVide = computed(() => sortieDiviseur(TENSION_ENTREE, this.r1(), this.r2()));
  protected readonly sortie = computed(() =>
    this.avecCharge() ? sortieDiviseur(TENSION_ENTREE, this.r1(), this.r2(), CHARGE) : this.aVide(),
  );
  protected readonly graduations = [0, 3, 6, 9].map((v) => ({ v, x: this.x(v) }));

  protected valeur(evenement: Event): number {
    return (evenement.target as HTMLInputElement).valueAsNumber;
  }

  protected coche(evenement: Event): boolean {
    return (evenement.target as HTMLInputElement).checked;
  }

  /** « 470 Ω », « 2,2 kΩ ». */
  protected ohms(r: number): string {
    return r < 1000 ? `${r} Ω` : `${this.nombre.transform(r / 1000, '1.0-1')} kΩ`;
  }

  /** Position d'une tension sur la jauge. */
  protected x(volts: number): number {
    return 20 + (volts / TENSION_ENTREE) * 480;
  }
}

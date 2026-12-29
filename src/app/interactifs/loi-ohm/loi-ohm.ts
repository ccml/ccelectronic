import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

/** Valeurs normalisées ; 100 Ω sous 12 V donne 120 mA, le haut du graphique. */
export const RESISTANCES = [100, 150, 220, 330, 470, 1000] as const;
export const TENSION_MAX = 12;
const INTENSITE_MAX = 120;

/** Loi d'Ohm : intensité en milliampères, pour une tension en volts et une résistance en ohms. */
export function intensiteMa(tension: number, resistance: number): number {
  return (tension / resistance) * 1000;
}

// Cadre du graphique, en unités du dessin.
const X0 = 62;
const X1 = 500;
const Y0 = 262;
const Y1 = 22;

/** Règle U et R, et lis I : la pente de la droite, c'est la loi d'Ohm. */
@Component({
  selector: 'app-loi-ohm',
  imports: [DecimalPipe, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loi-ohm.html',
  styleUrl: './loi-ohm.scss',
})
export class LoiOhm {
  protected readonly cadre = { x0: X0, x1: X1, y0: Y0, y1: Y1 };
  protected readonly tensionMax = TENSION_MAX;
  protected readonly dernierIndice = RESISTANCES.length - 1;
  protected readonly graduationsU = [0, 3, 6, 9, 12].map((v) => ({ v, x: this.x(v) }));
  protected readonly graduationsI = [0, 30, 60, 90, 120].map((v) => ({ v, y: this.y(v) }));

  protected readonly tension = signal(6);
  protected readonly indice = signal(2);
  protected readonly resistance = computed(() => RESISTANCES[this.indice()]);
  protected readonly intensite = computed(() => intensiteMa(this.tension(), this.resistance()));

  protected readonly point = computed(() => ({
    x: this.x(this.tension()),
    y: this.y(this.intensite()),
  }));
  protected readonly bout = computed(() => this.y(intensiteMa(TENSION_MAX, this.resistance())));

  protected valeur(evenement: Event): number {
    return (evenement.target as HTMLInputElement).valueAsNumber;
  }

  private x(u: number): number {
    return X0 + (u / TENSION_MAX) * (X1 - X0);
  }

  private y(ma: number): number {
    return Y0 - (ma / INTENSITE_MAX) * (Y0 - Y1);
  }
}

import { RESISTANCES, TENSION_MAX, intensiteMa } from './loi-ohm';

describe('loi d’Ohm', () => {
  it('calcule l’intensité en milliampères', () => {
    expect(intensiteMa(9, 1000)).toBeCloseTo(9);
    expect(intensiteMa(0, 220)).toBe(0);
  });

  it('reste dans le graphique (120 mA) pour tous les réglages', () => {
    for (const r of RESISTANCES) expect(intensiteMa(TENSION_MAX, r)).toBeLessThanOrEqual(120);
  });
});

import { sortieDiviseur } from './diviseur';

describe('diviseur de tension', () => {
  it('donne la part de R2 dans le total', () => {
    expect(sortieDiviseur(9, 1000, 2000)).toBeCloseTo(6);
    expect(sortieDiviseur(10, 4000, 1000)).toBeCloseTo(2);
  });

  it('baisse quand on branche une charge, peu si elle est grande', () => {
    expect(sortieDiviseur(9, 1000, 2000, 2000)).toBeCloseTo(4.5);
    expect(sortieDiviseur(9, 1000, 2000, 20000)).toBeCloseTo(5.8, 1);
  });
});

import { TestBed } from '@angular/core/testing';
import { ContenuService } from './contenu.service';

describe('ContenuService', () => {
  let service: ContenuService;

  beforeEach(() => {
    service = TestBed.inject(ContenuService);
  });

  it('expose les modules dans leur ordre', () => {
    const ordres = service.modules.map((m) => m.ordre);
    expect(ordres).toEqual([...ordres].sort((a, b) => a - b));
  });

  it('charge chaque leçon, avec ses objectifs et son quiz', async () => {
    for (const l of service.lecons) {
      const corps = await service.corps(l.module, l.slug);
      expect(corps.html.length).toBeGreaterThan(0);
      expect(corps.objectifs.length).toBeGreaterThan(0);
      for (const q of corps.quiz) expect(q.choix.filter((c) => c.juste)).toHaveLength(1);
    }
  });

  it('refuse une leçon inconnue', async () => {
    expect(service.module('alchimie')).toBeUndefined();
    await expect(service.corps('fondations', 'inconnue')).rejects.toThrow();
  });

  it('enchaîne les leçons dans l’ordre du cours', () => {
    const [premiere, deuxieme] = service.lecons;
    const voisines = service.voisines(premiere.module, premiere.slug);
    expect(voisines.precedente).toBeUndefined();
    expect(voisines.suivante).toBe(deuxieme);
  });
});

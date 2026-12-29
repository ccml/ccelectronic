import { TestBed } from '@angular/core/testing';
import { ContenuService } from '../contenu/contenu.service';
import { ProgressionService } from './progression.service';

describe('ProgressionService', () => {
  beforeEach(() => localStorage.clear());

  function creer() {
    const service = TestBed.inject(ProgressionService);
    return { service, lecons: TestBed.inject(ContenuService).lecons };
  }

  it('valide une leçon à partir de 80 % et passe à la suivante', () => {
    const { service, lecons } = creer();
    expect(service.prochaine()).toBe(lecons[0]);
    service.enregistrer(lecons[0], { bonnes: 3, total: 5 });
    expect(service.maitrisee(lecons[0])).toBe(false);
    service.enregistrer(lecons[0], { bonnes: 4, total: 5 });
    expect(service.maitrisee(lecons[0])).toBe(true);
    expect(service.prochaine()).toBe(lecons[1]);
  });

  it('garde le meilleur résultat et l’écrit dans le navigateur', () => {
    const { service, lecons } = creer();
    service.enregistrer(lecons[0], { bonnes: 5, total: 5 });
    service.enregistrer(lecons[0], { bonnes: 1, total: 5 });
    expect(service.resultat(lecons[0])).toEqual({ bonnes: 5, total: 5 });
    expect(localStorage.getItem('electronique.progression')).toContain('"bonnes":5');
  });
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { ContenuService } from '../../contenu/contenu.service';
import { ProgressionService } from '../../progression/progression.service';
import { Quiz } from './quiz';

const question = {
  question: 'Q',
  choix: [
    { texte: 'non', explication: 'raté', juste: false },
    { texte: 'oui', explication: 'bravo', juste: true },
  ],
};

describe('Quiz', () => {
  beforeEach(() => localStorage.clear());

  async function creer() {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideTranslateService()] });
    const lecon = TestBed.inject(ContenuService).lecons[0];
    const fixture = TestBed.createComponent(Quiz);
    fixture.componentRef.setInput('lecon', lecon);
    fixture.componentRef.setInput('questions', [question, question]);
    await fixture.whenStable();
    const hote: HTMLElement = fixture.nativeElement;
    const cliquer = async (i: number) => {
      hote.querySelectorAll<HTMLButtonElement>('.choix button')[i].click();
      await fixture.whenStable();
    };
    return { lecon, hote, cliquer, progression: TestBed.inject(ProgressionService) };
  }

  it('corrige aussitôt et n’accepte qu’une réponse par question', async () => {
    const { hote, cliquer } = await creer();
    await cliquer(0);
    await cliquer(1);
    expect(hote.querySelector('.correction')?.textContent).toContain('raté');
    expect(hote.querySelectorAll('button.faux')).toHaveLength(1);
    expect(hote.querySelector('.bilan')).toBeNull();
  });

  it('enregistre la maîtrise quand tout est juste', async () => {
    const { lecon, hote, cliquer, progression } = await creer();
    await cliquer(1);
    await cliquer(3);
    expect(hote.querySelector('.bilan')).not.toBeNull();
    expect(progression.maitrisee(lecon)).toBe(true);
  });
});

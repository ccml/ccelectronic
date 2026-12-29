import { TestBed } from '@angular/core/testing';
import { SwUpdate } from '@angular/service-worker';
import { provideTranslateService } from '@ngx-translate/core';
import { Subject } from 'rxjs';
import { MiseAJour } from './mise-a-jour';

describe('MiseAJour', () => {
  function creer(isEnabled = true) {
    const versionUpdates = new Subject<{ type: string }>();
    const checkForUpdate = vi.fn().mockRejectedValue(new Error('hors ligne'));
    TestBed.configureTestingModule({
      imports: [MiseAJour],
      providers: [
        provideTranslateService(),
        { provide: SwUpdate, useValue: { isEnabled, versionUpdates, checkForUpdate } },
      ],
    });
    const fixture = TestBed.createComponent(MiseAJour);
    fixture.detectChanges();
    return { fixture, versionUpdates, checkForUpdate };
  }

  it('vérifie au démarrage, puis à chaque retour dans l’application', () => {
    const { checkForUpdate } = creer();
    expect(checkForUpdate).toHaveBeenCalledTimes(1);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(checkForUpdate).toHaveBeenCalledTimes(2);
  });

  it('n’annonce la nouvelle version qu’une fois téléchargée', () => {
    const { fixture, versionUpdates } = creer();
    const annonce = () => fixture.nativeElement.querySelector('.annonce');
    versionUpdates.next({ type: 'VERSION_DETECTED' });
    fixture.detectChanges();
    expect(annonce()).toBeNull();
    versionUpdates.next({ type: 'VERSION_READY' });
    fixture.detectChanges();
    expect(annonce()).not.toBeNull();
  });

  it('ne fait rien sans service worker', () => {
    expect(creer(false).checkForUpdate).not.toHaveBeenCalled();
  });
});

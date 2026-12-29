import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, fromEvent } from 'rxjs';

/**
 * Cherche une nouvelle version au démarrage et à chaque retour dans l'application,
 * puis propose de recharger. Jamais de rechargement d'office : un quiz peut être en cours.
 */
@Component({
  selector: 'app-mise-a-jour',
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mise-a-jour.html',
  styleUrl: './mise-a-jour.scss',
})
export class MiseAJour {
  private readonly sw = inject(SwUpdate);
  private readonly document = inject(DOCUMENT);

  protected readonly disponible = signal(false);

  constructor() {
    // Désactivé au prérendu, en développement et dans les navigateurs sans service worker.
    if (!this.sw.isEnabled) return;

    this.sw.versionUpdates
      .pipe(
        filter((e) => e.type === 'VERSION_READY'),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.disponible.set(true));

    fromEvent(this.document, 'visibilitychange')
      .pipe(
        filter(() => this.document.visibilityState === 'visible'),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.verifier());

    this.verifier();
  }

  protected recharger(): void {
    this.document.location.reload();
  }

  /** Hors ligne, la vérification échoue : on garde simplement la version en cache. */
  private verifier(): void {
    this.sw.checkForUpdate().catch(() => undefined);
  }
}

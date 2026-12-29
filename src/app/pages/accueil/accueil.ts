import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ContenuService } from '../../contenu/contenu.service';
import { ProgressionService } from '../../progression/progression.service';
import { SeoService } from '../../seo/seo.service';
import { NumeroModule } from '../../shared/numero/numero';

/** Le programme : tous les modules, les leçons disponibles et celles à venir. */
@Component({
  selector: 'app-accueil',
  imports: [RouterLink, TranslatePipe, NumeroModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accueil.html',
  styleUrl: './accueil.scss',
})
export class Accueil {
  protected readonly contenu = inject(ContenuService);
  protected readonly progression = inject(ProgressionService);
  protected readonly seo = inject(SeoService);

  /** Un anneau par module sur la résistance du bandeau. */
  protected readonly anneaux = this.contenu.modules.map((m, i, tous) => ({
    x: 190 + i * 70,
    /** Les extrémités de la résistance sont renflées : l'anneau y est plus haut. */
    bout: i === 0 || i === tous.length - 1,
    couleur: `var(--code-${m.ordre})`,
  }));

  protected readonly appel = computed(() => {
    const prochaine = this.progression.prochaine();
    if (!prochaine) return null;
    return {
      cle: this.progression.commencee() ? 'accueil.reprendre' : 'accueil.commencer',
      lecon: prochaine,
    };
  });

  constructor() {
    this.seo.definir({
      description: inject(TranslateService).instant('site.accroche'),
      chemin: '/',
      donneesStructurees: {
        '@type': 'Course',
        name: this.seo.nomSite,
        url: this.seo.url('/'),
        inLanguage: 'fr',
      },
    });
  }
}

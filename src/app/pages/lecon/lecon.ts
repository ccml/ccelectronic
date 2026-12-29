import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  resource,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ContenuService } from '../../contenu/contenu.service';
import { ProgressionService } from '../../progression/progression.service';
import { SeoService } from '../../seo/seo.service';
import { ConfiancePipe } from '../../shared/confiance.pipe';
import { ContenuHtml } from '../../shared/contenu-html/contenu-html';
import { NumeroModule } from '../../shared/numero/numero';
import { Quiz } from '../../shared/quiz/quiz';

@Component({
  selector: 'app-lecon',
  imports: [DatePipe, RouterLink, TranslatePipe, ConfiancePipe, ContenuHtml, NumeroModule, Quiz],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lecon.html',
  styleUrl: './lecon.scss',
})
export class LeconPage {
  /** Paramètres de route (leur existence est vérifiée par la route). */
  readonly module = input.required<string>();
  readonly lecon = input.required<string>();

  private readonly contenu = inject(ContenuService);
  private readonly progression = inject(ProgressionService);
  private readonly seo = inject(SeoService);

  protected readonly fiche = computed(() => this.contenu.lecon(this.module(), this.lecon())!);
  protected readonly moduleFiche = computed(() => this.contenu.module(this.module())!);
  protected readonly voisines = computed(() => this.contenu.voisines(this.module(), this.lecon()));

  /** Première leçon antérieure non maîtrisée : on conseille d'y revenir, sans bloquer. */
  protected readonly prerequis = computed(() => {
    const prochaine = this.progression.prochaine();
    if (!this.progression.chargee() || !prochaine) return undefined;
    const rang = this.contenu.lecons.indexOf(this.fiche());
    return this.contenu.lecons.indexOf(prochaine) < rang ? prochaine : undefined;
  });

  protected readonly corps = resource({
    params: () => ({ module: this.module(), lecon: this.lecon() }),
    loader: ({ params }) => this.contenu.corps(params.module, params.lecon),
  });

  constructor() {
    effect(() => {
      const l = this.fiche();
      const chemin = `/${l.module}/${l.slug}`;
      this.seo.definir({
        titre: l.titre,
        description: l.description,
        chemin,
        type: 'article',
        donneesStructurees: {
          '@type': 'LearningResource',
          name: l.titre,
          description: l.description,
          dateModified: l.miseAJour,
          inLanguage: 'fr',
          keywords: l.motsCles.join(', '),
          isPartOf: { '@type': 'Course', name: this.seo.nomSite },
          url: this.seo.url(chemin),
        },
      });
    });
  }
}

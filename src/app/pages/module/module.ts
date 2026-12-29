import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ContenuService } from '../../contenu/contenu.service';
import { ProgressionService } from '../../progression/progression.service';
import { SeoService } from '../../seo/seo.service';
import { ContenuHtml } from '../../shared/contenu-html/contenu-html';
import { NumeroModule } from '../../shared/numero/numero';

@Component({
  selector: 'app-module',
  imports: [RouterLink, TranslatePipe, ContenuHtml, NumeroModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './module.html',
  styleUrl: './module.scss',
})
export class ModulePage {
  /** Paramètre de route :module (son existence est vérifiée par la route). */
  readonly module = input.required<string>();

  private readonly contenu = inject(ContenuService);
  private readonly seo = inject(SeoService);
  protected readonly progression = inject(ProgressionService);

  protected readonly fiche = computed(() => this.contenu.module(this.module())!);
  protected readonly lecons = computed(() => this.contenu.leconsDe(this.module()));

  constructor() {
    effect(() => {
      const m = this.fiche();
      this.seo.definir({ titre: m.titre, description: m.description, chemin: `/${m.slug}` });
    });
  }
}

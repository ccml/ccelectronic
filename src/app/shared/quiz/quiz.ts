import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ContenuService } from '../../contenu/contenu.service';
import { LeconResume, Question } from '../../contenu/modeles';
import { ProgressionService, reussi } from '../../progression/progression.service';
import { ConfiancePipe } from '../confiance.pipe';

/** Quiz de fin de leçon : une réponse par question, corrigée aussitôt, puis un bilan. */
@Component({
  selector: 'app-quiz',
  imports: [RouterLink, TranslatePipe, ConfiancePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class Quiz {
  readonly lecon = input.required<LeconResume>();
  readonly questions = input.required<readonly Question[]>();

  private readonly progression = inject(ProgressionService);
  private readonly contenu = inject(ContenuService);

  /** Indice du choix retenu pour chaque question ; remis à zéro si la leçon change. */
  protected readonly reponses = linkedSignal<readonly (number | null)[]>(() =>
    this.questions().map(() => null),
  );
  protected readonly bonnes = computed(
    () => this.reponses().filter((r, i) => r !== null && this.questions()[i].choix[r].juste).length,
  );
  protected readonly termine = computed(() => this.reponses().every((r) => r !== null));
  protected readonly reussi = computed(() =>
    reussi({ bonnes: this.bonnes(), total: this.questions().length }),
  );
  protected readonly dejaMaitrisee = computed(() => this.progression.maitrisee(this.lecon()));
  protected readonly suivante = computed(
    () => this.contenu.voisines(this.lecon().module, this.lecon().slug).suivante,
  );

  protected repondre(question: number, choix: number): void {
    if (this.reponses()[question] !== null) return;
    this.reponses.update((r) => r.map((v, i) => (i === question ? choix : v)));
    if (this.termine()) {
      this.progression.enregistrer(this.lecon(), {
        bonnes: this.bonnes(),
        total: this.questions().length,
      });
    }
  }

  protected recommencer(): void {
    this.reponses.set(this.questions().map(() => null));
  }
}

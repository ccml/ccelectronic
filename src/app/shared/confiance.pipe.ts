import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * HTML produit par scripts/contenu.mjs à partir du dépôt, donc de confiance.
 * L'assainissement d'Angular retirerait les formules (MathML).
 */
@Pipe({ name: 'confiance' })
export class ConfiancePipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  slugifier,
  typographie,
  validerLecon,
  validerModule,
  validerQuiz,
  convertirMarkdown,
  collecterContenu,
  construireSitemap,
} from './lib.mjs';

const leconValide = {
  titre: 'La tension',
  description: 'Une énergie par charge.',
  niveau: 'decouverte',
  mise_a_jour: '2026-12-28',
  ordre: 1,
  objectifs: ['définir la tension'],
};

const quizValide = () => ({
  questions: [
    {
      question: 'Q ?',
      choix: [
        { texte: 'a', explication: 'non' },
        { texte: 'b', explication: 'oui', juste: true },
      ],
    },
  ],
});

describe('textes', () => {
  it('fabrique des adresses sans accents', () => {
    expect(slugifier("La loi d'Ohm")).toBe('la-loi-d-ohm');
  });

  it('garde les nombres et leurs unités ensemble', () => {
    expect(typographie("L'intensité : 20 mA")).toBe('L’intensité\u00A0: 20\u00A0mA');
    expect(typographie('1 000 Ω et 9 V')).toBe('1\u202F000\u00A0Ω et 9\u00A0V');
    expect(typographie('3 Volts')).toBe('3 Volts');
  });
});

describe('validation', () => {
  it('accepte une leçon complète et signale les champs manquants', () => {
    expect(validerLecon(leconValide)).toEqual([]);
    const erreurs = validerLecon({}).join('\n');
    for (const champ of ['titre', 'description', 'niveau', 'mise_a_jour', 'ordre', 'objectifs']) {
      expect(erreurs).toContain(champ);
    }
  });

  it('exige un chiffre de 1 à 9 pour un module', () => {
    expect(validerModule({ titre: 'A', description: 'B', ordre: 1 })).toEqual([]);
    expect(validerModule({ titre: 'A', description: 'B', ordre: 12 })).toHaveLength(1);
  });

  it('exige une seule bonne réponse et une explication par choix', () => {
    expect(validerQuiz(quizValide())).toEqual([]);
    const deuxJustes = quizValide();
    deuxJustes.questions[0].choix[0].juste = true;
    expect(validerQuiz(deuxJustes)[0]).toMatch(/exactement un choix/);
    const sansExplication = quizValide();
    delete sansExplication.questions[0].choix[0].explication;
    expect(validerQuiz(sansExplication)[0]).toMatch(/explication/);
    expect(validerQuiz({})).toHaveLength(1);
  });
});

describe('convertirMarkdown', () => {
  const options = {
    termes: new Map([['volt', { texte: 'Unité de tension.' }]]),
    routes: new Set(['/', '/glossaire', '/fondations/la-tension']),
    interactifs: new Set(['loi-ohm']),
  };

  it('convertit les formules en MathML', () => {
    const r = convertirMarkdown('On a $U = R \\times I$.', options);
    expect(r.erreurs).toEqual([]);
    expect(r.html).toContain('<math');
  });

  it('signale une formule invalide', () => {
    expect(convertirMarkdown('$\\frac{1$', options).erreurs[0]).toMatch(/formule/);
  });

  it('transforme les blocs du cours, solution repliée', () => {
    const r = convertirMarkdown(
      ':::definition[Volt]\nTexte.\n:::\n\n:::solution\n42\n:::',
      options,
    );
    expect(r.erreurs).toEqual([]);
    expect(r.html).toContain('<aside class="definition"><p class="bloc-titre">Volt</p>');
    expect(r.html).toContain(
      '<details class="solution"><summary class="bloc-titre">Voir la solution</summary>',
    );
  });

  it('relie :terme au glossaire et refuse un terme inconnu', () => {
    expect(convertirMarkdown(':terme[volts]{#volt}', options).html).toContain('/glossaire#volt');
    expect(convertirMarkdown(':terme[farad]', options).erreurs[0]).toMatch(/farad/);
  });

  it('refuse blocs, composants et liens inconnus', () => {
    expect(convertirMarkdown(':::constructor\nx\n:::', options).erreurs[0]).toMatch(/inconnu/);
    expect(convertirMarkdown('::composant{nom=x}', options).erreurs[0]).toMatch(/inconnu/);
    expect(convertirMarkdown('[x](/ailleurs)', options).erreurs[0]).toMatch(/n'existe pas/);
  });
});

describe('collecterContenu', () => {
  let racine;
  const ecrire = (chemin, texte) => {
    const complet = join(racine, chemin);
    mkdirSync(join(complet, '..'), { recursive: true });
    writeFileSync(complet, texte);
  };
  const fm = (champs) => `---\n${JSON.stringify(champs)}\n---\n`;

  beforeEach(() => {
    racine = join(mkdtempSync(join(tmpdir(), 'contenu-')), 'contenu');
    ecrire('zeta/index.md', fm({ titre: 'Un', description: 'd', ordre: 1 }));
    ecrire('alpha/index.md', fm({ titre: 'Deux', description: 'd', ordre: 2, a_venir: ['X'] }));
    ecrire('zeta/b.md', fm({ ...leconValide, titre: 'Première' }) + 'Texte.');
    ecrire('zeta/a.md', fm({ ...leconValide, titre: 'Seconde', ordre: 2 }) + 'Texte.');
    for (const l of ['a', 'b']) ecrire(`zeta/${l}.quiz.yml`, JSON.stringify(quizValide()));
  });

  afterEach(() => rmSync(join(racine, '..'), { recursive: true, force: true }));

  it('suit l’ordre du cours, pas l’ordre alphabétique', () => {
    const r = collecterContenu(racine);
    expect(r.erreurs).toEqual([]);
    expect(r.modules.map((m) => m.slug)).toEqual(['zeta', 'alpha']);
    expect(r.modules[1].aVenir).toEqual(['X']);
    expect(r.lecons.map((l) => [l.slug, l.numero])).toEqual([
      ['b', 1],
      ['a', 2],
    ]);
    expect(r.lecons[0].quiz[0].choix[1]).toEqual({ texte: 'b', explication: 'oui', juste: true });
  });

  it('refuse une leçon sans quiz', () => {
    rmSync(join(racine, 'zeta/a.quiz.yml'));
    expect(collecterContenu(racine).erreurs).toEqual([
      'contenu/zeta/a.md — quiz manquant (a.quiz.yml)',
    ]);
  });
});

describe('construireSitemap', () => {
  it('liste les leçons avec leur date', () => {
    const xml = construireSitemap('https://exemple.org/', {
      modules: [{ slug: 'm' }],
      lecons: [{ module: 'm', slug: 'l', miseAJour: '2026-12-01' }],
    });
    expect(xml).toContain('<loc>https://exemple.org/m/l</loc>\n    <lastmod>2026-12-01</lastmod>');
  });
});

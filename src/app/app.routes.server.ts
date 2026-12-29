import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { lecons, modules } from '../generated/contenu';

/** Toutes les pages sont prérendues au build ; une adresse inconnue reçoit un vrai statut 404. */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'glossaire', renderMode: RenderMode.Prerender },
  {
    path: ':module',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    getPrerenderParams: async () => modules.map((m) => ({ module: m.slug })),
  },
  {
    path: ':module/:lecon',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    getPrerenderParams: async () => lecons.map((l) => ({ module: l.module, lecon: l.slug })),
  },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];

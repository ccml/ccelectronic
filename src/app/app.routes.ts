import { inject } from '@angular/core';
import { CanMatchFn, Routes } from '@angular/router';
import { ContenuService } from './contenu/contenu.service';

/** La route ne correspond que si le module existe ; sinon on tombe sur la page introuvable. */
const moduleExiste: CanMatchFn = (_route, segments) =>
  !!inject(ContenuService).module(segments[0]?.path ?? '');

const leconExiste: CanMatchFn = (_route, segments) =>
  !!inject(ContenuService).lecon(segments[0]?.path ?? '', segments[1]?.path ?? '');

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./pages/accueil/accueil').then((m) => m.Accueil),
  },
  {
    path: 'glossaire',
    loadComponent: () => import('./pages/glossaire/glossaire').then((m) => m.GlossairePage),
  },
  {
    path: ':module',
    canMatch: [moduleExiste],
    loadComponent: () => import('./pages/module/module').then((m) => m.ModulePage),
  },
  {
    path: ':module/:lecon',
    canMatch: [leconExiste],
    loadComponent: () => import('./pages/lecon/lecon').then((m) => m.LeconPage),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
  },
];

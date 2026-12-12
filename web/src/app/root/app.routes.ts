import type {
  Routes,
} from '@angular/router';

import {
  AppNode,
} from '@core/data';

export const routes: Routes = [
  {
    path: AppNode.AUTH,

    loadChildren: () =>
      import(
        '@core/feature/auth'
      ).then(
        (module) => module.authRoutes,
      ),
  },

  {
    path: AppNode.SESSION,

    loadComponent: () =>
      import(
        './page/session-page/session-page'
      ).then(
        (module) => module.SessionPage,
      ),
  },

  {
    path: '**',

    redirectTo: AppNode.AUTH,
  },
];

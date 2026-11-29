import type {
  Routes,
} from '@angular/router';

import {
  AppRoutes,
} from '@core/data';

export const routes:
  Routes = [
  {
    path:
      AppRoutes.Auth,

    loadChildren:
      (): Promise<
        Routes
      > =>
        import(
          '@core/feature/auth/auth.routes'
        ).then(
          (
            module,
          ): Routes =>
            module.authRoutes,
        ),
  },

  {
    path:
      AppRoutes.Session,

    loadComponent:
      () =>
        import(
          './page/session-page/session-page'
        ).then(
          (
            module,
          ) =>
            module.SessionPage,
        ),
  },

  {
    path:
      '**',

    redirectTo:
      AppRoutes.Auth,
  },
];

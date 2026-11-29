import type {
  Routes,
} from '@angular/router';

import {
  AppNode,
} from '@core/data';

import {
  AuthLayout,
} from './router';

export const authRoutes:
  Routes = [
  {
    path:
      '',

    component:
      AuthLayout,

    children: [
      {
        path:
          '',

        pathMatch:
          'full',

        redirectTo:
          AppNode.Login,
      },

      {
        path:
          AppNode.Login,

        loadComponent:
          () =>
            import(
              './page/login-page/login-page'
            ).then(
              (
                module,
              ) =>
                module.LoginPage,
            ),
      },

      {
        path:
          AppNode.Register,

        loadComponent:
          () =>
            import(
              './page/register-page/register-page'
            ).then(
              (
                module,
              ) =>
                module.RegisterPage,
            ),
      },
    ],
  },
];

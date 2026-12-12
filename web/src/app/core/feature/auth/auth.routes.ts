import type {
  Routes,
} from '@angular/router';

import {
  AuthLayout,
} from './router';

export const authRoutes: Routes = [
  {
    path: '',

    component: AuthLayout,

    children: [],
  },
];

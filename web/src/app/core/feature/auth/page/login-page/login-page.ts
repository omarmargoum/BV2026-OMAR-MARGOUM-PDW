import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import {
  RouterLink,
} from '@angular/router';

import {
  AppRoutes,
} from '@core/data';

@Component({
  selector:
    'app-login-page',

  imports: [
    RouterLink,
  ],

  templateUrl:
    './login-page.html',

  styleUrl:
    './login-page.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  protected readonly registerRoute =
    `/${AppRoutes.Register}`;
}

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
    'app-register-page',

  imports: [
    RouterLink,
  ],

  templateUrl:
    './register-page.html',

  styleUrl:
    './register-page.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {
  protected readonly loginRoute =
    `/${AppRoutes.Login}`;
}

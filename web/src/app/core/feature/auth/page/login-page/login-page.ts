import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';
import {

  Alert,
  Button,
  FormField,
} from '@core/component';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import {
  RouterLink,
} from '@angular/router';

import {
  AUTH_VALIDATION,
} from '../../data/constant';
import {
  AuthService,
} from '../../service';

@Component({
  selector: 'app-login-page',

  imports: [
    Alert,
    RouterLink,
    ReactiveFormsModule,
    FormField,
    Button,
  ],

  templateUrl:
    './login-page.html',

  styleUrl:
    './login-page.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  readonly form =

    new FormGroup({
      email:
        new FormControl(
          '',
          {
            nonNullable:
              true,

            validators: [
              Validators.required,
              Validators.email,
              Validators.maxLength(
                AUTH_VALIDATION
                  .email
                  .maxLength,
              ),
            ],
          },
        ),

      password:
        new FormControl(
          '',
          {
            nonNullable:
              true,

            validators: [
              Validators.required,
              Validators.minLength(
                AUTH_VALIDATION
                  .password
                  .minLength,
              ),

              Validators.maxLength(
                AUTH_VALIDATION
                  .password
                  .maxLength,
              ),
            ],
          },
        ),
    });
constructor(
  private readonly authService:
    AuthService,
) {}
  submit(): void {
    if (
      this.form.invalid
    ) {
      this.form.markAllAsTouched();

      return;
    }
    const payload = this.form.getRawValue();
    console.log(
      'Login Payload: ',
      payload,
    );
    console.log(
      'Authenticated ?',
      this.authService.isAuthenticated(),
    );
  }
}

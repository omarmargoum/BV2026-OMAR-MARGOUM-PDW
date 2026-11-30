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
import{
  AuthService,
}from '../../service';
import {
  AUTH_VALIDATION,
} from '../../data/constant';

@Component({
  selector: 'app-register-page',

  imports: [
    Alert,
    ReactiveFormsModule,
    FormField,
    Button,
  ],

  templateUrl:
    './register-page.html',

  styleUrl:
    './register-page.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {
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
      'Register Payload: ',
      payload,
    );

    console.log(
      'Authenticated ?',
      this.authService.isAuthenticated(),
    );
  }
}

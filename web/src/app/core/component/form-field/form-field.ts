import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

@Component({
  selector:
    'app-form-field',

  templateUrl:
    './form-field.html',

  styleUrl:
    './form-field.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class FormField {
  readonly label =
    input.required<string>();
}

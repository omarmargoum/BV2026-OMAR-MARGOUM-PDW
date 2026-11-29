import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

@Component({
  selector:
    'app-button',

  templateUrl:
    './button.html',

  styleUrl:
    './button.scss',

  changeDetection:
    ChangeDetectionStrategy.OnPush,
})
export class Button {
  readonly label =
    input.required<string>();
}

import {
  computed,
  Injectable,
  signal,
} from '@angular/core';

import {
  LoaderStatus,
} from '@core/data';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private readonly statusSignal =
    signal<LoaderStatus>(
      LoaderStatus.Idle,
    );

  readonly status =
    computed(
      () =>
        this.statusSignal(),
    );

  readonly isLoading =
    computed(
      () =>
        this.statusSignal() !==
        LoaderStatus.Ready,
    );

  setStatus(
    status:
      LoaderStatus,
  ): void {
    this.statusSignal.set(
      status,
    );
  }

  reset(): void {
    this.statusSignal.set(
      LoaderStatus.Idle,
    );
  }
}

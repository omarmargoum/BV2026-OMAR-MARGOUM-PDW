import {
  Injectable,
  computed,
  signal,
} from '@angular/core';

import {
  AuthStatus,
} from '../data';

import type {
  AuthSession,
} from '../data';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly sessionSignal =
    signal<AuthSession>({
      status:
        AuthStatus.Guest,

      accountId:
        null,

      email:
        null,
    });

  readonly session =
    computed(
      () =>
        this.sessionSignal(),
    );

  readonly isAuthenticated =
    computed(
      () =>
        this.sessionSignal()
          .status ===
        AuthStatus.Authenticated,
    );

  setSession(
    session:
      AuthSession,
  ): void {
    this.sessionSignal.set(
      session,
    );
  }

  clearSession(): void {
    this.sessionSignal.set({
      status:
        AuthStatus.Guest,

      accountId:
        null,

      email:
        null,
    });
  }
}

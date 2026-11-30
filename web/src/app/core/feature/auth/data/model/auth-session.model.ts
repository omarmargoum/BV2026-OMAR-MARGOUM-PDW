import {
  AuthStatus,
} from '../enum';

export type AuthSession = {
  status:
    AuthStatus;

  accountId:
    string | null;

  email:
    string | null;
};
